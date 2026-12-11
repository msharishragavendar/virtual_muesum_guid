"""
Stage 4: Semantic Document Chunker.
Generates entity-typed bilingual chunks (English + Tamil) from the canonical knowledge base,
strictly isolating facility records, gallery directory summaries, artifacts, and learning items.
"""
from __future__ import annotations

import json
from pathlib import Path
from typing import Any

WORKSPACE = Path(__file__).resolve().parents[2]
MK_DIR = WORKSPACE / "museum-knowledge"
KB_PATH = MK_DIR / "processed-data" / "museum_knowledge_base.json"
CHUNKS_PATH = MK_DIR / "documents" / "semantic_chunks.json"


def _make_chunk(
    chunk_id: str,
    document_id: str,
    entity_type: str,
    entity_id: str,
    gallery_id: str,
    title: str,
    language: str,
    content: str,
    source_ids: list[str],
    verification_status: str,
    nav_dest_id: str | None = None,
    coords: list[float] | None = None,
    keywords: list[str] | None = None,
) -> dict[str, Any]:
    return {
        "chunk_id": chunk_id,
        "document_id": document_id,
        "entity_type": entity_type,
        "entity_id": entity_id,
        "gallery_id": gallery_id,
        "title": title,
        "language": language,
        "content": content.strip(),
        "source_ids": source_ids,
        "verification_status": verification_status,
        "navigation_destination_id": nav_dest_id,
        "world_coordinates": coords,
        "keywords": keywords or [],
    }


def chunk_knowledge_base(kb_path: Path = KB_PATH, out_path: Path = CHUNKS_PATH) -> list[dict[str, Any]]:
    kb = json.loads(kb_path.read_text(encoding="utf-8"))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    chunks: list[dict[str, Any]] = []

    museum = kb["museum"]
    galleries = kb["galleries"]
    exhibits = kb["exhibits"]
    facilities = kb["facilities"]
    learning = kb["digital_learning"]

    # 1. Museum Overview (EN + TA)
    chunks.append(
        _make_chunk(
            "chk_museum_overview_en",
            museum["museum_id"],
            "museum_overview",
            museum["museum_id"],
            "museum-exterior",
            museum["name"],
            "en",
            f"{museum['name']}. {museum['overview']} {museum['historical_background']} {museum['general_visitor_info']}",
            ["src_official_portal"],
            "verified_high",
            "dest-main-gallery",
            [0.0, 0.24, 91.5],
            ["museum", "history", "overview", "chennai", "virtual museum"],
        )
    )
    chunks.append(
        _make_chunk(
            "chk_museum_overview_ta",
            museum["museum_id"],
            "museum_overview",
            museum["museum_id"],
            "museum-exterior",
            museum["name_ta"],
            "ta",
            f"{museum['name_ta']}. {museum['overview_ta']}",
            ["src_official_portal"],
            "verified_high",
            "dest-main-gallery",
            [0.0, 0.24, 91.5],
            ["அருங்காட்சியகம்", "வரலாறு", "சென்னை"],
        )
    )

    # 2. Dedicated Gallery Directory Chunks (strictly separate from facilities!)
    ex_names_en = [
        f"{i+1}. {g['gallery_name']} ({g['building']}, {len(g['exhibit_ids'])} exhibits)"
        for i, g in enumerate(galleries)
        if g["gallery_category"] == "exhibition"
    ]
    all_sections_en = [
        f"{i+1}. {g['gallery_name']} [{g['gallery_category']}] — {g['location_description']}"
        for i, g in enumerate(galleries)
    ]
    chunks.append(
        _make_chunk(
            "chk_gallery_directory_en",
            "dir_museum_sections",
            "gallery_directory",
            "dir_museum_sections",
            "museum-exterior",
            "Museum Gallery Directory & 8 Campus Sections",
            "en",
            f"The museum has 6 exhibition galleries ({', '.join(ex_names_en)}) plus 2 campus support sections (Museum Facilities Pavilion and Museum Exterior Grounds): "
            + " | ".join(all_sections_en),
            ["src_official_portal"],
            "verified_high",
            "dest-main-gallery",
            None,
            ["galleries", "gallery directory", "sections", "available galleries", "wings", "buildings", "exhibition halls"],
        )
    )
    all_sections_ta = [
        f"{i+1}. {g['gallery_name_ta']} ({g['gallery_name']})"
        for i, g in enumerate(galleries)
    ]
    chunks.append(
        _make_chunk(
            "chk_gallery_directory_ta",
            "dir_museum_sections",
            "gallery_directory",
            "dir_museum_sections",
            "museum-exterior",
            "அருங்காட்சியகக் காட்சியகங்கள் மற்றும் 8 வளாகப் பிரிவுகள்",
            "ta",
            "இந்த மெய்நிகர் அருங்காட்சியகத்தில் 6 கண்காட்சிக் கூடங்களும் 2 சேவை/வளாகப் பிரிவுகளும் உள்ளன: "
            + " | ".join(all_sections_ta),
            ["src_official_portal"],
            "verified_high",
            "dest-main-gallery",
            None,
            ["காட்சியகங்கள்", "பிரிவுகள்", "கூடங்கள்"],
        )
    )

    # 3. Individual Gallery Chunks (EN + TA)
    for g in galleries:
        gid = g["gallery_id"]
        src_ids = g.get("source_references", [])
        wb = g.get("world_bounds", {})
        chunks.append(
            _make_chunk(
                f"chk_gal_{gid}_en",
                gid,
                "gallery",
                gid,
                gid,
                g["gallery_name"],
                "en",
                f"{g['gallery_name']} ({g['building']}). {g['description']} Location: {g['location_description']} Exhibits count: {len(g['exhibit_ids'])}. Bounds: {wb}.",
                src_ids,
                "verified_high",
                g["navigation_destination_id"],
                None,
                [g["gallery_name"], g["gallery_category"], g["building"], gid],
            )
        )
        chunks.append(
            _make_chunk(
                f"chk_gal_{gid}_ta",
                gid,
                "gallery",
                gid,
                gid,
                g["gallery_name_ta"],
                "ta",
                f"{g['gallery_name_ta']} ({g['gallery_name']}). {g['description_ta']}",
                src_ids,
                "verified_high",
                g["navigation_destination_id"],
                None,
                [g["gallery_name_ta"], g["gallery_name"], gid],
            )
        )

    # 4. Exhibit / Artifact Chunks (EN + TA, isolated by entity_type='artifact')
    for ex in exhibits:
        eid = ex["exhibit_id"]
        gid = ex["gallery_id"]
        src_ids = [s["source_id"] for s in ex["source_references"]]
        facts_str = " ".join(ex.get("interesting_facts", [])[:4])
        chunks.append(
            _make_chunk(
                f"chk_art_{eid}_en",
                eid,
                "artifact",
                eid,
                gid,
                ex["exhibit_name"],
                "en",
                f"{ex['exhibit_name']} (Gallery: {gid}, Category: {ex['category']}, Period: {ex['historical_period']}, Origin: {ex['origin']}, Material: {ex['material']}). "
                f"{ex['description']} Significance: {ex['historical_significance']} {facts_str}",
                src_ids,
                ex["verification_status"],
                ex["navigation_destination_id"],
                ex.get("world_coordinates"),
                [eid, ex["exhibit_name"], ex["category"], ex["material"], ex["historical_period"], gid],
            )
        )
        chunks.append(
            _make_chunk(
                f"chk_art_{eid}_ta",
                eid,
                "artifact",
                eid,
                gid,
                ex["exhibit_name_ta"],
                "ta",
                f"{ex['exhibit_name_ta']} ({ex['exhibit_name']}, {gid}). {ex['description_ta']}",
                src_ids,
                ex["verification_status"],
                ex["navigation_destination_id"],
                ex.get("world_coordinates"),
                [eid, ex["exhibit_name_ta"], ex["exhibit_name"], gid],
            )
        )

    # 5. Isolated Facility Chunks (entity_type='facility' — never mixed with exhibition artifacts!)
    for f in facilities:
        fid = f["facility_id"]
        src_ids = [s["source_id"] for s in f["source_references"]]
        nav_label = "Navigable in 3D" if f["navigable"] else "Information-Only (Unavailable in 3D Model)"
        chunks.append(
            _make_chunk(
                f"chk_fac_{fid}_en",
                fid,
                "facility",
                fid,
                "museum-facilities",
                f["facility_name"],
                "en",
                f"Facility: {f['facility_name']} (Category: {f['category']}, Status: {nav_label}). "
                f"{f['description']} Availability: {f['availability_status']} Accessibility: {f['accessibility_info']}",
                src_ids,
                f["verification_status"],
                f.get("navigation_destination_id"),
                f.get("coordinates"),
                [fid, f["facility_name"], f["category"], nav_label],
            )
        )
        chunks.append(
            _make_chunk(
                f"chk_fac_{fid}_ta",
                fid,
                "facility",
                fid,
                "museum-facilities",
                f["facility_name_ta"],
                "ta",
                f"வசதி: {f['facility_name_ta']} ({f['category']}). {f['description_ta']} {f['availability_status_ta']}",
                src_ids,
                f["verification_status"],
                f.get("navigation_destination_id"),
                f.get("coordinates"),
                [fid, f["facility_name_ta"], f["category"]],
            )
        )

    # 6. Digital Learning Chunks (timeline, heritage_site, educational_quiz)
    for dl in learning:
        lid = dl["learning_id"]
        src_ids = [s["source_id"] for s in dl["source_references"]]
        pts_en = "; ".join(dl.get("key_points", []))
        pts_ta = "; ".join(dl.get("key_points_ta", []))
        chunks.append(
            _make_chunk(
                f"chk_dl_{lid}_en",
                lid,
                dl["topic_type"],
                lid,
                dl["gallery_id"],
                dl["title"],
                "en",
                f"{dl['title']} ({dl['period_or_region']}). {dl['description']} Key points: {pts_en}",
                src_ids,
                dl["verification_status"],
                dl["navigation_destination_id"],
                None,
                [lid, dl["topic_type"], dl["title"], dl["period_or_region"]],
            )
        )
        chunks.append(
            _make_chunk(
                f"chk_dl_{lid}_ta",
                lid,
                dl["topic_type"],
                lid,
                dl["gallery_id"],
                dl["title_ta"],
                "ta",
                f"{dl['title_ta']}. {dl['description_ta']} {pts_ta}",
                src_ids,
                dl["verification_status"],
                dl["navigation_destination_id"],
                None,
                [lid, dl["topic_type"], dl["title_ta"]],
            )
        )

    out_path.write_text(json.dumps(chunks, indent=2, ensure_ascii=False), encoding="utf-8")
    return chunks


if __name__ == "__main__":
    c = chunk_knowledge_base()
    print(f"Generated {len(c)} entity-segregated bilingual chunks -> {CHUNKS_PATH}")
