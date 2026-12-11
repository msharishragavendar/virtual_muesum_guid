"""
FastAPI TestClient integration tests for the Virtual Museum RAG & Guide API.
Verifies health, canonical overview, English/Tamil guide queries, gallery directory separation,
non-modeled facility guard, and source attribution without needing a live open socket.
"""
from __future__ import annotations

from fastapi.testclient import TestClient

from backend.api.server import app


def run_tests() -> None:
    client = TestClient(app)

    r_health = client.get("/api/health")
    assert r_health.status_code == 200, f"Health check failed: {r_health.text}"
    health_data = r_health.json()
    assert health_data["status"] == "ok"
    assert health_data["total_vectors"] >= 300
    assert health_data["galleries"] == 8
    assert health_data["exhibits"] == 95
    assert health_data["facilities"] == 16

    r_overview = client.get("/api/knowledge/overview")
    assert r_overview.status_code == 200
    ov = r_overview.json()
    assert len(ov["galleries"]) == 8
    assert len(ov["exhibits"]) == 95
    assert len(ov["facilities"]) == 16

    # Regression 1: "What galleries are available in this museum?" MUST NOT return drinking water
    r_gal = client.post("/api/guide/query", json={"query": "What galleries are available in this museum?", "language": "en"})
    assert r_gal.status_code == 200
    d_gal = r_gal.json()
    assert d_gal["intent"] == "GALLERY_DIRECTORY"
    assert "drinking water" not in d_gal["answer_en"].lower()
    assert "Main Gallery" in d_gal["answer_en"]
    assert "Natural History Gallery" in d_gal["answer_en"]
    assert "fac_drinking_water" not in d_gal["retrieved_entity_ids"]

    # Regression 2: Non-modeled facility guard ("Where can I find drinking water?")
    r_water = client.post("/api/guide/query", json={"query": "Where can I find drinking water?", "language": "en"})
    assert r_water.status_code == 200
    d_water = r_water.json()
    assert d_water["intent"] == "FACILITY_INFORMATION"
    assert d_water["navigation"] is None
    assert "fac_drinking_water" in d_water["retrieved_entity_ids"]

    # Regression 3: Spatial + Tamil guide query
    r_ta = client.post(
        "/api/guide/query",
        json={
            "query": "நடராஜர் சிற்பம் பற்றி கூறுங்கள்.",
            "language": "ta",
            "current_gallery_id": "main-gallery",
            "visitor_pose": {"x": 0.0, "y": 0.0, "z": 1.0},
        },
    )
    assert r_ta.status_code == 200
    d_ta = r_ta.json()
    assert d_ta["language"] == "ta"
    assert len(d_ta["citations"]) >= 1
    assert d_ta["navigation"] is not None

    print(
        f"API TestClient PASSED: vectors={health_data['total_vectors']}, "
        f"galleries={len(ov['galleries'])}, exhibits={len(ov['exhibits'])}, "
        f"gallery_dir_intent={d_gal['intent']}, water_nav={d_water['navigation']}, "
        f"tamil_citations={len(d_ta['citations'])}"
    )


if __name__ == "__main__":
    run_tests()
