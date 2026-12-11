"""
Bounded multi-turn conversation memory & coreference/follow-up resolver.
Handles pronouns ("it", "there", "them"), ordinals ("the first one"),
related-item prompts ("anything similar?"), and explicit topic switching cleanly.
"""
from __future__ import annotations

import re
import time
from dataclasses import dataclass, field
from typing import Any, Literal


@dataclass
class ConversationTurn:
    role: Literal["user", "assistant"]
    text: str
    entity_ids: list[str] = field(default_factory=list)
    gallery_id: str | None = None
    timestamp: float = field(default_factory=time.time)


@dataclass
class SessionContext:
    session_id: str
    language: Literal["en", "ta"] = "en"
    active_entity_id: str | None = None
    active_entity_type: str | None = None  # "artifact" | "gallery" | "facility" | "heritage_site" | "museum_overview"
    active_gallery_id: str | None = None
    recent_exhibit_ids: list[str] = field(default_factory=list)
    recent_gallery_ids: list[str] = field(default_factory=list)
    suggested_entity_ids: list[str] = field(default_factory=list)
    last_nav_dest_id: str | None = None
    recent_source_ids: list[str] = field(default_factory=list)
    turns: list[ConversationTurn] = field(default_factory=list)
    updated_at: float = field(default_factory=time.time)


class ConversationSessionStore:
    """In-memory bounded session registry (keeps last 6 turns and latest 250 sessions)."""

    def __init__(self, max_sessions: int = 250, max_turns: int = 12) -> None:
        self.max_sessions = max_sessions
        self.max_turns = max_turns
        self._sessions: dict[str, SessionContext] = {}

    def get_or_create(self, session_id: str | None, language: Literal["en", "ta"] = "en") -> SessionContext:
        sid = (session_id or "default-visitor-session").strip() or "default-visitor-session"
        if sid not in self._sessions:
            if len(self._sessions) >= self.max_sessions:
                oldest = min(self._sessions.values(), key=lambda s: s.updated_at).session_id
                self._sessions.pop(oldest, None)
            self._sessions[sid] = SessionContext(session_id=sid, language=language)
        sess = self._sessions[sid]
        sess.updated_at = time.time()
        return sess

    def record_turn(
        self,
        sess: SessionContext,
        user_query: str,
        assistant_text: str,
        primary_entity_id: str | None,
        primary_entity_type: str | None,
        gallery_id: str | None,
        suggested_ids: list[str] | None = None,
        nav_dest_id: str | None = None,
        source_ids: list[str] | None = None,
        language: Literal["en", "ta"] = "en",
    ) -> None:
        sess.language = language
        sess.turns.append(ConversationTurn(role="user", text=user_query))
        sess.turns.append(
            ConversationTurn(
                role="assistant",
                text=assistant_text[:400],
                entity_ids=[primary_entity_id] if primary_entity_id else [],
                gallery_id=gallery_id,
            )
        )
        if len(sess.turns) > self.max_turns:
            sess.turns = sess.turns[-self.max_turns :]

        if primary_entity_id:
            sess.active_entity_id = primary_entity_id
            sess.active_entity_type = primary_entity_type
            if primary_entity_type == "artifact":
                sess.recent_exhibit_ids = [
                    primary_entity_id,
                    *[x for x in sess.recent_exhibit_ids if x != primary_entity_id],
                ][:6]
        if gallery_id:
            sess.active_gallery_id = gallery_id
            sess.recent_gallery_ids = [
                gallery_id,
                *[x for x in sess.recent_gallery_ids if x != gallery_id],
            ][:5]
        if suggested_ids is not None:
            sess.suggested_entity_ids = suggested_ids[:6]
        if nav_dest_id:
            sess.last_nav_dest_id = nav_dest_id
        if source_ids:
            sess.recent_source_ids = source_ids[:6]
        sess.updated_at = time.time()


@dataclass
class FollowUpResolution:
    kind: Literal[
        "NONE",
        "ORDINAL_SELECT",
        "PRONOUN_DETAIL",
        "PRONOUN_NAV",
        "SIMILAR_EXHIBITS",
        "COMPARE_RECENT",
        "GALLERY_THERE_HIGHLIGHTS",
    ] = "NONE"
    target_entity_id: str | None = None
    second_entity_id: str | None = None
    detail_aspect: Literal["general", "creator", "period", "material", "location"] = "general"


def resolve_followup(
    query: str,
    sess: SessionContext,
    explicit_gallery_id: str | None,
    has_named_subject: bool,
) -> FollowUpResolution:
    """
    Resolves conversational references ONLY when the query does not introduce an explicit new subject.
    Prevents stale session context from overriding genuine topic shifts (Conversation F).
    """
    if has_named_subject:
        return FollowUpResolution(kind="NONE")

    ql = query.lower().strip()

    # 1. Compare recent two artifacts ("difference between them", "compare them", "அவற்றை ஒப்பிடு")
    if (
        re.search(r"\b(difference between them|compare them|compare both|how do they differ|those two)\b", ql)
        or re.search(r"(அவற்றின்?\s*வேறுபாடு|அவற்றை\s*ஒப்பிடு|இரண்டையும்\s*ஒப்பிடு)", query)
    ) and len(sess.recent_exhibit_ids) >= 2:
        # Recent list stores newest first; preserve chronological discussion order [older, newer]
        return FollowUpResolution(
            kind="COMPARE_RECENT",
            target_entity_id=sess.recent_exhibit_ids[1],
            second_entity_id=sess.recent_exhibit_ids[0],
        )

    # 2. Ordinal selection from prior suggestions ("Take me to the first one", "Explain the second one")
    ord_idx: int | None = None
    if re.search(r"\b(first\s*one|1st\s*one|first\s*exhibit|option\s*1)\b", ql) or re.search(r"(முதல்\s*ஒன்ற|முதலாவது)", query):
        ord_idx = 0
    elif re.search(r"\b(second\s*one|2nd\s*one|second\s*exhibit|option\s*2)\b", ql) or re.search(r"(இரண்டாவது\s*ஒன்ற)", query):
        ord_idx = 1
    elif re.search(r"\b(third\s*one|3rd\s*one|third\s*exhibit|option\s*3)\b", ql) or re.search(r"(மூன்றாவது\s*ஒன்ற)", query):
        ord_idx = 2
    if ord_idx is not None and len(sess.suggested_entity_ids) > ord_idx:
        wants_go = bool(
            re.search(r"\b(take me|navigate|go to|guide me|show me the way|visit)\b", ql)
            or re.search(r"(அழைத்துச்|வழி\s*காட்டு|செல்)", query)
        )
        return FollowUpResolution(
            kind="PRONOUN_NAV" if wants_go else "ORDINAL_SELECT",
            target_entity_id=sess.suggested_entity_ids[ord_idx],
        )

    # 3. Similar / related exhibits ("Is there anything similar?", "Are there similar exhibits?")
    if (
        re.search(r"\b(anything\s*similar|similar\s*(exhibits?|artifacts?|pieces?|works?)|related\s*(exhibits?|artifacts?)|like\s*this|more\s*like\s*it)\b", ql)
        or re.search(r"(இதே\s*போன்ற|ஒத்த\s*கலைப்பொரு|இதைப்\s*போன்ற)", query)
    ) and sess.active_entity_id:
        return FollowUpResolution(kind="SIMILAR_EXHIBITS", target_entity_id=sess.active_entity_id)

    # 4. "What can I see there?" / "What are the interesting things there?" (gallery pronoun)
    if (
        re.search(r"\b(there|that gallery|inside it|highlights there|interesting things there)\b", ql)
        or re.search(r"(அங்கே\s*என்ன|அந்தக்?\s*கூடத்தில்)", query)
    ) and not re.search(r"\b(take me|navigate|go to|guide me|bring me|walk to|reach)\b", ql):
        target_gal = explicit_gallery_id or sess.active_gallery_id
        if target_gal:
            return FollowUpResolution(kind="GALLERY_THERE_HIGHLIGHTS", target_entity_id=target_gal)

    # 5. Navigate using pronoun ("Take me there", "Can you navigate me there?", "Where is it?")
    is_pronoun_nav = bool(
        re.search(
            r"\b(take me there|can (?:you|u) (?:navigate|take|guide|bring) me there|navigate (?:me )?there|guide me there|go there|let'?s go there|where can i (?:see|find) it|which gallery contains it|where is it)\b",
            ql,
        )
        or re.search(r"(அங்கே\s*(?:அழைத்துச்|வழி\s*காட்டு|செல்)|அது\s*(?:எங்கே|எந்தக்?\s*கூடத்தில்))", query)
    )
    if is_pronoun_nav and (sess.active_entity_id or sess.active_gallery_id):
        # If user asked "navigate me there" right after asking about a facility ("drinking water"), target MUST remain active_entity_id (facility)!
        target = sess.active_entity_id or sess.active_gallery_id
        return FollowUpResolution(kind="PRONOUN_NAV", target_entity_id=target, detail_aspect="location")

    # 6. Pronoun attribute question about active entity ("Who made it?", "Which period does it belong to?", "What material is it made of?")
    if sess.active_entity_id and (
        re.search(r"\b(it|its|that\s*one|this\s*one)\b", ql)
        or re.search(r"^(who made|which period|what period|what material|when was it|where is it from|why is it|tell me more)", ql)
        or re.search(r"(அதன்\s*(?:காலம்|பொருள்|சிற்பி)|யார்\s*(?:செய்த|உருவாக்க)|அதைப்\s*பற்றி|மேலும்\s*கூறு)", query)
    ):
        aspect: Literal["general", "creator", "period", "material", "location"] = "general"
        if re.search(r"\b(who made|creator|artist|sculptor|designed|created)\b", ql) or re.search(r"(யார்\s*(?:செய்த|உருவாக்க))", query):
            aspect = "creator"
        elif re.search(r"\b(period|era|dynasty|century|date|age|when)\b", ql) or re.search(r"(காலம்|நூற்றாண்டு)", query):
            aspect = "period"
        elif re.search(r"\b(material|made of|medium|stone or bronze|bronze or stone)\b", ql) or re.search(r"(பொருள்|எதால்\s*செய்யப்)", query):
            aspect = "material"
        elif re.search(r"\b(where|which gallery|location)\b", ql) or re.search(r"(எங்கே|எந்தக்?\s*கூடத்தில்)", query):
            aspect = "location"
        return FollowUpResolution(
            kind="PRONOUN_DETAIL",
            target_entity_id=sess.active_entity_id,
            detail_aspect=aspect,
        )

    return FollowUpResolution(kind="NONE")
