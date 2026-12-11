/**
 * Conversational Virtual Museum Guide Engine (Stage 8.1)
 * - Single assistant with bounded session memory (active gallery/exhibit, recent history, ordinal suggestions)
 * - Calls FastAPI FAISS + Multilingual-E5-Small server when online (`POST /api/guide/query`)
 * - Falls back seamlessly to canonical static hybrid reasoning over museum_knowledge_base.json with identical
 *   coreference, multi-intent compound navigation, drinking-water guard, and informal phrase support.
 */
import {
  CanonicalExhibit,
  CanonicalGallery,
  CanonicalKnowledgeBase,
  ConversationSessionState,
  GuideArtifactCard,
  GuideCardData,
  GuideCardType,
  GuideCitation,
  GuideIntent,
  GuideLang,
  GuideNavigationPayload,
  GuideQueryResponse,
  SpatialVisitorContext,
} from './guideTypes';

const API_BASE =
  (typeof import.meta !== 'undefined' &&
    (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_MUSEUM_RAG_API) ||
  'http://127.0.0.1:8001';

let cachedKb: CanonicalKnowledgeBase | null = null;
let kbPromise: Promise<CanonicalKnowledgeBase> | null = null;

export async function loadCanonicalKnowledgeBase(): Promise<CanonicalKnowledgeBase> {
  if (cachedKb) return cachedKb;
  if (!kbPromise) {
    kbPromise = fetch('/assets/museum/museum_knowledge_base.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status} loading museum_knowledge_base.json`);
        return res.json() as Promise<CanonicalKnowledgeBase>;
      })
      .then((data) => {
        cachedKb = data;
        return data;
      });
  }
  return kbPromise;
}

export async function checkRagBackendHealth(): Promise<boolean> {
  try {
    const c = new AbortController();
    const t = window.setTimeout(() => c.abort(), 1400);
    const r = await fetch(`${API_BASE}/api/health`, { signal: c.signal });
    window.clearTimeout(t);
    return r.ok;
  } catch {
    return false;
  }
}

export function createInitialSession(lang: GuideLang = 'en'): ConversationSessionState {
  return {
    sessionId: `visit-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    language: lang,
    activeEntityId: null,
    activeEntityType: null,
    activeGalleryId: null,
    recentExhibitIds: [],
    suggestedEntityIds: [],
    lastNavDestId: null,
  };
}

export function mapZoneLabelToGalleryId(zoneLabel: string): string {
  const low = (zoneLabel || '').toLowerCase();
  if (low.includes('archaeology') || low.includes('bronze')) return 'archaeology-bronze';
  if (low.includes('natural history')) return 'natural-history';
  if (low.includes('national art')) return 'national-art-gallery';
  if (low.includes('cultural heritage')) return 'cultural-heritage';
  if (low.includes('digital experience') || low.includes('ai pavilion')) return 'digital-experience';
  if (low.includes('facilities') || low.includes('reception') || low.includes('ticket'))
    return 'museum-facilities';
  if (low.includes('exterior') || low.includes('entrance') || low.includes('campus'))
    return 'museum-exterior';
  return 'main-gallery';
}

export function dist3D(
  pose: { x: number; y: number; z: number } | undefined,
  coords: [number, number, number] | null | undefined,
): number | null {
  if (!pose || !coords) return null;
  const dx = pose.x - coords[0];
  const dy = (pose.y ?? 0) - coords[1];
  const dz = pose.z - coords[2];
  return Math.round(Math.sqrt(dx * dx + dy * dy + dz * dz) * 10) / 10;
}

const GALLERY_ALIASES: Array<[string, RegExp]> = [
  ['main-gallery', /main\s*gallery|முதன்மை|rotunda/i],
  ['archaeology-bronze', /archaeology|தொல்லியல்/i],
  ['digital-experience', /digital\s*experience|டிஜிட்டல்/i],
  ['natural-history', /natural\s*history|இயற்கை\s*வரலா/i],
  ['national-art-gallery', /national\s*art|தேசிய\s*கலை/i],
  ['cultural-heritage', /cultural\s*heritage|பண்பாட்டு\s*மரபு/i],
  ['museum-facilities', /facilities\s*pavilion|வசதிக்?\s*கூடம்/i],
  ['museum-exterior', /exterior|grounds|campus\s*promenade|வெளிப்புற/i],
];

const STOPWORDS = new Set([
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'in', 'on', 'at', 'to', 'for', 'of', 'and',
  'or', 'what', 'which', 'where', 'who', 'why', 'how', 'can', 'i', 'me', 'my', 'you', 'please',
  'tell', 'about', 'show', 'find', 'give', 'explain', 'describe', 'this', 'that', 'these',
  'it', 'its', 'does', 'do', 'did', 'be', 'by', 'with', 'from', 'as', 'into', 'near', 'museum',
  'exhibit', 'exhibits', 'artifact', 'artifacts', 'take', 'guide', 'reach', 'get', 'go', 'walk',
  'see', 'view', 'some', 'any', 'available', 'short', 'students', 'student', 'difference',
  'between', 'compare', 'versus', 'inside', 'outside', 'modeled', 'represented', 'happened',
  'during', 'located', 'provenance', 'technique', 'u', 'ur', 'pls', 'plz', 'want', 'wanna',
  'visit', 'lets', 'let', 'navigate', 'navigating', 'way', 'bring', 'there', 'here',
  'important', 'interesting', 'things', 'anything', 'something', 'could', 'would', 'similar',
  'related', 'belong', 'belongs', 'made', 'period', 'material', 'contain', 'contains',
  'பற்றி', 'கூறுங்கள்', 'விளக்குங்கள்', 'எங்கே', 'எங்கு', 'எப்படி', 'செல்வது', 'போவது',
  'உள்ளது', 'உள்ளன', 'என்ன', 'என்றால்', 'பார்க்கலாம்', 'காட்சியகத்திற்கு', 'அங்கே', 'அழைத்துச்', 'செல்', 'வழி', 'காட்டு',
]);

const GENERIC_WORDS = new Set([
  'painting', 'paintings', 'sculpture', 'sculptures', 'statue', 'statues',
  'gallery', 'galleries', 'information',
]);

const GALLERY_NAME_WORDS = new Set([
  'national', 'art', 'natural', 'history', 'main', 'cultural', 'heritage',
  'archaeology', 'bronze', 'gallery', 'galleries', 'digital', 'experience', 'தேசிய', 'கலை',
]);

const TAMIL_BRIDGE: Array<[RegExp, string[]]> = [
  [/நடராஜர்|ஆனந்த\s*தாண்டவ/i, ['nataraja', 'chola', 'bronze', 'shiva']],
  [/சோமாஸ்கந்தர்/i, ['somaskanda', 'shiva', 'uma', 'bronze']],
  [/புத்தர்/i, ['buddha', 'bhumisparsha', 'thai', 'bodhisattva']],
  [/நாணய/i, ['coin', 'coins', 'numismatics', 'kushan', 'huvishka', 'dinar']],
  [/மெழுகு|வார்ப்பு/i, ['lost-wax', 'casting', 'madhuchishta', 'swamimalai', 'panchaloha']],
  [/மட்பாண்ட|பாண்ட/i, ['pottery', 'terracotta', 'earthenware', 'jar']],
  [/கோபுரம்|மீனாட்சி/i, ['gopuram', 'meenakshi', 'madurai', 'temple', 'architecture']],
  [/தாராசுரம்|ஐராவதேஸ்வரர்|கற்சிற்ப/i, ['airavatesvara', 'darasuram', 'pillar', 'stone']],
  [/மாமல்லபுரம்|மகாபலிபுரம்/i, ['mahabalipuram', 'pallava', 'wall', 'relief']],
  [/யாழி|சிம்ம/i, ['simma', 'yazhi', 'mahabalipuram']],
  [/தஞ்சாவூர்/i, ['tanjore', 'thanjavur', 'brihadishvara']],
  [/ரவி\s*வர்மா/i, ['ravi', 'varma', 'damayanti', 'lakshmi']],
  [/புலி/i, ['tiger', 'bengal', 'wildlife']],
  [/யானை/i, ['elephant', 'indian', 'asian', 'wildlife']],
  [/மயில்/i, ['peacock', 'peafowl', 'wildlife']],
  [/டைனோசர்/i, ['dinosaur', 'titanosaur', 'giraffatitan', 'fossil']],
  [/புதைபடிவ|படிவ/i, ['fossil', 'fossils', 'ammonite', 'trilobite']],
  [/கனிம|மாணிக்க|குவார்ட்ஸ்/i, ['mineral', 'minerals', 'quartz', 'ruby', 'amethyst']],
  [/வரவேற்பு/i, ['reception', 'orientation', 'directory']],
  [/கழிவறை/i, ['restroom', 'restrooms', 'washroom']],
  [/குடிநீர்|தண்ணீர்/i, ['drinking', 'water', 'fountain']],
  [/நுழைவுச்?\s*சீட்டு|கட்டணம்/i, ['ticket', 'tickets', 'rates', 'hours']],
  [/தேசிய\s*கலை/i, ['national', 'art', 'gallery']],
  [/இயற்கை\s*வரலா/i, ['natural', 'history', 'gallery']],
  [/பண்பாட்டு/i, ['cultural', 'heritage']],
  [/தொல்லியல்/i, ['archaeology', 'bronze']],
  [/அமராவதி/i, ['amaravati', 'stupa', 'limestone']],
];

function tokenizeBilingual(text: string): string[] {
  const lower = text.toLowerCase();
  const raw = (lower.match(/[\w\u0B80-\u0BFF-]+/g) || []).filter(
    (t) => t.length >= 2 && !STOPWORDS.has(t),
  );
  const out: string[] = [];
  const seen = new Set<string>();
  for (const t of raw) {
    const stem = t.endsWith('s') && t.length > 3 && !t.endsWith('ss') ? t.slice(0, -1) : t;
    if (!seen.has(stem)) {
      seen.add(stem);
      out.push(stem);
    }
  }
  for (const [pat, syms] of TAMIL_BRIDGE) {
    if (pat.test(lower)) {
      for (const s of syms) {
        if (!seen.has(s)) {
          seen.add(s);
          out.push(s);
        }
      }
    }
  }
  return out;
}

export function detectLanguage(query: string, preferred: GuideLang): GuideLang {
  if (/[\u0B80-\u0BFF]/.test(query)) return 'ta';
  if (/\b(in tamil|explain.*in tamil|tamil language)\b/i.test(query)) return 'ta';
  if (/\b(in english|english please)\b/i.test(query)) return 'en';
  return preferred;
}

function toArtifactCard(kb: CanonicalKnowledgeBase, ex: CanonicalExhibit): GuideArtifactCard {
  const g = kb.galleries.find((x) => x.gallery_id === ex.gallery_id);
  return {
    exhibit_id: ex.exhibit_id,
    title: ex.exhibit_name,
    title_ta: ex.exhibit_name_ta,
    gallery_id: ex.gallery_id,
    gallery_name: g?.gallery_name || ex.gallery_id,
    gallery_name_ta: g?.gallery_name_ta || ex.gallery_id,
    period: ex.historical_period,
    material: ex.material,
    origin: ex.origin,
    image_reference: ex.image_reference,
    has_3d_model: Boolean(ex.model_reference),
  };
}

function makeCitations(
  kb: CanonicalKnowledgeBase,
  entities: Array<{
    id: string;
    title: string;
    title_ta: string;
    gallery_id: string;
    licence?: string;
    status?: string;
    sources?: Array<{ title?: string; creator?: string; url: string; licence?: string } | string>;
  }>,
): GuideCitation[] {
  const galNameById = new Map(kb.galleries.map((g) => [g.gallery_id, g.gallery_name]));
  const seen = new Set<string>();
  const cits: GuideCitation[] = [];
  for (const ent of entities) {
    for (const rawSrc of ent.sources || []) {
      const s = typeof rawSrc === 'string' ? { url: rawSrc } : rawSrc;
      const url = s.url || 'https://govtmuseumchennai.org/';
      const key = `${ent.id}:${url}`;
      if (seen.has(key)) continue;
      seen.add(key);
      cits.push({
        entity_id: ent.id,
        title: s.title || ent.title,
        title_ta: ent.title_ta,
        gallery: galNameById.get(ent.gallery_id) || 'Virtual Museum',
        creator: s.creator || 'Museum Archive',
        url,
        licence: ent.licence || s.licence || 'Verified Museum Reference',
        verification_status: ent.status || 'verified',
      });
    }
  }
  return cits;
}

function buildNavPayload(
  kb: CanonicalKnowledgeBase,
  destId: string | null | undefined,
  pose: SpatialVisitorContext['visitorPose'] | undefined,
  overrideCoords?: [number, number, number] | null,
): GuideNavigationPayload | null {
  if (!destId) return null;
  const nav = kb.navigation.find((n) => n.destination_id === destId);
  if (!nav) return null;
  const coords = overrideCoords || nav.coordinates;
  const d = dist3D(pose, coords);
  return {
    destination_id: destId,
    name: nav.name,
    zone: nav.zone,
    coordinates: coords,
    approx_distance_m: d,
    already_nearby: d !== null && d <= 5.0,
  };
}

function hasExplicitSubject(query: string, explicitGal: string | null, tokens: string[]): boolean {
  if (explicitGal) return true;
  const ql = query.toLowerCase();
  const named = tokens.filter((t) => !GENERIC_WORDS.has(t) && t.length >= 3);
  if (named.length > 0) return true;
  return /\b(nataraja|somaskanda|buddha|pottery|tiger|elephant|peacock|fossil|fossils|dinosaur|titanosaur|quartz|amethyst|ruby|coin|coins|lost-wax|tanjore|ravi varma|sher-gil|jamini|abanindranath|nandalal|meenakshi|gopuram|darasuram|mahabalipuram|yazhi|amaravati|harappa|chola|drinking water|restroom|toilet|ticket|reception|elevator|lift|wheelchair|bookshop)\b/i.test(
    ql,
  );
}

/**
 * Sends a visitor turn to FastAPI FAISS RAG server with session_id; transparently
 * falls back to local canonical hybrid + session engine when backend server is offline.
 */
export async function sendConversationalTurn(
  query: string,
  ctx: SpatialVisitorContext,
  session: ConversationSessionState,
): Promise<{ response: GuideQueryResponse; nextSession: ConversationSessionState }> {
  const t0 = performance.now();
  const kb = await loadCanonicalKnowledgeBase();

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 2400);
    const resp = await fetch(`${API_BASE}/api/guide/query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        query,
        language: ctx.language,
        session_id: session.sessionId,
        current_gallery_id: ctx.currentGalleryId,
        selected_exhibit_id: ctx.selectedExhibitId,
        visitor_pose: {
          x: ctx.visitorPose.x,
          y: ctx.visitorPose.y,
          z: ctx.visitorPose.z,
        },
      }),
    });
    window.clearTimeout(timer);
    if (resp.ok) {
      const payload = (await resp.json()) as Omit<GuideQueryResponse, 'backend_used'>;
      const topId = payload.retrieved_entity_ids[0] || session.activeEntityId;
      const exHit = kb.exhibits.find((e) => e.exhibit_id === topId);
      const galHit = kb.galleries.find((g) => g.gallery_id === topId);
      const facHit = kb.facilities.find((f) => f.facility_id === topId);
      const nextSession: ConversationSessionState = {
        ...session,
        language: payload.language,
        activeEntityId: topId,
        activeEntityType: exHit ? 'artifact' : galHit ? 'gallery' : facHit ? 'facility' : session.activeEntityType,
        activeGalleryId: exHit?.gallery_id || galHit?.gallery_id || session.activeGalleryId,
        recentExhibitIds: exHit
          ? [exHit.exhibit_id, ...session.recentExhibitIds.filter((x) => x !== exHit.exhibit_id)].slice(0, 6)
          : session.recentExhibitIds,
        suggestedEntityIds: payload.card_data?.items?.map((i) => i.exhibit_id) || session.suggestedEntityIds,
        lastNavDestId: payload.navigation?.destination_id || session.lastNavDestId,
      };
      return { response: { ...payload, backend_used: 'fastapi-faiss' }, nextSession };
    }
  } catch {
    // Offline fallback handled identically below
  }

  return runCanonicalConversationalTurn(kb, query, ctx, session, t0);
}

export function runCanonicalConversationalTurn(
  kb: CanonicalKnowledgeBase,
  rawQuery: string,
  ctx: SpatialVisitorContext,
  session: ConversationSessionState,
  t0 = performance.now(),
): { response: GuideQueryResponse; nextSession: ConversationSessionState } {
  const q = rawQuery.trim();
  const ql = q.toLowerCase();
  const effLang = detectLanguage(q, ctx.language);

  const explicitGal = GALLERY_ALIASES.find(([, re]) => re.test(q))?.[0] || null;
  const tokens = tokenizeBilingual(q);
  const subjectPresent = hasExplicitSubject(q, explicitGal, tokens);

  const wantsNav =
    /\b(take me|walk to|go to|let'?s go to|bring me to|i want to visit|want to visit|wanna visit|navigate(?:\s+me)?(?:\s+to|\s+there)?|route|directions|way to|show me the way|how do i (?:reach|get to)|how to (?:reach|get to)|guide me (?:to|there)|can (?:you|u) (?:take|navigate|guide|bring)|where can i (?:find|see|view)|where is|where are)\b/i.test(
      ql,
    ) || /(எங்கே|வழி\s*காட்டு|அழைத்துச்|எப்படி\s*(?:செல்வது|போவது)|எங்கு|பார்க்க\s*வேண்டும்)/.test(q);

  const finish = (
    intent: GuideIntent,
    answer_en: string,
    answer_ta: string,
    entity_ids: string[],
    cits: GuideCitation[],
    navigation: GuideNavigationPayload | null,
    generation_mode: string,
    card_type: GuideCardType = 'text',
    card_data: GuideCardData = {},
    sessionPatch: Partial<ConversationSessionState> = {},
  ): { response: GuideQueryResponse; nextSession: ConversationSessionState } => {
    const nextSession: ConversationSessionState = {
      ...session,
      ...sessionPatch,
      language: effLang,
      lastNavDestId: navigation?.destination_id || sessionPatch.lastNavDestId || session.lastNavDestId,
    };
    return {
      response: {
        query: rawQuery,
        session_id: session.sessionId,
        intent,
        language: effLang,
        answer_en,
        answer_ta,
        card_type,
        card_data,
        retrieved_chunk_ids: entity_ids.map((id) => `static_${id}_${effLang}`),
        retrieved_entity_ids: entity_ids,
        citations: cits,
        navigation,
        generation_mode,
        latency_ms: Math.round((performance.now() - t0) * 100) / 100,
        backend_used: 'canonical-static-hybrid',
      },
      nextSession,
    };
  };

  // --- A. SESSION FOLLOW-UP & CONTEXT RESOLUTION (when no explicit new subject is introduced) ---
  if (!subjectPresent) {
    // A1. Compare recent two artifacts ("difference between them", "compare them")
    if (
      (/\b(difference between them|compare them|compare both|how do they differ|those two)\b/i.test(ql) ||
        /(அவற்றின்?\s*வேறுபாடு|அவற்றை\s*ஒப்பிடு|இரண்டையும்\s*ஒப்பிடு)/.test(q)) &&
      session.recentExhibitIds.length >= 2
    ) {
      const ea = kb.exhibits.find((e) => e.exhibit_id === session.recentExhibitIds[1]);
      const eb = kb.exhibits.find((e) => e.exhibit_id === session.recentExhibitIds[0]);
      if (ea && eb) {
        const ga = kb.galleries.find((g) => g.gallery_id === ea.gallery_id);
        const gb = kb.galleries.find((g) => g.gallery_id === eb.gallery_id);
        const cits = makeCitations(kb, [
          { id: ea.exhibit_id, title: ea.exhibit_name, title_ta: ea.exhibit_name_ta, gallery_id: ea.gallery_id, licence: ea.licence, sources: ea.source_references },
          { id: eb.exhibit_id, title: eb.exhibit_name, title_ta: eb.exhibit_name_ta, gallery_id: eb.gallery_id, licence: eb.licence, sources: eb.source_references },
        ]);
        return finish(
          'ARTIFACT_COMPARISON',
          `Comparing ${ea.exhibit_name} and ${eb.exhibit_name}:\n• ${ea.exhibit_name} (${ga?.gallery_name || ea.gallery_id}) — Period: ${ea.historical_period}, Material: ${ea.material}. ${ea.description}\n• ${eb.exhibit_name} (${gb?.gallery_name || eb.gallery_id}) — Period: ${eb.historical_period}, Material: ${eb.material}. ${eb.description}`,
          `${ea.exhibit_name_ta} மற்றும் ${eb.exhibit_name_ta} ஒப்பீடு:\n• ${ea.exhibit_name_ta}: ${ea.description_ta}\n• ${eb.exhibit_name_ta}: ${eb.description_ta}`,
          [ea.exhibit_id, eb.exhibit_id],
          cits,
          buildNavPayload(kb, eb.navigation_destination_id, ctx.visitorPose, eb.world_coordinates),
          'conversational-comparison',
          'comparison',
          { comparison_pair: [toArtifactCard(kb, ea), toArtifactCard(kb, eb)] },
        );
      }
    }

    // A2. Ordinal selection ("Take me to the first one", "Explain the second one")
    let ordIdx: number | null = null;
    if (/\b(first\s*one|1st\s*one|first\s*exhibit|option\s*1)\b/i.test(ql) || /(முதல்\s*ஒன்ற|முதலாவது)/.test(q)) ordIdx = 0;
    else if (/\b(second\s*one|2nd\s*one|second\s*exhibit|option\s*2)\b/i.test(ql) || /(இரண்டாவது\s*ஒன்ற)/.test(q)) ordIdx = 1;
    else if (/\b(third\s*one|3rd\s*one|third\s*exhibit|option\s*3)\b/i.test(ql) || /(மூன்றாவது\s*ஒன்ற)/.test(q)) ordIdx = 2;

    if (ordIdx !== null && session.suggestedEntityIds[ordIdx]) {
      const ex = kb.exhibits.find((e) => e.exhibit_id === session.suggestedEntityIds[ordIdx!]);
      if (ex) {
        const g = kb.galleries.find((x) => x.gallery_id === ex.gallery_id);
        const cits = makeCitations(kb, [
          { id: ex.exhibit_id, title: ex.exhibit_name, title_ta: ex.exhibit_name_ta, gallery_id: ex.gallery_id, licence: ex.licence, sources: ex.source_references },
        ]);
        return finish(
          wantsNav ? 'NAVIGATION_REQUEST' : 'ARTIFACT_INFORMATION',
          `Certainly! I've selected ${ex.exhibit_name} in ${g?.gallery_name || ex.gallery_id}. ${wantsNav ? 'Click Start 3D Navigation below to follow the A* indoor route there.' : ex.description}`,
          `நிச்சயமாக! ${ex.exhibit_name_ta} (${g?.gallery_name_ta || ex.gallery_id}) தேர்ந்தெடுக்கப்பட்டது. ${wantsNav ? 'A* வழிசெலுத்தல் தயாராக உள்ளது.' : ex.description_ta}`,
          [ex.exhibit_id],
          cits,
          buildNavPayload(kb, ex.navigation_destination_id, ctx.visitorPose, ex.world_coordinates),
          'conversational-ordinal',
          wantsNav ? 'navigation' : 'artifact',
          { artifact: toArtifactCard(kb, ex) },
          { activeEntityId: ex.exhibit_id, activeEntityType: 'artifact', activeGalleryId: ex.gallery_id },
        );
      }
    }

    // A3. "Is there anything similar?"
    if (
      session.activeEntityId &&
      (/\b(anything\s*similar|similar\s*(exhibits?|artifacts?|pieces?)|related\s*(exhibits?|artifacts?)|more\s*like\s*it)\b/i.test(ql) ||
        /(இதே\s*போன்ற|ஒத்த\s*கலைப்பொரு|இதைப்\s*போன்ற)/.test(q))
    ) {
      const anchor = kb.exhibits.find((e) => e.exhibit_id === session.activeEntityId);
      if (anchor) {
        const rel = kb.exhibits
          .filter((e) => e.exhibit_id !== anchor.exhibit_id && (e.category === anchor.category || e.gallery_id === anchor.gallery_id))
          .slice(0, 3);
        if (rel.length) {
          const enList = rel.map((r, i) => `${i + 1}. ${r.exhibit_name} (${kb.galleries.find((g) => g.gallery_id === r.gallery_id)?.gallery_name} — ${r.historical_period})`).join('\n');
          const taList = rel.map((r, i) => `${i + 1}. ${r.exhibit_name_ta}`).join('\n');
          return finish(
            'ARTIFACT_INFORMATION',
            `Yes! Related exhibits connected to ${anchor.exhibit_name} include:\n${enList}\nYou can say "Take me to the first one" or ask about any of them.`,
            `ஆம்! ${anchor.exhibit_name_ta} உடன் தொடர்புடைய காட்சிகள்:\n${taList}`,
            rel.map((r) => r.exhibit_id),
            makeCitations(kb, rel.map((r) => ({ id: r.exhibit_id, title: r.exhibit_name, title_ta: r.exhibit_name_ta, gallery_id: r.gallery_id, licence: r.licence, sources: r.source_references }))),
            buildNavPayload(kb, rel[0].navigation_destination_id, ctx.visitorPose, rel[0].world_coordinates),
            'conversational-related',
            'artifact',
            { artifact: toArtifactCard(kb, rel[0]), related_items: rel.map((r) => toArtifactCard(kb, r)) },
            { suggestedEntityIds: rel.map((r) => r.exhibit_id) },
          );
        }
      }
    }

    // A4. "What can I see there?" / "Interesting things there"
    if (
      session.activeGalleryId &&
      (/\b(there|that gallery|inside it|interesting things there)\b/i.test(ql) || /(அங்கே\s*என்ன|அந்தக்?\s*கூடத்தில்)/.test(q)) &&
      !wantsNav
    ) {
      const g = kb.galleries.find((x) => x.gallery_id === session.activeGalleryId);
      if (g) {
        const galEx = kb.exhibits.filter((e) => e.gallery_id === g.gallery_id).slice(0, 4);
        const listEn = galEx.map((e, i) => `${i + 1}. ${e.exhibit_name} (${e.historical_period})`).join('\n');
        const listTa = galEx.map((e, i) => `${i + 1}. ${e.exhibit_name_ta}`).join('\n');
        return finish(
          'GALLERY_INFORMATION',
          `Inside ${g.gallery_name}, you can discover:\n${listEn}\nWould you like me to explain one or take you there?`,
          `${g.gallery_name_ta} கூடத்தில் நீங்கள் பார்க்கக்கூடியவை:\n${listTa}`,
          [g.gallery_id, ...galEx.slice(0, 3).map((e) => e.exhibit_id)],
          makeCitations(kb, [{ id: g.gallery_id, title: g.gallery_name, title_ta: g.gallery_name_ta, gallery_id: g.gallery_id, sources: g.source_references }]),
          buildNavPayload(kb, g.navigation_destination_id, ctx.visitorPose),
          'conversational-gallery-highlights',
          'gallery_list',
          { items: galEx.map((e) => toArtifactCard(kb, e)) },
          { suggestedEntityIds: galEx.map((e) => e.exhibit_id) },
        );
      }
    }

    // A5. Pronoun navigation ("Take me there", "Can you navigate me there?", "Which gallery contains it?")
    const isPronounNav =
      /\b(take me there|can (?:you|u) (?:navigate|take|guide|bring) me there|navigate (?:me )?there|guide me there|go there|let'?s go there|where can i (?:see|find) it|which gallery contains it|where is it)\b/i.test(
        ql,
      ) || /(அங்கே\s*(?:அழைத்துச்|வழி\s*காட்டு|செல்)|அது\s*(?:எங்கே|எந்தக்?\s*கூடத்தில்))/.test(q);

    if (isPronounNav && (session.activeEntityId || session.activeGalleryId)) {
      const fac = kb.facilities.find((f) => f.facility_id === session.activeEntityId);
      if (fac && !fac.navigable) {
        return finish(
          'FACILITY_INFORMATION',
          `${fac.facility_name} is provided as verified visitor information only and is not physically modeled as a navigable location in the 3D scene. ${fac.availability_status}`,
          `${fac.facility_name_ta} என்பது தகவல் மட்டுமே; 3D வளாகத்தில் நேரடி வழிசெலுத்தல் இடம் இல்லை. ${fac.availability_status_ta}`,
          [fac.facility_id],
          makeCitations(kb, [{ id: fac.facility_id, title: fac.facility_name, title_ta: fac.facility_name_ta, gallery_id: 'museum-facilities', sources: fac.source_references }]),
          null,
          'conversational-facility-guard',
          'facility',
          { facility_name: fac.facility_name, navigable: false, status: fac.availability_status },
        );
      }
      const ex = kb.exhibits.find((e) => e.exhibit_id === session.activeEntityId);
      if (ex) {
        const g = kb.galleries.find((x) => x.gallery_id === ex.gallery_id);
        return finish(
          'NAVIGATION_REQUEST',
          `${ex.exhibit_name} is displayed in ${g?.gallery_name || ex.gallery_id}. I've prepared the indoor route for you — click Start 3D Navigation below!`,
          `${ex.exhibit_name_ta} என்பது ${g?.gallery_name_ta || ex.gallery_id} கூடத்தில் உள்ளது. A* வழித்தடம் தயாராக உள்ளது!`,
          [ex.exhibit_id],
          makeCitations(kb, [{ id: ex.exhibit_id, title: ex.exhibit_name, title_ta: ex.exhibit_name_ta, gallery_id: ex.gallery_id, licence: ex.licence, sources: ex.source_references }]),
          buildNavPayload(kb, ex.navigation_destination_id, ctx.visitorPose, ex.world_coordinates),
          'conversational-navigation',
          'navigation',
          { artifact: toArtifactCard(kb, ex) },
        );
      }
      const gal = kb.galleries.find((g) => g.gallery_id === (session.activeEntityId || session.activeGalleryId));
      if (gal) {
        return finish(
          'NAVIGATION_REQUEST',
          `Certainly! I'll guide you to ${gal.gallery_name} (${gal.building}). Click Start 3D Navigation below to follow the A* path.`,
          `நிச்சயமாக! ${gal.gallery_name_ta} பகுதிக்கான A* வழித்தடம் தயாராக உள்ளது.`,
          [gal.gallery_id],
          makeCitations(kb, [{ id: gal.gallery_id, title: gal.gallery_name, title_ta: gal.gallery_name_ta, gallery_id: gal.gallery_id, sources: gal.source_references }]),
          buildNavPayload(kb, gal.navigation_destination_id, ctx.visitorPose),
          'conversational-navigation',
          'navigation',
        );
      }
    }

    // A6. Pronoun attribute details ("Who made it?", "Which period does it belong to?", "What material is it made of?")
    if (
      session.activeEntityId &&
      (/\b(it|its|that\s*one|this\s*one)\b/i.test(ql) ||
        /^(who made|which period|what period|what material|when was it|tell me more)/i.test(ql) ||
        /(அதன்\s*(?:காலம்|பொருள்|சிற்பி)|யார்\s*(?:செய்த|உருவாக்க)|மேலும்\s*கூறு)/.test(q))
    ) {
      const ex = kb.exhibits.find((e) => e.exhibit_id === session.activeEntityId);
      if (ex) {
        const g = kb.galleries.find((x) => x.gallery_id === ex.gallery_id);
        let ansEn = `${ex.exhibit_name} (${g?.gallery_name || ex.gallery_id} • ${ex.historical_period}): ${ex.description}`;
        let ansTa = `${ex.exhibit_name_ta}: ${ex.description_ta}`;
        if (/\b(who made|creator|artist|sculptor|created)\b/i.test(ql) || /(யார்\s*(?:செய்த|உருவாக்க))/.test(q)) {
          const creator = ex.source_references?.[0]?.creator || ex.origin;
          ansEn = `${ex.exhibit_name} is attributed to ${ex.origin} (verified source/archive: ${creator}).`;
          ansTa = `${ex.exhibit_name_ta} — மூலம்: ${creator}.`;
        } else if (/\b(period|era|dynasty|century|date|age|when)\b/i.test(ql) || /(காலம்|நூற்றாண்டு)/.test(q)) {
          ansEn = `${ex.exhibit_name} dates to: ${ex.historical_period}.`;
          ansTa = `${ex.exhibit_name_ta} காலம்: ${ex.historical_period}.`;
        } else if (/\b(material|made of|medium)\b/i.test(ql) || /(பொருள்|எதால்)/.test(q)) {
          ansEn = `${ex.exhibit_name} is made of ${ex.material} (${ex.technique}).`;
          ansTa = `${ex.exhibit_name_ta} உருவாக்கப்பட்ட பொருள்: ${ex.material}.`;
        }
        return finish(
          'ARTIFACT_INFORMATION',
          ansEn,
          ansTa,
          [ex.exhibit_id],
          makeCitations(kb, [{ id: ex.exhibit_id, title: ex.exhibit_name, title_ta: ex.exhibit_name_ta, gallery_id: ex.gallery_id, licence: ex.licence, sources: ex.source_references }]),
          buildNavPayload(kb, ex.navigation_destination_id, ctx.visitorPose, ex.world_coordinates),
          'conversational-context',
          'artifact',
          { artifact: toArtifactCard(kb, ex) },
        );
      }
    }
  }

  // --- B. GREETING ---
  if (/^(hi|hello|hey|good\s*(morning|afternoon|evening)|thanks?|thank you|bye|வணக்கம்|நன்றி)[!.\s?]*$/i.test(ql)) {
    return finish(
      'GENERAL_CONVERSATION',
      "Welcome to the Government Museum virtual experience!\n\nI'm your virtual museum guide. I can help you discover galleries, learn about historical artifacts, explore cultural heritage, find visitor facilities and navigate through the museum.\n\nWhat would you like to explore today?",
      'அரசு அருங்காட்சியக மெய்நிகர் அனுபவத்திற்கு நல்வரவு!\n\nநான் உங்கள் மெய்நிகர் அருங்காட்சியக வழிகாட்டி. காட்சியகங்களைக் கண்டறியவும், வரலாற்றுக் கலைப்பொருட்களைப் பற்றி அறியவும், வசதிகளைக் கண்டறிந்து வழிசெலுத்தவும் உதவுவேன்.\n\nஇன்று நீங்கள் எதை ஆராய விரும்புகிறீர்கள்?',
      [],
      [],
      null,
      'conversational-greeting',
    );
  }

  // --- C. GALLERY DIRECTORY ---
  if (
    !explicitGal &&
    (/\b(what|which|list|show|how many)\s+(exhibition\s+)?(galleries|wings|halls|sections)\b/i.test(ql) ||
      /\bgalleries\s+(are\s+)?available\b/i.test(ql) ||
      /(என்னென்ன\s*காட்சியகங்கள்|எத்தனை\s*காட்சியகங்கள்|காட்சியகங்கள்\s*என்ன)/.test(q))
  ) {
    const exhibGals = kb.galleries.filter((g) => g.gallery_category === 'exhibition');
    const otherGals = kb.galleries.filter((g) => g.gallery_category !== 'exhibition');
    const ordered = [...exhibGals, ...otherGals];
    const enLines = ordered.map((g, i) => `${i + 1}. ${g.gallery_name} (${g.building} — ${g.exhibit_ids.length} items)`);
    const taLines = ordered.map((g, i) => `${i + 1}. ${g.gallery_name_ta} (${g.gallery_name} — ${g.exhibit_ids.length} காட்சிகள்)`);
    return finish(
      'GALLERY_DIRECTORY',
      `The museum has ${exhibGals.length} exhibition galleries plus 2 visitor/campus sections:\n${enLines.join('\n')}\nWhich gallery would you like to explore?`,
      `இந்த அருங்காட்சியகத்தில் ${exhibGals.length} கண்காட்சிக் கூடங்களும் 2 வளாகப் பிரிவுகளும் உள்ளன:\n${taLines.join('\n')}\nஎந்தக் கூடத்தை நீங்கள் பார்க்க விரும்புகிறீர்கள்?`,
      ['dir_museum_sections', ...exhibGals.map((g) => g.gallery_id)],
      makeCitations(kb, exhibGals.map((g) => ({ id: g.gallery_id, title: g.gallery_name, title_ta: g.gallery_name_ta, gallery_id: g.gallery_id, sources: g.source_references }))),
      buildNavPayload(kb, 'dest-main-gallery', ctx.visitorPose),
      'structured-directory',
      'gallery_list',
      {
        galleries: exhibGals.map((g) => ({
          gallery_id: g.gallery_id,
          name: g.gallery_name,
          name_ta: g.gallery_name_ta,
          count: g.exhibit_ids.length,
          nav_dest_id: g.navigation_destination_id,
        })),
      },
      { activeGalleryId: 'main-gallery' },
    );
  }

  // --- D. COMPARISON OF TWO EXPLICIT ARTIFACTS ("difference between Nataraja and Somaskanda") ---
  if (/\b(compare|difference between|versus|\bvs\.?\b)\b/i.test(ql) || /(ஒப்பிடு|வேறுபாடு)/.test(q)) {
    const cleaned = q.replace(/^.*?\b(compare|difference between)\b/i, '').trim();
    const parts = cleaned.split(/\b(?:and|vs\.?|versus|with)\b|மற்றும்/i).map((s) => s.trim()).filter(Boolean);
    if (parts.length >= 2) {
      const findBestEx = (part: string) => {
        const pt = tokenizeBilingual(part);
        return kb.exhibits
          .map((e) => {
            const hay = `${e.exhibit_name} ${e.exhibit_name_ta} ${e.material} ${e.description}`.toLowerCase();
            return { e, sc: pt.filter((t) => hay.includes(t)).length + (hay.includes(part.toLowerCase()) ? 3 : 0) };
          })
          .sort((a, b) => b.sc - a.sc)[0]?.e;
      };
      const ea = findBestEx(parts[0]);
      const eb = findBestEx(parts[1]);
      if (ea && eb && ea.exhibit_id !== eb.exhibit_id) {
        return finish(
          'ARTIFACT_COMPARISON',
          `Comparing ${ea.exhibit_name} and ${eb.exhibit_name}:\n• ${ea.exhibit_name} (${ea.historical_period}, ${ea.material}): ${ea.description}\n• ${eb.exhibit_name} (${eb.historical_period}, ${eb.material}): ${eb.description}`,
          `${ea.exhibit_name_ta} மற்றும் ${eb.exhibit_name_ta} ஒப்பீடு:\n• ${ea.exhibit_name_ta}: ${ea.description_ta}\n• ${eb.exhibit_name_ta}: ${eb.description_ta}`,
          [ea.exhibit_id, eb.exhibit_id],
          makeCitations(kb, [
            { id: ea.exhibit_id, title: ea.exhibit_name, title_ta: ea.exhibit_name_ta, gallery_id: ea.gallery_id, licence: ea.licence, sources: ea.source_references },
            { id: eb.exhibit_id, title: eb.exhibit_name, title_ta: eb.exhibit_name_ta, gallery_id: eb.gallery_id, licence: eb.licence, sources: eb.source_references },
          ]),
          buildNavPayload(kb, ea.navigation_destination_id, ctx.visitorPose, ea.world_coordinates),
          'hybrid-comparison',
          'comparison',
          { comparison_pair: [toArtifactCard(kb, ea), toArtifactCard(kb, eb)] },
          { activeEntityId: ea.exhibit_id, activeEntityType: 'artifact', recentExhibitIds: [eb.exhibit_id, ea.exhibit_id] },
        );
      }
    }
  }

  // --- E. CURRENT LOCATION ---
  if (
    !explicitGal &&
    (/\b(near my current location|nearby exhibits?|around me|where am i|my current location|in this gallery|in this hall|what is here)\b/i.test(ql) ||
      /(அருகில்\s*உள்ள|தற்போதைய\s*இட|இந்தக்?\s*கூடத்தில்\s*என்ன|நான்\s*எங்கே)/.test(q))
  ) {
    const curGid = ctx.currentGalleryId || mapZoneLabelToGalleryId(ctx.currentZoneLabel);
    const g = kb.galleries.find((x) => x.gallery_id === curGid) || kb.galleries[0];
    const inGal = kb.exhibits
      .filter((e) => e.gallery_id === g.gallery_id)
      .sort((a, b) => (dist3D(ctx.visitorPose, a.world_coordinates) ?? 999) - (dist3D(ctx.visitorPose, b.world_coordinates) ?? 999))
      .slice(0, 4);
    const first = inGal[0];
    return finish(
      'CURRENT_LOCATION_QUERY',
      `You are currently in ${g.gallery_name} (${g.building}). Nearby exhibits: ${inGal.map((e) => e.exhibit_name).join('; ')}.`,
      `நீங்கள் தற்போது ${g.gallery_name_ta} பகுதியில் உள்ளீர்கள். அருகிலுள்ள காட்சிகள்: ${inGal.map((e) => e.exhibit_name_ta).join('; ')}.`,
      [g.gallery_id, ...inGal.map((e) => e.exhibit_id)],
      makeCitations(kb, [{ id: g.gallery_id, title: g.gallery_name, title_ta: g.gallery_name_ta, gallery_id: g.gallery_id, sources: g.source_references }]),
      first ? buildNavPayload(kb, first.navigation_destination_id, ctx.visitorPose, first.world_coordinates) : buildNavPayload(kb, g.navigation_destination_id, ctx.visitorPose),
      'spatial-proximity',
      'gallery_list',
      { items: inGal.map((e) => toArtifactCard(kb, e)) },
      { activeGalleryId: g.gallery_id, suggestedEntityIds: inGal.map((e) => e.exhibit_id) },
    );
  }

  // --- F. FACILITIES ---
  const isFacility =
    /\b(facilities|facility|amenities|reception|help\s*desk|restrooms?|toilets?|washroom|drinking\s*water|water\s*fountain|cloakroom|luggage|locker|parking|wheelchair|tactile|elevators?|lifts?|ramps?|first\s*aid|medical|emergency|seating|benches|cafe|bookshop|ticket\s*price|ticket\s*cost|admission\s*fee|opening\s*hours|visiting\s*hours|timings|holidays)\b/i.test(
      ql,
    ) ||
    /(வசதிகள்|வரவேற்பு|கழிவறை|குடிநீர்|தண்ணீர்|நுழைவுச்?\s*சீட்டு|கட்டணம்|பார்வை\s*நேரம்|மின்தூக்கி|முதலுதவி|இருக்கை|சிற்றுண்டி|புத்தக)/.test(q);

  if (isFacility) {
    if (/\bfacilities\b/i.test(ql) && !/(water|ticket|price|hour|reception|restroom|toilet|lift|parking|first aid|bookshop)/i.test(ql)) {
      const navNames = kb.facilities.filter((f) => f.navigable).map((f) => f.facility_name).join(', ');
      const infoNames = kb.facilities.filter((f) => !f.navigable).map((f) => f.facility_name).join(', ');
      return finish(
        'FACILITY_INFORMATION',
        `Verified 3D Navigable Facilities: ${navNames}.\nInformation-Only (Not Modeled in 3D Scene): ${infoNames}.\nCheck https://govtmuseumchennai.org for live ticket rates and visiting hours.`,
        `3D வளாகத்தில் உள்ள வசதிகள்: வரவேற்பு மையம், நுழைவுச் சீட்டு வளாகம், கழிவறைகள், சிற்றுண்டி மற்றும் புத்தக நிலையம், தொடு உணர்வு நடைபாதை, வெளியேறும் வழிகள். குடிநீர், மின்தூக்கி மற்றும் முதலுதவி அறை தகவல் மட்டுமே.`,
        kb.facilities.slice(0, 4).map((f) => f.facility_id),
        makeCitations(kb, [{ id: 'fac_reception_hub', title: 'Visitor Facilities Pavilion', title_ta: 'வசதிகள்', gallery_id: 'museum-facilities', sources: kb.facilities[0].source_references }]),
        buildNavPayload(kb, 'dest-visitor-reception', ctx.visitorPose),
        'facility-overview',
        'facility',
        { facility_name: 'Museum Facilities', navigable: true, status: navNames },
        { activeEntityId: 'fac_reception_hub', activeEntityType: 'facility', activeGalleryId: 'museum-facilities' },
      );
    }

    const best = kb.facilities
      .map((f) => {
        const hay = `${f.facility_name} ${f.facility_name_ta} ${f.description} ${f.availability_status}`.toLowerCase();
        const hits = tokens.filter((t) => hay.includes(t)).length;
        return { f, score: hits + (f.facility_id === 'fac_ticket_plaza' && /ticket|price|hour|கட்டணம்/.test(ql) ? 3 : 0) };
      })
      .sort((a, b) => b.score - a.score)[0]?.f;

    if (best) {
      return finish(
        'FACILITY_INFORMATION',
        `${best.facility_name} — ${best.navigable ? 'Available in 3D Scene (Navigable)' : 'Information-Only (Not Modeled in 3D Scene)'}. ${best.description} ${best.availability_status}`,
        `${best.facility_name_ta}: ${best.description_ta} ${best.availability_status_ta}`,
        [best.facility_id],
        makeCitations(kb, [{ id: best.facility_id, title: best.facility_name, title_ta: best.facility_name_ta, gallery_id: 'museum-facilities', sources: best.source_references }]),
        best.navigable ? buildNavPayload(kb, best.navigation_destination_id, ctx.visitorPose, best.coordinates) : null,
        'facility-detail',
        'facility',
        { facility_name: best.facility_name, navigable: best.navigable, status: best.availability_status },
        { activeEntityId: best.facility_id, activeEntityType: 'facility', activeGalleryId: 'museum-facilities' },
      );
    }
  }

  // --- G. EXPLICIT GALLERY INFO / NAVIGATION / COMPOUND REQUEST ---
  const hasArtifactWord = /\b(nataraja|coin|coins|somaskanda|buddha|pottery|tiger|elephant|fossil|fossils|dinosaur|tanjore|meenakshi|gopuram|darasuram|lost-wax)\b/i.test(ql);
  if (explicitGal && (!hasArtifactWord || wantsNav)) {
    const g = kb.galleries.find((x) => x.gallery_id === explicitGal);
    if (g) {
      const galEx = kb.exhibits.filter((e) => e.gallery_id === g.gallery_id);
      // Compound request: "What are the important things in Natural History, and can you take me to the fossils?"
      const compoundMatch = q.match(
        /\b(?:and|,)\s+(?:can\s+(?:you|u)\s+|please\s+|could\s+you\s+)?(?:take\s+me\s+to|navigate\s+(?:me\s+)?to|guide\s+me\s+to|go\s+to)\s+(?:the\s+)?(.+?)[?.!]*$/i,
      );
      if (compoundMatch && compoundMatch[1]) {
        const subToks = tokenizeBilingual(compoundMatch[1]);
        const subEx = galEx
          .map((e) => {
            const hay = `${e.exhibit_name} ${e.category} ${e.description}`.toLowerCase();
            return { e, sc: subToks.filter((t) => hay.includes(t)).length };
          })
          .sort((a, b) => b.sc - a.sc)[0]?.e;
        if (subEx) {
          return finish(
            'GALLERY_INFORMATION',
            `${g.gallery_name} (${g.building}) features ${galEx.length} curated exhibits. ${g.description}\n\nI've also located ${subEx.exhibit_name} inside ${g.gallery_name} and prepared your A* indoor route straight there.`,
            `${g.gallery_name_ta} பகுதியில் ${galEx.length} காட்சிகள் உள்ளன. ${subEx.exhibit_name_ta} பகுதிக்கான A* வழித்தடமும் தயாராக உள்ளது.`,
            [g.gallery_id, subEx.exhibit_id],
            makeCitations(kb, [
              { id: g.gallery_id, title: g.gallery_name, title_ta: g.gallery_name_ta, gallery_id: g.gallery_id, sources: g.source_references },
              { id: subEx.exhibit_id, title: subEx.exhibit_name, title_ta: subEx.exhibit_name_ta, gallery_id: subEx.gallery_id, licence: subEx.licence, sources: subEx.source_references },
            ]),
            buildNavPayload(kb, subEx.navigation_destination_id, ctx.visitorPose, subEx.world_coordinates),
            'compound-gallery-navigation',
            'gallery_list',
            { items: [toArtifactCard(kb, subEx), ...galEx.filter((x) => x.exhibit_id !== subEx.exhibit_id).slice(0, 3).map((x) => toArtifactCard(kb, x))] },
            { activeEntityId: subEx.exhibit_id, activeEntityType: 'artifact', activeGalleryId: g.gallery_id, suggestedEntityIds: galEx.slice(0, 4).map((x) => x.exhibit_id) },
          );
        }
      }

      if (!hasArtifactWord) {
        const sampleEn = galEx.slice(0, 4).map((e) => e.exhibit_name).join(', ');
        const sampleTa = galEx.slice(0, 4).map((e) => e.exhibit_name_ta).join(', ');
        const ansEn = wantsNav
          ? `Certainly! I've prepared the indoor route to ${g.gallery_name} (${g.building}). Click Start 3D Navigation below to follow the A* path.`
          : `${g.gallery_name} (${g.building}) houses ${g.exhibit_ids.length} exhibits. ${g.description}${sampleEn ? ` Highlights: ${sampleEn}.` : ''}`;
        const ansTa = wantsNav
          ? `நிச்சயமாக! ${g.gallery_name_ta} பகுதிக்கான A* வழித்தடம் தயாராக உள்ளது.`
          : `${g.gallery_name_ta} பகுதியில் ${g.exhibit_ids.length} பதிவுகள் உள்ளன. ${g.description_ta}${sampleTa ? ` முக்கியக் காட்சிகள்: ${sampleTa}.` : ''}`;
        return finish(
          wantsNav ? 'NAVIGATION_REQUEST' : 'GALLERY_INFORMATION',
          ansEn,
          ansTa,
          [g.gallery_id, ...galEx.slice(0, 3).map((e) => e.exhibit_id)],
          makeCitations(kb, [{ id: g.gallery_id, title: g.gallery_name, title_ta: g.gallery_name_ta, gallery_id: g.gallery_id, sources: g.source_references }]),
          buildNavPayload(kb, g.navigation_destination_id, ctx.visitorPose),
          wantsNav ? 'explicit-gallery-route' : 'structured-gallery',
          wantsNav ? 'navigation' : 'gallery_list',
          { items: galEx.slice(0, 4).map((e) => toArtifactCard(kb, e)) },
          { activeEntityId: g.gallery_id, activeEntityType: 'gallery', activeGalleryId: g.gallery_id, suggestedEntityIds: galEx.slice(0, 4).map((e) => e.exhibit_id) },
        );
      }
    }
  }

  // --- H. HYBRID SCORING ACROSS EXHIBITS + LEARNING RECORDS ---
  const searchToks = tokens.filter((t) => !GENERIC_WORDS.has(t));
  const cands: Array<{ score: number; id: string; kind: 'exhibit' | 'learning'; ex?: CanonicalExhibit }> = [];

  for (const e of kb.exhibits) {
    const hay = `${e.exhibit_id} ${e.exhibit_name} ${e.exhibit_name_ta} ${e.category} ${e.material} ${e.historical_period} ${e.description} ${e.description_ta}`.toLowerCase();
    const hits = searchToks.filter((t) => hay.includes(t));
    if (searchToks.length > 0 && hits.length === 0) continue;
    let sc = hits.length * 2.6;
    const titleHits = searchToks.filter((t) => e.exhibit_name.toLowerCase().includes(t)).length;
    sc += titleHits * 1.8;
    if (explicitGal && e.gallery_id === explicitGal) sc += 1.5;
    cands.push({ score: sc + 0.6, id: e.exhibit_id, kind: 'exhibit', ex: e });
  }

  for (const l of kb.digital_learning) {
    const hay = `${l.learning_id} ${l.title} ${l.title_ta} ${l.period_or_region} ${l.description} ${l.description_ta}`.toLowerCase();
    const hits = searchToks.filter((t) => hay.includes(t));
    if (searchToks.length > 0 && hits.length === 0) continue;
    let sc = hits.length * 2.2;
    if (l.topic_type !== 'educational_quiz') sc += 0.4;
    cands.push({ score: sc, id: l.learning_id, kind: 'learning' });
  }

  cands.sort((a, b) => b.score - a.score);
  const top = cands[0];

  if (!top) {
    return finish(
      'UNKNOWN_QUERY',
      'I could not find verified information about that particular detail in our museum collection. Would you like me to introduce our six exhibition galleries or tell you about the Chola Nataraja bronze?',
      'அருங்காட்சியகத் தொகுப்பில் இதற்கான சரிபார்க்கப்பட்ட விவரம் இல்லை. எங்கள் 6 காட்சியகங்கள் அல்லது சோழர் நடராஜர் சிற்பத்தைப் பற்றி விளக்கட்டுமா?',
      [],
      [],
      null,
      'conversational-clarification',
    );
  }

  if (top.kind === 'exhibit' && top.ex) {
    const e = top.ex;
    const g = kb.galleries.find((x) => x.gallery_id === e.gallery_id);
    return finish(
      wantsNav ? 'NAVIGATION_REQUEST' : 'ARTIFACT_INFORMATION',
      `${e.exhibit_name} (${g?.gallery_name || e.gallery_id} • Period: ${e.historical_period} • Material: ${e.material}). ${e.description}`,
      `${e.exhibit_name_ta} (${g?.gallery_name_ta || e.gallery_id} • காலம்: ${e.historical_period}). ${e.description_ta}`,
      [e.exhibit_id],
      makeCitations(kb, [{ id: e.exhibit_id, title: e.exhibit_name, title_ta: e.exhibit_name_ta, gallery_id: e.gallery_id, licence: e.licence, sources: e.source_references }]),
      buildNavPayload(kb, e.navigation_destination_id, ctx.visitorPose, e.world_coordinates),
      'hybrid-exhibit',
      wantsNav ? 'navigation' : 'artifact',
      { artifact: toArtifactCard(kb, e) },
      {
        activeEntityId: e.exhibit_id,
        activeEntityType: 'artifact',
        activeGalleryId: e.gallery_id,
        recentExhibitIds: [e.exhibit_id, ...session.recentExhibitIds.filter((x) => x !== e.exhibit_id)].slice(0, 6),
      },
    );
  }

  const l = kb.digital_learning.find((x) => x.learning_id === top.id)!;
  return finish(
    'HERITAGE_INFORMATION',
    `${l.title} (${l.period_or_region}): ${l.description}`,
    `${l.title_ta}: ${l.description_ta}`,
    [l.learning_id],
    makeCitations(kb, [{ id: l.learning_id, title: l.title, title_ta: l.title_ta, gallery_id: l.gallery_id, sources: l.source_references }]),
    buildNavPayload(kb, l.navigation_destination_id, ctx.visitorPose),
    'hybrid-learning',
    'heritage',
    {},
    { activeEntityId: l.learning_id, activeEntityType: 'heritage', activeGalleryId: l.gallery_id },
  );
}

export { GALLERY_NAME_WORDS };
