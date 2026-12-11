"""
Multi-turn conversational integration tests covering Section 12 Conversations A-F,
informal navigation bug fix ("can u navigate me to natural history gallery"), and compound multi-intent queries.
"""
from __future__ import annotations

from fastapi.testclient import TestClient

from backend.api.server import app


def ask(client: TestClient, session_id: str, query: str, language: str = "en") -> dict:
    r = client.post(
        "/api/guide/query",
        json={"query": query, "language": language, "session_id": session_id},
    )
    assert r.status_code == 200, f"HTTP {r.status_code}: {r.text}"
    return r.json()


def main() -> None:
    client = TestClient(app)

    # Conversation A — Gallery Discovery
    sA = "conv-A"
    a1 = ask(client, sA, "What galleries are available?")
    assert a1["intent"] == "GALLERY_DIRECTORY"
    assert "Main Gallery" in a1["answer_en"] and "drinking water" not in a1["answer_en"].lower()

    a2 = ask(client, sA, "Tell me about Natural History.")
    assert "Natural History" in a2["answer_en"]

    a3 = ask(client, sA, "What can I see there?")
    assert "Natural History" in a3["answer_en"]
    assert a3["intent"] != "UNKNOWN_QUERY"

    a4 = ask(client, sA, "Take me there.")
    assert a4["navigation"] is not None
    assert a4["navigation"]["destination_id"] == "dest-natural-history"

    # Conversation B — Artifact Exploration
    sB = "conv-B"
    b1 = ask(client, sB, "Tell me about Nataraja.")
    assert "Nataraja" in b1["answer_en"]

    b2 = ask(client, sB, "Which period does it belong to?")
    assert "Century" in b2["answer_en"] or "Chola" in b2["answer_en"]

    b3 = ask(client, sB, "What material is it made of?")
    assert "bronze" in b3["answer_en"].lower() or "copper" in b3["answer_en"].lower()

    b4 = ask(client, sB, "Are there similar exhibits?")
    assert "1." in b4["answer_en"]

    b5 = ask(client, sB, "Take me to the first one.")
    assert b5["navigation"] is not None and b5["intent"] != "UNKNOWN_QUERY"

    # Conversation C — Comparison
    sC = "conv-C"
    ask(client, sC, "Tell me about Nataraja.")
    ask(client, sC, "Tell me about Somaskanda.")
    c3 = ask(client, sC, "What is the difference between them?")
    assert c3["intent"] == "ARTIFACT_COMPARISON"
    assert c3["card_type"] == "comparison"
    assert "Nataraja" in c3["answer_en"] and "Somaskanda" in c3["answer_en"]

    # Conversation D — Facilities & Guard
    sD = "conv-D"
    d1 = ask(client, sD, "What facilities are available?")
    assert d1["intent"] == "FACILITY_INFORMATION"
    d2 = ask(client, sD, "Where can I get drinking water?")
    assert d2["navigation"] is None and "Drinking Water" in d2["answer_en"]
    d3 = ask(client, sD, "Can you navigate me there?")
    assert d3["navigation"] is None
    assert "not physically modeled" in d3["answer_en"].lower()

    # Conversation E — Tamil Conversation
    sE = "conv-E"
    e1 = ask(client, sE, "இந்த அருங்காட்சியகத்தில் என்னென்ன காட்சியகங்கள் உள்ளன?", language="ta")
    assert e1["intent"] == "GALLERY_DIRECTORY" and e1["language"] == "ta"
    e2 = ask(client, sE, "இயற்கை வரலாற்றுக் காட்சியகம் பற்றி கூறுங்கள்.", language="ta")
    assert "இயற்கை வரலாற்று" in e2["answer_ta"]
    e3 = ask(client, sE, "அங்கே என்ன பார்க்கலாம்?", language="ta")
    assert "இயற்கை வரலாற்று" in e3["answer_ta"]
    e4 = ask(client, sE, "அங்கே அழைத்துச் செல்", language="ta")
    assert e4["navigation"] is not None and e4["navigation"]["destination_id"] == "dest-natural-history"

    # Conversation F — Context Switching + Bug Fix + Compound Multi-Intent
    sF = "conv-F"
    ask(client, sF, "Tell me about Natural History.")
    f2 = ask(client, sF, "What is Nataraja?")
    assert "Nataraja" in f2["answer_en"]
    f3 = ask(client, sF, "Which gallery contains it?")
    assert "Gallery" in f3["answer_en"]
    f4 = ask(client, sF, "Take me there.")
    assert f4["navigation"] is not None and "nataraja" in f4["answer_en"].lower()

    # Exact screenshot bug query!
    bug = ask(client, "conv-bug", "can u navigate me to natural history gallery")
    assert bug["intent"] == "NAVIGATION_REQUEST", f"Expected NAVIGATION_REQUEST, got {bug['intent']}"
    assert bug["navigation"] is not None and bug["navigation"]["destination_id"] == "dest-natural-history"
    assert "UNKNOWN_QUERY" not in bug["answer_en"]

    # Compound multi-intent query!
    comp = ask(client, "conv-comp", "What are the important things in Natural History, and can you take me to the fossils?")
    assert "Natural History" in comp["answer_en"]
    assert comp["navigation"] is not None
    assert comp["navigation"]["destination_id"] in ("dest-titanosaur", "dest-natural-history"), f"Unexpected nav: {comp['navigation']}"
    assert any("fossil" in eid for eid in comp["retrieved_entity_ids"]), f"Expected fossil exhibit, got: {comp['retrieved_entity_ids']}"

    print("ALL PHASE 8.1 CONVERSATION TESTS (A-F + Screenshot Nav Bug + Compound Query) PASSED!")


if __name__ == "__main__":
    main()
