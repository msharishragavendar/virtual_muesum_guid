# Phase 8.1 Report: Unified Conversational Virtual Museum Assistant

## 1. Summary & Objective
Redesigned the Zone 5 assistant ([AIAssistantStation.tsx](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/digital/AIAssistantStation.tsx)) from a multi-tabbed tool (`Explore Museum`, `Explore Exhibits & Compare`, `Ask Museum Guide` topic buttons, `My Journey`, `Guided Learning`) into **one continuous natural conversational Virtual Museum Guide** backed by bounded multi-turn session memory, compound request handling, natural navigation recognition, bilingual EN/TA reasoning, and optional browser voice I/O.

## 2. UI Changes
- **Removed** the row of six guided-topic buttons and separate internal assistant tabs.
- **Added** a single continuous conversation layout styled under `.cguide-*` in [App.css](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/App.css):
  - Compact Museum Guide companion header (`MG` avatar badge, live visitor zone location, `Semantic RAG Online` / `Verified Local Guide` status indicator, `Voice Reply` toggle, `English / தமிழ்` language toggle, and `New Chat` reset).
  - Bilingual welcome greeting inviting natural conversation across galleries, artifacts, heritage, facilities, and indoor navigation.
  - Continuous scrollable chat thread rendering contextual inline cards directly inside assistant bubbles:
    - Clickable gallery list chips (`gallery_list`), inline exhibit thumbnail & metadata strip (`artifact`), two-column comparison table (`comparison`), 3D availability status badge (`facility`), clickable verified source citations, per-message Listen/Stop audio button, and embedded **Start 3D Navigation** route action bar (`navigation`).
  - Zero exposure of internal technical labels (`GALLERY_DIRECTORY`, `UNKNOWN_QUERY`, `static-grounded-no-match`, or latency debug text) to visitors.

## 3. Conversation Architecture & Session Memory
- **Backend Session Context** ([session_manager.py](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/backend/conversation/session_manager.py), integrated into [generator.py](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/backend/answer_generation/generator.py) and [server.py](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/backend/api/server.py)):
  - Tracks `session_id`, bounded turn history (`max_turns=12`), `active_entity_id`, `active_entity_type`, `active_gallery_id`, `recent_exhibit_ids`, `recent_gallery_ids`, `suggested_entity_ids`, `last_nav_dest_id`, `recent_source_ids`, and `language`.
  - Resolves natural follow-up references across turns:
    - Attribute follow-ups (*"Who made it?"*, *"Which period does it belong to?"*, *"What material is it made of?"*, *"Which gallery contains it?"*)
    - Gallery pronouns (*"What can I see there?"*, *"Take me there"*)
    - Related recommendations + ordinal picks (*"Are there similar exhibits?"* -> *"Take me to the first one"*)
    - Recent-pair comparisons (*"What is the difference between them?"*)
    - Context-switch guard (`_has_explicit_subject`): prevents stale gallery context from overriding a new subject (e.g., `"Tell me about Natural History"` -> `"What is Nataraja?"`).
- **Frontend Orchestration & Offline Parity** ([guideTypes.ts](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/guide/guideTypes.ts), [guideEngine.ts](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/guide/guideEngine.ts)):
  - Calls `POST /api/guide/query` with `session_id` when FastAPI is active, and falls back deterministically to `runCanonicalConversationalTurn(...)` over [museum_knowledge_base.json](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/public/assets/museum/museum_knowledge_base.json) with matching session memory, coreference resolution, compound intent support, and A* `NAV_DESTINATIONS` resolution.

## 4. Intent Routing & Bug Fixes (`"can u navigate me to natural history gallery"`)
- **Root Cause Identified**: In both [hybrid_retriever.py](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/backend/retrieval/hybrid_retriever.py) and `guideEngine.ts`, tokens such as `"natural"` and `"history"` were previously filtered in `GENERIC_DOMAIN_WORDS`, while informal words (`"u"`, `"navigate"`, `"there"`) were not stripped as stopwords—leaving zero matching content tokens and triggering `UNKNOWN_QUERY` (`static-grounded-no-match`).
- **Fixes Applied**:
  - Expanded natural & informal navigation detection in [classifier.py](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/backend/query_router/classifier.py) (`navigate me to`, `can u`, `i want to visit`, `wanna visit`, `let's go to`, `show me the way`, `bring me to`, `how do i get to`, and Tamil navigation imperatives `அங்கே அழைத்துச் செல்`, `வழி காட்டு`).
  - Removed named gallery terms from `GENERIC_DOMAIN_WORDS` (preserving them for search while retaining `GALLERY_NAME_WORDS` to separate gallery vs. artifact specificity) and added explicit gallery guarantee scoring (`+6.0`) plus direct gallery-navigation fallback.
  - Added compound multi-intent support (`extract_compound_nav_target`) so queries such as *"What are the important things in Natural History, and can you take me to the fossils?"* return gallery highlights AND resolve the fossil navigation destination (`dest-titanosaur` / `dest-natural-history`) in one response.

## 5. Voice Interaction Status
- Implemented optional browser-native voice interaction inside [AIAssistantStation.tsx](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/digital/AIAssistantStation.tsx) using Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition` for `en-IN` and `ta-IN`) and `window.speechSynthesis` for optional read-aloud with Stop controls.
- Automatically detects unsupported browsers and shows a clean inline fallback hint without paid third-party speech dependencies.

## 6. Verification & Test Results
1. **Multi-Turn Conversation Suite A–F** (`python -m backend.evaluation.test_conversations` using [test_conversations.py](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/backend/evaluation/test_conversations.py)):
   - Output: `ALL PHASE 8.1 CONVERSATION TESTS (A-F + Screenshot Nav Bug + Compound Query) PASSED!`
   - Covers Conversation A (Gallery Discovery + *"What can I see there?"* + *"Take me there"*), Conversation B (Artifact pronouns + period/material + related exhibits + *"Take me to the first one"*), Conversation C (*"difference between them"*), Conversation D (Drinking water *"Can you navigate me there?"* info-only guard), Conversation E (Tamil multi-turn follow-ups & navigation), Conversation F (context switching + `"can u navigate me to natural history gallery"` + compound Natural History fossils request).
2. **54-Query Bilingual RAG Benchmark** (`python -m backend.manage evaluate_retrieval`):
   - `precision_at_1`: `0.9815` (`english_p_at_1`: `1.0`, `tamil_p_at_1`: `0.9375`)
   - `recall_at_3`: `0.9815`, `mrr`: `0.9815`, `intent_classification_accuracy`: `1.0`, `source_correctness_rate`: `1.0`, `navigation_destination_accuracy`: `0.9815`, `regression_pass_rate`: `1.0` (`16/16` passed), `mean_latency_ms`: `105.17`.
3. **FastAPI Integration Tests** (`python -m backend.api.test_api`):
   - `PASSED`: `vectors=306`, `galleries=8`, `exhibits=95`, `gallery_dir_intent=GALLERY_DIRECTORY`, `water_nav=None`, `tamil_citations=4`.
4. **TypeScript & Vite Production Build**:
   - `npx tsc --noEmit`: `0` errors.
   - `npx vite build`: `654 modules transformed`, built cleanly in `15.06s` (`dist/assets/AIAssistantStation-lBCCuOpu.js` `12.24 kB`).

## 7. Files Added or Modified
- [backend/conversation/__init__.py](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/backend/conversation/__init__.py) *(new)*
- [backend/conversation/session_manager.py](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/backend/conversation/session_manager.py) *(new)*
- [backend/query_router/classifier.py](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/backend/query_router/classifier.py)
- [backend/retrieval/hybrid_retriever.py](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/backend/retrieval/hybrid_retriever.py)
- [backend/answer_generation/generator.py](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/backend/answer_generation/generator.py)
- [backend/api/server.py](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/backend/api/server.py)
- [backend/evaluation/test_conversations.py](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/backend/evaluation/test_conversations.py) *(new)*
- [src/guide/guideTypes.ts](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/guide/guideTypes.ts)
- [src/guide/guideEngine.ts](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/guide/guideEngine.ts)
- [src/components/digital/AIAssistantStation.tsx](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/digital/AIAssistantStation.tsx)
- [src/App.css](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/App.css)

## 8. Known Limitations
- **Live Browser Screenshots Not Captured in This Run**: All Python conversation, RAG, API, TypeScript, and Vite production build checks passed after the final edit, while live interactive WebGL/Chrome DevTools screenshots of the redesigned chat UI were not captured in this session.
- **Voice Availability Depends on Client Browser**: Speech-to-text uses `SpeechRecognition` / `webkitSpeechRecognition`, which is supported primarily in Chromium-based desktop browsers (Firefox/non-supported browsers fall back gracefully to typed conversation).
- **Pre-Existing `Q44` Groundedness Check**: In the single-turn 54-query script, `"Tell me about Harappa and the Indus Valley Civilization."` returns `tl_indus_valley` ahead of `site_harappa` (still within Top-2 and routed to `dest-digital-experience`).
