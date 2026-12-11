"""
Stage 6: 12-Class Query Classifier & Structured Query Router.
Routes directory, count, location, facility, comparison, navigation, and artifact queries
before vector retrieval so structural questions never return unrelated facility/artifact noise.
"""
from __future__ import annotations

import re
from dataclasses import dataclass
from typing import Literal

QueryIntent = Literal[
    "MUSEUM_OVERVIEW",
    "GALLERY_DIRECTORY",
    "GALLERY_INFORMATION",
    "ARTIFACT_INFORMATION",
    "ARTIFACT_COMPARISON",
    "FACILITY_INFORMATION",
    "HERITAGE_INFORMATION",
    "EDUCATIONAL_QUESTION",
    "NAVIGATION_REQUEST",
    "CURRENT_LOCATION_QUERY",
    "GENERAL_CONVERSATION",
    "UNKNOWN_QUERY",
]

GALLERY_ALIASES: list[tuple[str, str]] = [
    ("main-gallery", r"main\s*gallery|முதன்மை|rotunda"),
    ("archaeology-bronze", r"archaeology|தொல்லியல்"),
    ("digital-experience", r"digital\s*experience|டிஜிட்டல்"),
    ("natural-history", r"natural\s*history|இயற்கை\s*வரலா"),
    ("national-art-gallery", r"national\s*art|தேசிய\s*கலை"),
    ("cultural-heritage", r"cultural\s*heritage|பண்பாட்டு\s*மரபு"),
    ("museum-facilities", r"facilities\s*pavilion|வசதிக்?\s*கூடம்"),
    ("museum-exterior", r"exterior|grounds|campus\s*promenade|வெளிப்புற"),
]


@dataclass
class QueryRoute:
    intent: QueryIntent
    language: Literal["en", "ta"]
    explicit_gallery_id: str | None
    wants_navigation: bool
    wants_count: bool
    is_deictic_current_exhibit: bool
    allowed_entity_types: set[str] | None
    comparison_parts: tuple[str, str] | None = None
    compound_nav_query: str | None = None


def extract_compound_nav_target(query: str) -> str | None:
    """Detects compound requests like 'What is in X, and can you take me to Y?'."""
    m = re.search(
        r"\b(?:and|,)\s+(?:can\s+(?:you|u)\s+|please\s+|could\s+you\s+)?(?:take\s+me\s+to|navigate\s+(?:me\s+)?to|guide\s+me\s+to|show\s+me\s+the\s+way\s+to|go\s+to|bring\s+me\s+to)\s+(?:the\s+)?(.+?)[?.!]*$",
        query,
        re.I,
    )
    if m and m.group(1).strip():
        return m.group(1).strip(" ?.!")
    m_ta = re.search(r"மற்றும்\s+(.+?)(?:க்கு|இற்கு|அழைத்துச்|வழி\s*காட்டு)[?.!]*$", query)
    if m_ta and m_ta.group(1).strip():
        return m_ta.group(1).strip(" ?.!")
    return None


def detect_language(query: str, preferred_lang: Literal["en", "ta"] = "en") -> Literal["en", "ta"]:
    if re.search(r"[\u0B80-\u0BFF]", query):
        return "ta"
    if re.search(r"\b(in tamil|explain.*in tamil|tamil language)\b", query, re.I):
        return "ta"
    if re.search(r"\b(in english|english please)\b", query, re.I):
        return "en"
    return preferred_lang


def extract_explicit_gallery(query: str) -> str | None:
    ql = query.lower()
    for gid, pattern in GALLERY_ALIASES:
        if re.search(pattern, ql):
            return gid
    return None


def classify_query(
    query: str,
    preferred_lang: Literal["en", "ta"] = "en",
    selected_exhibit_id: str | None = None,
) -> QueryRoute:
    q = query.strip()
    ql = q.lower()
    lang = detect_language(q, preferred_lang)
    explicit_gal = extract_explicit_gallery(q)
    compound_nav = extract_compound_nav_target(q)

    wants_nav = bool(
        re.search(
            r"\b(take me|walk to|go to|let'?s go to|bring me to|i want to visit|want to visit|wanna visit|navigate(?:\s+me)?(?:\s+to|\s+there)?|route|directions|way to|show me the way|how do i (?:reach|get to)|how to (?:reach|get to)|guide me (?:to|there)|can (?:you|u) (?:take|navigate|guide|bring)|where can i (?:find|see|view)|where is|where are)\b",
            ql,
        )
        or re.search(r"(எங்கே|வழி\s*காட்டு|அழைத்துச்|எப்படி\s*(?:செல்வது|போவது)|எங்கு|பார்க்க\s*வேண்டும்)", q)
    )
    wants_count = bool(
        re.search(r"\b(how many|count|number of)\b", ql) or re.search(r"(எத்தனை|எண்ணிக்கை)", q)
    )
    deictic = bool(
        re.search(
            r"\b(this exhibit|this artifact|this sculpture|this painting|this object|what is this|explain this|this piece)\b",
            ql,
        )
        or re.search(r"(இந்தக்?\s*கலைப்பொருள்|இந்தச்?\s*சிற்பம்|இந்தக்?\s*காட்சி|இதைப்\s*பற்றி)", q)
    )

    # 1. General Greeting / Conversation
    if re.match(r"^(hi|hello|hey|good\s*(morning|afternoon|evening)|thanks?|thank you|bye|வணக்கம்|நன்றி)[!.\s?]*$", ql):
        return QueryRoute("GENERAL_CONVERSATION", lang, None, False, False, False, None)

    # 2. Gallery Directory ("What galleries are available?", "How many exhibition galleries?")
    if (
        re.search(
            r"\b(what|which|list|show|how many)\s+(exhibition\s+)?(galleries|wings|halls|sections)\b",
            ql,
        )
        or re.search(r"\bgalleries\s+(are\s+)?available\b", ql)
        or re.search(r"(என்னென்ன\s*காட்சியகங்கள்|எத்தனை\s*காட்சியகங்கள்|காட்சியகங்கள்\s*என்ன)", q)
    ) and not explicit_gal:
        return QueryRoute(
            "GALLERY_DIRECTORY", lang, None, False, wants_count, False, {"gallery_directory", "gallery"}
        )

    # 3. Current Location / Nearby Exhibits Query
    if (
        re.search(
            r"\b(near my current location|nearby exhibits?|around me|where am i|my current location|in this gallery|in this hall|what is here)\b",
            ql,
        )
        or re.search(r"(அருகில்\s*உள்ள|தற்போதைய\s*இட|இந்தக்?\s*கூடத்தில்\s*என்ன|நான்\s*எங்கே)", q)
    ) and not explicit_gal:
        return QueryRoute(
            "CURRENT_LOCATION_QUERY", lang, None, wants_nav, wants_count, False, {"gallery", "artifact", "facility"}
        )

    # 4. Comparison Query ("Compare X and Y", "Difference between X and Y")
    if re.search(r"\b(compare|difference between|versus|\bvs\.?\b)\b", ql) or re.search(r"(ஒப்பிடு|வேறுபாடு)", q):
        cleaned = re.sub(
            r"^.*?\b(compare|difference between)\b", "", q, flags=re.I
        ).strip(" ?.!")
        parts = re.split(r"\b(?:and|vs\.?|versus|with)\b|மற்றும்", cleaned, maxsplit=1, flags=re.I)
        p1 = parts[0].strip(" ?.!") if parts else q
        p2 = parts[1].strip(" ?.!") if len(parts) > 1 else q
        return QueryRoute(
            "ARTIFACT_COMPARISON", lang, explicit_gal, False, False, False, {"artifact"}, (p1, p2)
        )

    # 5. Facilities Query (available facilities, restrooms, drinking water, tickets, hours, accessibility, safety)
    is_facility = bool(
        re.search(
            r"\b(facilities|facility|amenities|reception|help\s*desk|restrooms?|toilets?|washroom|drinking\s*water|water\s*fountain|cloakroom|luggage|locker|parking|wheelchair|tactile|elevators?|lifts?|ramps?|first\s*aid|medical|emergency|seating|benches|cafe|bookshop|ticket\s*price|ticket\s*cost|admission\s*fee|opening\s*hours|visiting\s*hours|timings|holidays)\b",
            ql,
        )
        or re.search(
            r"(வசதிகள்|வரவேற்பு|கழிவறை|குடிநீர்|தண்ணீர்|நுழைவுச்?\s*சீட்டு|கட்டணம்|பார்வை\s*நேரம்|மின்தூக்கி|முதலுதவி|இருக்கை|சிற்றுண்டி|புத்தக)",
            q,
        )
    )
    if is_facility:
        return QueryRoute(
            "FACILITY_INFORMATION", lang, "museum-facilities", wants_nav, wants_count, False, {"facility"}
        )

    # 6. Museum Overview ("history of this museum", "about this museum")
    if re.search(
        r"\b(history of (this|the) museum|about (this|the) museum|what is this museum|overview of (this|the) museum|tell me about (this|the) museum)\b",
        ql,
    ) or re.search(r"(இந்த\s*அருங்காட்சியகத்தின்\s*வரலாறு|அருங்காட்சியகத்தைப்\s*பற்றி)", q):
        return QueryRoute("MUSEUM_OVERVIEW", lang, None, False, False, False, {"museum_overview", "gallery_directory"})

    # 7. Focused Exhibit ("What is this exhibit?" / "Explain this exhibit in Tamil")
    if deictic and selected_exhibit_id:
        return QueryRoute("ARTIFACT_INFORMATION", lang, explicit_gal, wants_nav, False, True, {"artifact", "facility"})

    # 8. Gallery Information ("What can I see in Archaeology & Bronze?", "Important things in Natural History")
    if explicit_gal and (
        re.search(r"\b(what can i (see|explore|find)|what are (?:the )?(important|interesting|main)|tell me about|overview|highlights|how many exhibits|explore)\b", ql)
        or re.search(r"(என்ன\s*பார்க்கலாம்|எத்தனை|பற்றி|முக்கிய)", q)
    ) and not re.search(r"\b(nataraja|coin|coins|somaskanda|buddha|pottery|tiger|elephant|fossil|tanjore|meenakshi|gopuram|darasuram|lost-wax|cast)\b", ql):
        return QueryRoute(
            "GALLERY_INFORMATION", lang, explicit_gal, wants_nav, wants_count, False, {"gallery", "artifact"}, None, compound_nav
        )

    # 9. Heritage / Timeline Information
    if re.search(
        r"\b(harappa|mohenjo|sanchi|ajanta|ellora|hampi|konark|delhi|indus valley|vedic|mauryan|gupta|chola|vijayanagara|mughal|colonial period|independence|heritage site|timeline)\b",
        ql,
    ) or re.search(r"(ஹரப்பா|மொஹஞ்சதாரோ|சாஞ்சி|அஜந்தா|எல்லோரா|ஹம்பி|கொனார்க்|சிந்து\s*சமவெளி|சோழர்|வரலாற்றுக்?\s*காலக்கோடு)", q):
        if not re.search(r"\b(nataraja|somaskanda|pillar|airavatesvara|temple architecture)\b", ql):
            return QueryRoute(
                "HERITAGE_INFORMATION", lang, explicit_gal, wants_nav, False, False, {"heritage_site", "historical_timeline", "artifact"}
            )

    # 10. Explicit Navigation Request ("Take me to...", "Where can I find/view...")
    if wants_nav:
        return QueryRoute(
            "NAVIGATION_REQUEST",
            lang,
            explicit_gal,
            True,
            False,
            deictic,
            {"artifact", "gallery", "facility"} if explicit_gal is None else {"artifact", "gallery"},
        )

    # 11. Educational Technique / Concept Question
    if re.search(
        r"\b(technique|how is|how are|process|lost-wax|cire perdue|madhuchishta|fossil formation|rock cycle|natural selection|students?|quiz|interesting fact)\b",
        ql,
    ) or re.search(r"(நுட்பம்|வார்ப்பு\s*முறை|எவ்வாறு|மாணவர்களுக்க|சுவாரசிய)", q):
        return QueryRoute(
            "EDUCATIONAL_QUESTION",
            lang,
            explicit_gal,
            wants_nav,
            False,
            deictic,
            {"artifact", "educational_quiz", "historical_timeline"},
        )

    # 12. Default Artifact / Location Question
    return QueryRoute(
        "ARTIFACT_INFORMATION",
        lang,
        explicit_gal,
        wants_nav,
        wants_count,
        deictic,
        {"artifact", "gallery", "heritage_site", "historical_timeline"},
    )
