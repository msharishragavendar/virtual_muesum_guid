import { NavDestination } from '../navigation/navigationGraph';
import {
  evaluateTurnByTurnGuidance,
  museumNavGraph,
  PathResult,
  TurnGuidance,
} from '../navigation/pathfinding';
import {
  GALLERY_DIRECTORY_META,
  mapZoneLabelToGalleryId,
  UnifiedKnowledgeBase,
  UnifiedRagDocument,
} from './unifiedKnowledgeBase';

export type AssistantLanguage = 'en' | 'ta';

export interface SpatialVisitorContext {
  currentZoneLabel: string;
  currentGalleryId: string;
  visitorPose: {
    x: number;
    y: number;
    z: number;
    headingX?: number;
    headingZ?: number;
  };
  selectedExhibitId: string | null;
  language: AssistantLanguage;
  selectedDestinationId: string | null;
  isNavigating: boolean;
  remainingDistanceMeters: number | null;
}

export interface AssistantCitation {
  id: string;
  title: string;
  tamilTitle: string;
  galleryName: string;
  license: string;
  sourceUrl: string;
}

export interface AssistantNavAction {
  destId: string;
  labelEn: string;
  labelTa: string;
  distanceMeters: number;
  estimatedMinutes: number;
  firstDirectionEn: string;
  firstDirectionTa: string;
  alreadyNearby: boolean;
  autoTriggered: boolean;
}

export interface AssistantTurnResult {
  query: string;
  detectedLanguage: AssistantLanguage;
  intent:
    | 'current-exhibit'
    | 'gallery-discovery'
    | 'nearest-gallery'
    | 'navigation'
    | 'comparison'
    | 'student-summary'
    | 'interesting-fact'
    | 'unavailable'
    | 'artifact-qa';
  answerEn: string;
  answerTa: string;
  retrievedDocs: UnifiedRagDocument[];
  retrievedIds: string[];
  citations: AssistantCitation[];
  navAction: AssistantNavAction | null;
  spatialSummaryEn: string;
  spatialSummaryTa: string;
  grounded: boolean;
  mode: 'grounded-rag-local' | 'grounded-llm-proxy';
  latencyMs: number;
}

const GENERIC_MUSEUM_TERMS = new Set([
  'painting', 'paintings', 'sculpture', 'sculptures', 'statue', 'statues',
  'artifact', 'artifacts', 'exhibit', 'exhibits', 'bronze', 'stone', 'art',
  'indian', 'india', 'history', 'historical', 'period', 'ancient', 'traditional',
  'gallery', 'temple', 'museum', 'manuscript', 'relief', 'work',
]);

const STOPWORDS = new Set([
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'in', 'on', 'at', 'to', 'for', 'of', 'and', 'or',
  'what', 'which', 'where', 'who', 'why', 'how', 'can', 'i', 'me', 'my', 'you', 'please', 'tell',
  'about', 'show', 'find', 'give', 'explain', 'describe', 'this', 'that', 'these', 'it', 'its',
  'does', 'do', 'did', 'be', 'by', 'with', 'from', 'as', 'into', 'near', 'museum', 'gallery',
  'exhibit', 'artifact', 'take', 'guide', 'reach', 'get', 'go', 'walk', 'see', 'some', 'any',
  'short', 'explanation', 'summary', 'simple', 'suitable', 'student', 'students', 'kids',
  'difference', 'between', 'compare', 'versus', 'interesting', 'fact', 'facts', 'important',
  'belong', 'belongs', 'made', 'used', 'material', 'materials', 'locate', 'located', 'contains',
]);

// Bilingual Tamil <-> English domain bridge without hallucinating external facts
const TAMIL_LEXICON: Array<[RegExp, string[]]> = [
  [/நடராஜர்|ஆனந்த\s*தாண்டவ/, ['nataraja', 'chola', 'bronze', 'shiva']],
  [/சோமாஸ்கந்தர்/, ['somaskanda', 'shiva', 'uma', 'bronze']],
  [/புத்தர்/, ['buddha', 'bhumisparsha', 'thai', 'bodhisattva']],
  [/நாணய/, ['coin', 'coins', 'numismatics', 'kushan', 'huvishka', 'dinar']],
  [/மெழுகு|வார்ப்பு/, ['lost', 'wax', 'casting', 'madhuchishta', 'swamimalai', 'panchaloha']],
  [/மட்பாண்ட|பாண்ட/, ['pottery', 'terracotta', 'earthenware', 'jar']],
  [/கோபுரம்|மீனாட்சி/, ['gopuram', 'meenakshi', 'madurai', 'temple', 'architecture', 'dravida']],
  [/தாராசுரம்|ஐராவதேஸ்வரர்|கற்சிற்ப/, ['airavatesvara', 'darasuram', 'pillar', 'stone', 'carving', 'craftsmanship']],
  [/மாமல்லபுரம்|மகாபலிபுரம்/, ['mahabalipuram', 'pallava', 'wall', 'relief']],
  [/யாழி|சிம்ம/, ['simma', 'yazhi', 'mahabalipuram']],
  [/தஞ்சாவூர்/, ['tanjore', 'thanjavur', 'brihadishvara']],
  [/ரவி\s*வர்மா|இரவி\s*வர்மா/, ['ravi', 'varma', 'damayanti', 'lakshmi']],
  [/ஓவிய/, ['painting', 'paintings', 'art', 'miniature']],
  [/வெண்கல/, ['bronze', 'sculptures', 'metal']],
  [/புலி/, ['tiger', 'bengal', 'wildlife']],
  [/யானை/, ['elephant', 'indian', 'asian', 'wildlife']],
  [/மயில்/, ['peacock', 'peafowl', 'wildlife']],
  [/டைனோசர்|ஜிராஃபடைட்டன்/, ['dinosaur', 'titanosaur', 'giraffatitan', 'fossil']],
  [/புதைபடிவ|படிவ/, ['fossil', 'fossils', 'ammonite', 'trilobite', 'dinosaur']],
  [/கனிம|மாணிக்க|வைர|குவார்ட்ஸ்/, ['mineral', 'minerals', 'quartz', 'ruby', 'amethyst', 'emerald']],
  [/வரவேற்பு|தகவல்/, ['reception', 'orientation', 'directory', 'map']],
  [/கழிவறை/, ['restroom', 'restrooms', 'washroom', 'facilities']],
  [/நுழைவுச்?\s*சீட்டு|கட்டணம்/, ['ticket', 'tickets', 'rates', 'hours', 'admission']],
  [/குடிநீர்|தண்ணீர்/, ['drinking', 'water', 'unavailable']],
  [/மின்தூக்கி|லிஃப்ட்|அணுகல/, ['lift', 'elevator', 'accessibility', 'tactile', 'wheelchair']],
  [/முதலுதவி|பாதுகாப்பு|அவசர/, ['first', 'aid', 'emergency', 'safety', 'exit']],
  [/இருக்கை|ஓய்வு/, ['seating', 'bench', 'lounge', 'benches']],
  [/தேசிய\s*கலை/, ['national', 'art', 'gallery']],
  [/இயற்கை\s*வரலா/, ['natural', 'history', 'gallery']],
  [/தொல்லியல்/, ['archaeology', 'bronze', 'gallery']],
  [/பண்பாட்டு\s*மரபு/, ['cultural', 'heritage', 'gallery']],
  [/முதன்மை/, ['main', 'gallery']],
  [/டிஜிட்டல்/, ['digital', 'experience', 'timeline']],
];

export function detectQueryLanguage(
  query: string,
  preferredLang: AssistantLanguage
): AssistantLanguage {
  if (/[\u0B80-\u0BFF]/.test(query)) return 'ta';
  if (/\b(in tamil|explain in tamil|tamil version)\b/i.test(query)) return 'ta';
  if (/\b(in english|english please)\b/i.test(query)) return 'en';
  if (preferredLang === 'ta' && /[a-zA-Z]/.test(query)) return 'ta';
  return preferredLang;
}

function tokenizeQuery(query: string): string[] {
  const lower = query.toLowerCase();
  const baseTokens = lower
    .replace(/[^\p{L}\p{N}_-]+/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));

  const expanded = new Set<string>(baseTokens);
  for (const t of baseTokens) {
    if (t.endsWith('s') && t.length > 3) expanded.add(t.slice(0, -1));
  }
  for (const [rx, synonyms] of TAMIL_LEXICON) {
    if (rx.test(lower)) {
      for (const s of synonyms) expanded.add(s);
    }
  }
  return Array.from(expanded);
}

function isNavigationIntent(q: string): boolean {
  return (
    /\b(take me|walk to|go to|navigate|route|directions|way to|how do i reach|how to reach|guide me to|where is|where are|where can i find|find the|nearest|closest|locate)\b/i.test(
      q
    ) || /(எங்கே|வழி|அழைத்துச்|செல்ல|அருகில்)/.test(q)
  );
}

function isCurrentExhibitIntent(q: string): boolean {
  return (
    /\b(this artifact|this exhibit|this sculpture|this painting|this object|this piece|what is this|what period does it|what material was used|why is it|take me to this)\b/i.test(
      q
    ) || /(இந்தச்?\s*சிற்பம்|இந்தக்?\s*கலைப்பொருள்|இதைப்\s*பற்றி|எந்தக்?\s*காலம்)/.test(q)
  );
}

function isCurrentGalleryDiscoveryIntent(q: string): boolean {
  return (
    /\b(what can i see in this gallery|what is in this gallery|what is here|highlights here|inside this hall)\b/i.test(
      q
    ) || /(இந்தக்?\s*கூடத்தில்|இங்கு\s*என்ன\s*பார்க்கலாம்)/.test(q)
  );
}

function isGalleryDiscoveryIntent(q: string): boolean {
  return (
    isCurrentGalleryDiscoveryIntent(q) ||
    /\b(which gallery contains|which gallery has|important museum exhibits)\b/i.test(q) ||
    /(எந்தக்?\s*கூடத்தில்)/.test(q)
  );
}

function isComparisonIntent(q: string): boolean {
  return (
    /\b(difference between|compare|versus|\bvs\.?\b)\b/i.test(q) ||
    /(வேறுபாடு|ஒப்பிடு)/.test(q)
  );
}

function isNearestGalleryIntent(q: string): boolean {
  return /\b(nearest gallery|closest gallery|nearby gallery|nearest hall)\b/i.test(q) ||
    /(அருகில்\s*உள்ள\s*காட்சியகம்)/.test(q);
}

function isStudentIntent(q: string): boolean {
  return /\b(for students|student|simple|short explanation|school|kids)\b/i.test(q) ||
    /(மாணவர்களுக்கான|எளிய\s*விளக்கம்|சுருக்கமாக)/.test(q);
}

function isFactIntent(q: string): boolean {
  return /\b(interesting fact|fun fact|did you know)\b/i.test(q) ||
    /(சுவாரசிய|தகவல்\s*கூறு)/.test(q);
}

function checkPolicyOrOutOfScope(q: string): 'pricing-hours' | 'unmodeled-facility' | 'none' {
  if (
    /\b(ticket price|ticket cost|admission fee|opening hours|closing time|visiting hours|holidays|open today|phone number|contact number|emergency number)\b/i.test(
      q
    ) || /(நுழைவுக்?\s*கட்டணம்|பார்வை\s*நேரம்|விடுமுறை|தொலைபேசி)/.test(q)
  ) {
    return 'pricing-hours';
  }
  if (
    /\b(drinking water|water fountain|cloakroom|luggage|locker|lockers|car parking|parking lot|elevator|lift|first aid room|medical room)\b/i.test(
      q
    ) || /(குடிநீர்|பொருள்\s*பாதுகாப்பு|வாகன\s*நிறுத்த|மின்தூக்கி|லிஃப்ட்|முதலுதவி)/.test(q)
  ) {
    return 'unmodeled-facility';
  }
  return 'none';
}

function computeDistance3D(
  a: { x: number; y: number; z: number },
  b: [number, number, number]
): number {
  const dx = a.x - b[0];
  const dy = a.y - b[1];
  const dz = a.z - b[2];
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

function explicitGalleryMention(q: string): string | null {
  const l = q.toLowerCase();
  if (/main gallery|முதன்மை/.test(l)) return 'main-gallery';
  if (/archaeology|தொல்லியல்/.test(l)) return 'archaeology-bronze';
  if (/natural history|இயற்கை\s*வரலா/.test(l)) return 'natural-history';
  if (/national art|தேசிய\s*கலை/.test(l)) return 'national-art-gallery';
  if (/cultural heritage|பண்பாட்டு\s*மரபு/.test(l)) return 'cultural-heritage';
  if (/digital experience|டிஜிட்டல்/.test(l)) return 'digital-experience';
  if (/facilities|reception|restroom|வசதிக்?\s*கூடம்|வரவேற்பு/.test(l)) return 'museum-facilities';
  return null;
}

function scoreDocuments(
  docs: UnifiedRagDocument[],
  query: string,
  tokens: string[],
  ctx: SpatialVisitorContext
): Array<{ doc: UnifiedRagDocument; score: number }> {
  const qLower = query.toLowerCase();
  const explicitGal = explicitGalleryMention(query);
  const currentGal = ctx.currentGalleryId || mapZoneLabelToGalleryId(ctx.currentZoneLabel);

  const scored: Array<{ doc: UnifiedRagDocument; score: number }> = [];

  for (const doc of docs) {
    let score = 0;
    const titleLow = doc.title.toLowerCase();
    const taTitleLow = doc.tamilTitle.toLowerCase();
    const catLow = doc.category.toLowerCase();
    const kwText = doc.keywords.join(' ').toLowerCase();
    const bodyEnLow = `${doc.descriptionEn} ${doc.materialsAndTechniques} ${doc.culturalSignificance} ${doc.importantFactsEn.join(' ')}`.toLowerCase();
    const bodyTaLow = `${doc.descriptionTa} ${doc.importantFactsTa.join(' ')}`.toLowerCase();

    // Direct ID match
    if (qLower.includes(doc.id.toLowerCase())) {
      score += 45;
    }

    // Selected exhibit anchor bonus
    if (ctx.selectedExhibitId && ctx.selectedExhibitId === doc.id && isCurrentExhibitIntent(query)) {
      score += 65;
    }

    // Exact phrase match bonus
    if (qLower.length >= 4 && (titleLow.includes(qLower) || taTitleLow.includes(qLower))) {
      score += 24;
    }

    const distinctiveTokens = tokens.filter((t) => !GENERIC_MUSEUM_TERMS.has(t));
    let matchedDistinctive = 0;

    for (const tok of tokens) {
      let tokHit = false;
      const matchesField = (field: string) =>
        tok.length <= 2 ? new RegExp(`\\b${tok}\\b`, 'i').test(field) : field.includes(tok);
      if (matchesField(titleLow) || matchesField(taTitleLow)) {
        score += 12;
        tokHit = true;
      } else if (matchesField(kwText)) {
        score += 8;
        tokHit = true;
      } else if (matchesField(catLow) || matchesField(doc.galleryName.toLowerCase())) {
        score += 5;
        tokHit = true;
      } else if (matchesField(bodyEnLow) || matchesField(bodyTaLow)) {
        score += 3;
        tokHit = true;
      }
      if (tokHit && !GENERIC_MUSEUM_TERMS.has(tok)) {
        matchedDistinctive++;
      }
    }

    // Reject false positives where distinctive subject terms fail coverage (e.g., "Mona Lisa by Leonardo da Vinci")
    if (
      distinctiveTokens.length >= 2 &&
      matchedDistinctive / distinctiveTokens.length < 0.4 &&
      !isGalleryDiscoveryIntent(query) &&
      !isCurrentExhibitIntent(query)
    ) {
      continue;
    }

    // Penalty/filter if query asks about unmodeled items specifically, prioritize facility docs
    if (checkPolicyOrOutOfScope(query) === 'unmodeled-facility' && doc.docKind === 'facility' && !doc.navigable) {
      score += 14;
    }

    if (score <= 0) continue;

    // Gallery-overview boost for gallery discovery queries
    if (isGalleryDiscoveryIntent(query) && doc.docKind === 'gallery-overview') {
      score += 22;
    }

    // Spatial context boost when in matching gallery and user didn't explicitly ask for a different gallery
    if (!explicitGal && doc.galleryId === currentGal) {
      score += 18;
    } else if (explicitGal && doc.galleryId === explicitGal) {
      score += 12;
    }

    // Prefer primary exhibits over overview doc on specific artifact queries
    if (!isGalleryDiscoveryIntent(query) && doc.docKind !== 'gallery-overview') {
      score += 1.5;
    }

    scored.push({ doc, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored;
}

function buildNavAction(
  doc: UnifiedRagDocument,
  kb: UnifiedKnowledgeBase,
  ctx: SpatialVisitorContext,
  autoTriggered: boolean
): AssistantNavAction | null {
  if (!doc.navigable || !doc.navDestinationId) return null;
  const dest: NavDestination | undefined = kb.navDestById.get(doc.navDestinationId);
  if (!dest) return null;

  const targetCoords = doc.coordinates ?? dest.highlightPos ?? GALLERY_DIRECTORY_META[doc.galleryId]?.center ?? [0, 0, -56.5];
  const dist3D = computeDistance3D(ctx.visitorPose, targetCoords);
  const alreadyNearby = dist3D <= 4.5 && doc.galleryId === ctx.currentGalleryId;

  const pathRes: PathResult = museumNavGraph.findShortestPath(ctx.visitorPose, dest);
  if (!pathRes.reachable) return null;

  const guide: TurnGuidance = evaluateTurnByTurnGuidance(
    ctx.visitorPose,
    { x: ctx.visitorPose.headingX ?? 0, z: ctx.visitorPose.headingZ ?? -1 },
    pathRes.waypoints,
    dest,
    1
  );

  const dirEn = guide.instruction;
  const dirTa =
    guide.maneuver === 'arrived'
      ? `நீங்கள் ${doc.galleryNameTa} இலக்கை அடைந்துவிட்டீர்கள்.`
      : guide.maneuver === 'left'
        ? `இடதுபுறம் திரும்பி ${Math.round(pathRes.totalDistance)} மீட்டர் நடக்கவும் → ${doc.galleryNameTa}.`
        : guide.maneuver === 'right'
          ? `வலதுபுறம் திரும்பி ${Math.round(pathRes.totalDistance)} மீட்டர் நடக்கவும் → ${doc.galleryNameTa}.`
          : `நேராக சுமார் ${Math.round(pathRes.totalDistance)} மீட்டர் நடக்கவும் → ${doc.galleryNameTa}.`;

  return {
    destId: dest.id,
    labelEn: `Navigate to ${dest.name}`,
    labelTa: `3D பாதை காட்டு: ${doc.galleryNameTa}`,
    distanceMeters: Number(pathRes.totalDistance.toFixed(1)),
    estimatedMinutes: Math.max(1, Math.round(pathRes.estimatedSeconds / 60)),
    firstDirectionEn: dirEn,
    firstDirectionTa: dirTa,
    alreadyNearby,
    autoTriggered,
  };
}

function summarizeCitations(docs: UnifiedRagDocument[]): AssistantCitation[] {
  const seen = new Set<string>();
  const out: AssistantCitation[] = [];
  for (const d of docs) {
    if (seen.has(d.id)) continue;
    seen.add(d.id);
    out.push({
      id: d.id,
      title: d.title,
      tamilTitle: d.tamilTitle,
      galleryName: d.galleryName,
      license: d.license,
      sourceUrl: d.sourceUrl,
    });
  }
  return out;
}

const GALLERY_NAV_DESTS = [
  'dest-main-gallery',
  'dest-archaeology-bronze',
  'dest-digital-experience',
  'dest-national-art',
  'dest-natural-history',
  'dest-cultural-heritage',
  'dest-visitor-reception',
];

const QUERY_CACHE = new Map<string, AssistantTurnResult>();

function makeCacheKey(query: string, ctx: SpatialVisitorContext): string {
  const rx = Math.round(ctx.visitorPose.x / 2) * 2;
  const rz = Math.round(ctx.visitorPose.z / 2) * 2;
  return `${query.trim().toLowerCase()}|${ctx.currentGalleryId}|${ctx.selectedExhibitId ?? ''}|${ctx.language}|${rx},${rz}`;
}

/**
 * Spatially aware, bilingual (English / Tamil) RAG Question-Answering + A* Navigation resolver.
 * Never fabricates historical claims, ticket prices, timings, or nonexistent 3D facility locations.
 */
export async function queryUnifiedMuseumGuide(
  rawQuery: string,
  kb: UnifiedKnowledgeBase,
  ctx: SpatialVisitorContext
): Promise<AssistantTurnResult> {
  const t0 = performance.now();
  const query = rawQuery.trim();
  const detectedLanguage = detectQueryLanguage(query, ctx.language);
  const currentGalleryId = ctx.currentGalleryId || mapZoneLabelToGalleryId(ctx.currentZoneLabel);
  const curGalleryMeta = GALLERY_DIRECTORY_META[currentGalleryId] ?? GALLERY_DIRECTORY_META['main-gallery'];

  const spatialSummaryEn = `Location: ${ctx.currentZoneLabel} (${ctx.visitorPose.x.toFixed(1)}, ${ctx.visitorPose.y.toFixed(1)}, ${ctx.visitorPose.z.toFixed(1)})${ctx.selectedExhibitId ? ` • Focused: ${ctx.selectedExhibitId}` : ''}`;
  const spatialSummaryTa = `தற்போதைய இடம்: ${curGalleryMeta.nameTa} (${ctx.visitorPose.x.toFixed(1)}, ${ctx.visitorPose.y.toFixed(1)}, ${ctx.visitorPose.z.toFixed(1)})${ctx.selectedExhibitId ? ` • தேர்வு: ${ctx.selectedExhibitId}` : ''}`;

  const cacheKey = makeCacheKey(query, ctx);
  const cached = QUERY_CACHE.get(cacheKey);
  if (cached) {
    return { ...cached, detectedLanguage, latencyMs: Number((performance.now() - t0).toFixed(2)) };
  }

  const finalize = (partial: Omit<AssistantTurnResult, 'query' | 'detectedLanguage' | 'spatialSummaryEn' | 'spatialSummaryTa' | 'latencyMs'>): AssistantTurnResult => {
    const res: AssistantTurnResult = {
      ...partial,
      query,
      detectedLanguage,
      spatialSummaryEn,
      spatialSummaryTa,
      latencyMs: Number((performance.now() - t0).toFixed(2)),
    };
    if (QUERY_CACHE.size >= 40) {
      const firstKey = QUERY_CACHE.keys().next().value;
      if (firstKey) QUERY_CACHE.delete(firstKey);
    }
    QUERY_CACHE.set(cacheKey, res);
    return res;
  };

  // 1. Nearest gallery spatial calculation
  if (isNearestGalleryIntent(query)) {
    const options: Array<{ dest: NavDestination; dist: number; path: PathResult }> = [];
    for (const did of GALLERY_NAV_DESTS) {
      const dest = kb.navDestById.get(did);
      if (!dest) continue;
      const p = museumNavGraph.findShortestPath(ctx.visitorPose, dest);
      if (p.reachable) {
        options.push({ dest, dist: p.totalDistance, path: p });
      }
    }
    options.sort((a, b) => a.dist - b.dist);
    const nearestOther = options.find((o) => o.dist > 5.0) ?? options[0];
    const galleryOverview =
      kb.documents.find((d) => d.docKind === 'gallery-overview' && d.navDestinationId === nearestOther?.dest.id) ??
      kb.documents.find((d) => d.docKind === 'gallery-overview');

    const topTwoText = options
      .slice(0, 3)
      .map((o) => `${o.dest.name} (${o.dist.toFixed(1)} m)`)
      .join(', ');
    const navAction = galleryOverview ? buildNavAction(galleryOverview, kb, ctx, true) : null;

    return finalize({
      intent: 'nearest-gallery',
      answerEn: `From your current position (${ctx.currentZoneLabel} at [${ctx.visitorPose.x.toFixed(1)}, ${ctx.visitorPose.z.toFixed(1)}]), the nearest navigable gallery is ${nearestOther.dest.name} at ${nearestOther.dist.toFixed(1)} m walking distance. Nearby options: ${topTwoText}.`,
      answerTa: `நீங்கள் தற்போது உள்ள இடத்திலிருந்து (${curGalleryMeta.nameTa}), மிக அருகிலுள்ள காட்சியகம் ${galleryOverview?.galleryNameTa ?? nearestOther.dest.name} ஆகும் (${nearestOther.dist.toFixed(1)} மீட்டர்). கீழே உள்ள பொத்தான் மூலம் A* 3D பாதையைப் பார்க்கலாம்.`,
      retrievedDocs: galleryOverview ? [galleryOverview] : [],
      retrievedIds: galleryOverview ? [galleryOverview.id] : [],
      citations: galleryOverview ? summarizeCitations([galleryOverview]) : [],
      navAction,
      grounded: true,
      mode: 'grounded-rag-local',
    });
  }

  // 2. Side-by-side Comparison intent
  if (isComparisonIntent(query)) {
    const parts = query.split(/\b(?:and|vs\.?|versus)\b|மற்றும்/i).map((s) => s.trim()).filter(Boolean);
    const qA = parts[0] || query;
    const qB = parts[1] || query;
    const hitA = scoreDocuments(kb.documents, qA, tokenizeQuery(qA), ctx)[0]?.doc;
    const hitB = scoreDocuments(kb.documents.filter((d) => d.id !== hitA?.id), qB, tokenizeQuery(qB), ctx)[0]?.doc;

    if (hitA && hitB) {
      return finalize({
        intent: 'comparison',
        answerEn:
          `Comparison between verified museum entries:\n` +
          `1) ${hitA.title} (${hitA.galleryName}, Period: ${hitA.historicalPeriod}): ${hitA.descriptionEn}\n` +
          `2) ${hitB.title} (${hitB.galleryName}, Period: ${hitB.historicalPeriod}): ${hitB.descriptionEn}`,
        answerTa:
          `இரு அருங்காட்சியகக் காட்சிகளின் ஒப்பீடு:\n` +
          `1) ${hitA.tamilTitle} (${hitA.galleryNameTa}): ${hitA.descriptionTa || hitA.descriptionEn}\n` +
          `2) ${hitB.tamilTitle} (${hitB.galleryNameTa}): ${hitB.descriptionTa || hitB.descriptionEn}`,
        retrievedDocs: [hitA, hitB],
        retrievedIds: [hitA.id, hitB.id],
        citations: summarizeCitations([hitA, hitB]),
        navAction: buildNavAction(hitA, kb, ctx, false),
        grounded: true,
        mode: 'grounded-rag-local',
      });
    }
  }

  // 3. Focused exhibit shortcut when user asks "this artifact" while inspecting one
  if (ctx.selectedExhibitId && isCurrentExhibitIntent(query)) {
    const focused = kb.byId.get(ctx.selectedExhibitId);
    if (focused) {
      const navAction = buildNavAction(focused, kb, ctx, isNavigationIntent(query));
      return finalize({
        intent: 'current-exhibit',
        answerEn:
          `${focused.title} (${focused.galleryName}). Period: ${focused.historicalPeriod}. Medium/Technique: ${focused.materialsAndTechniques}. ` +
          `${focused.descriptionEn}` +
          (focused.importantFactsEn.length ? ` Verified highlight: ${focused.importantFactsEn[0]}` : ''),
        answerTa:
          `${focused.tamilTitle} (${focused.galleryNameTa}). காலம்: ${focused.historicalPeriod}. ` +
          `${focused.descriptionTa || focused.descriptionEn}`,
        retrievedDocs: [focused],
        retrievedIds: [focused.id],
        citations: summarizeCitations([focused]),
        navAction,
        grounded: true,
        mode: 'grounded-rag-local',
      });
    }
  }

  // 4. Current Gallery Discovery ("What can I see in this gallery?")
  if (isCurrentGalleryDiscoveryIntent(query) && !explicitGalleryMention(query)) {
    const galOverview = kb.documents.find(
      (d) => d.docKind === 'gallery-overview' && d.galleryId === currentGalleryId
    );
    const sampleItems = kb.documents
      .filter((d) => d.galleryId === currentGalleryId && d.docKind !== 'gallery-overview')
      .slice(0, 4);
    const docs = galOverview ? [galOverview, ...sampleItems] : sampleItems;
    if (docs.length > 0) {
      const namesEn = sampleItems.map((i) => i.title).join('; ');
      const namesTa = sampleItems.map((i) => i.tamilTitle).join('; ');
      return finalize({
        intent: 'gallery-discovery',
        answerEn: `${galOverview?.descriptionEn ?? `You are currently in ${ctx.currentZoneLabel}.`} Featured items in this wing include: ${namesEn}.`,
        answerTa: `${galOverview?.descriptionTa ?? `${curGalleryMeta.nameTa} பகுதியில் உள்ளீர்கள்.`} இங்குள்ள முக்கியக் காட்சிகள்: ${namesTa}.`,
        retrievedDocs: docs.slice(0, 5),
        retrievedIds: docs.slice(0, 5).map((d) => d.id),
        citations: summarizeCitations(docs.slice(0, 5)),
        navAction: null,
        grounded: true,
        mode: 'grounded-rag-local',
      });
    }
  }

  // 5. Ranked RAG Retrieval
  const tokens = tokenizeQuery(query);
  const scored = scoreDocuments(kb.documents, query, tokens, ctx);
  const topScore = scored[0]?.score ?? 0;

  // Out-of-domain / unavailable check (threshold avoids fabricated matches on unrelated topics)
  if (scored.length === 0 || topScore < 5.5) {
    return finalize({
      intent: 'unavailable',
      answerEn:
        `I could not find a verified record matching "${query}" in the museum's knowledge base. ` +
        `This guide only answers from verified museum collections, facilities, timelines, and heritage records without inventing facts. ` +
        `You can ask about Chola bronzes (Nataraja, Somaskanda), ancient coins, Amaravati reliefs, Indian paintings, fossils, wildlife, Dravida temple architecture, or visitor facilities.`,
      answerTa:
        `"${query}" குறித்த சரிபார்க்கப்பட்ட தகவல் அருங்காட்சியக அறிவுத் தொகுப்பில் இல்லை. இந்த AI வழிகாட்டி உறுதிசெய்யப்பட்ட அருங்காட்சியகக் காட்சிகள், வசதிகள் மற்றும் வரலாற்றுத் தரவுகளிலிருந்து மட்டுமே பதிலளிக்கும்.`,
      retrievedDocs: [],
      retrievedIds: [],
      citations: [],
      navAction: null,
      grounded: true,
      mode: 'grounded-rag-local',
    });
  }

  const topDocs = scored.slice(0, 3).map((s) => s.doc);
  const primary = topDocs[0];
  const policyFlag = checkPolicyOrOutOfScope(query);
  const wantsNav = isNavigationIntent(query);
  const navAction = buildNavAction(primary, kb, ctx, wantsNav);

  // Ambiguous sibling notice (e.g., Main Gallery Nataraja vs Archaeology Nataraja, or Buddha sculptures)
  const sibling = scored
    .slice(1, 4)
    .map((s) => s.doc)
    .find(
      (d) =>
        d.galleryId !== primary.galleryId &&
        tokens.some((t) => d.title.toLowerCase().includes(t) && primary.title.toLowerCase().includes(t))
    );

  // Optional external LLM backend proxy (configured via VITE_AI_API_URL; zero API key exposed in client)
  const proxyUrl = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_AI_API_URL;
  if (proxyUrl) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const resp = await fetch(proxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          query,
          language: detectedLanguage,
          spatialContext: ctx,
          retrievedContext: topDocs,
          navigationHint: navAction,
        }),
      });
      clearTimeout(timer);
      if (resp.ok) {
        const json = (await resp.json()) as { answerEn?: string; answerTa?: string };
        if (json.answerEn || json.answerTa) {
          return finalize({
            intent: wantsNav ? 'navigation' : 'artifact-qa',
            answerEn: json.answerEn || json.answerTa || primary.descriptionEn,
            answerTa: json.answerTa || json.answerEn || primary.descriptionTa,
            retrievedDocs: topDocs,
            retrievedIds: topDocs.map((d) => d.id),
            citations: summarizeCitations(topDocs),
            navAction,
            grounded: true,
            mode: 'grounded-llm-proxy',
          });
        }
      }
    } catch {
      // Fall back seamlessly to local grounded RAG generation
    }
  }

  // Construct strictly grounded bilingual answer
  let answerEn = '';
  let answerTa = '';

  if (policyFlag === 'pricing-hours') {
    answerEn =
      `${primary.title} (${primary.galleryName}): ${primary.descriptionEn} ` +
      `Important Policy: Ticket prices, holiday closures, emergency helpline numbers, and opening hours are not hardcoded in this walkthrough—please verify current schedules at https://govtmuseumchennai.org.`;
    answerTa =
      `${primary.tamilTitle} (${primary.galleryNameTa}): ${primary.descriptionTa || primary.descriptionEn} ` +
      `தற்போதைய நுழைவுக் கட்டணங்கள் மற்றும் பார்வை நேரங்களுக்கு https://govtmuseumchennai.org இணையதளத்தைப் பார்க்கவும்.`;
  } else if (policyFlag === 'unmodeled-facility' || (!primary.navigable && primary.docKind === 'facility')) {
    answerEn =
      `${primary.title}: Unavailable in 3D Model (Information-Only). ${primary.descriptionEn} ` +
      `No 3D navigation route exists because this amenity is not physically modeled inside complete_museum.glb.`;
    answerTa =
      `${primary.tamilTitle}: 3D மாதிரியில் இல்லை (தகவல் மட்டும்). ${primary.descriptionTa || primary.descriptionEn}`;
  } else if (isStudentIntent(query)) {
    const factEn = primary.importantFactsEn[0] || primary.culturalSignificance;
    const factTa = primary.importantFactsTa[0] || primary.descriptionTa;
    answerEn = `Student Summary — ${primary.title} (${primary.galleryName}): ${primary.descriptionEn}${factEn ? ` Key takeaway: ${factEn}` : ''}`;
    answerTa = `மாணவர்களுக்கான சுருக்கம் — ${primary.tamilTitle} (${primary.galleryNameTa}): ${factTa || primary.descriptionEn}`;
  } else if (isFactIntent(query)) {
    const factEn = primary.importantFactsEn.slice(0, 2).join(' ');
    const factTa = primary.importantFactsTa.slice(0, 2).join(' ') || primary.descriptionTa;
    answerEn = `Verified Fact (${primary.title}, ${primary.galleryName}): ${factEn || primary.culturalSignificance || primary.descriptionEn}`;
    answerTa = `முக்கியத் தகவல் (${primary.tamilTitle}): ${factTa}`;
  } else {
    answerEn = `${primary.title} (${primary.galleryName} • Period: ${primary.historicalPeriod} • Material: ${primary.materialsAndTechniques}). ${primary.descriptionEn}`;
    if (primary.importantFactsEn.length > 0 && primary.docKind !== 'gallery-overview') {
      answerEn += ` Verified detail: ${primary.importantFactsEn[0]}`;
    }
    answerTa = `${primary.tamilTitle} (${primary.galleryNameTa} • காலம்: ${primary.historicalPeriod}). ${primary.descriptionTa || primary.descriptionEn}`;
  }

  if (sibling) {
    answerEn += ` Note: Another matching work exists in ${sibling.galleryName} (${sibling.title}, ID: ${sibling.id}).`;
    answerTa += ` குறிப்பு: இதே போன்ற மற்றொரு காட்சி ${sibling.galleryNameTa} பகுதியிலும் உள்ளது (${sibling.tamilTitle}).`;
  }

  if (navAction) {
    if (navAction.alreadyNearby) {
      answerEn += ` You are already nearby in ${primary.galleryName}.`;
      answerTa += ` நீங்கள் ஏற்கனவே ${primary.galleryNameTa} அருகிலேயே உள்ளீர்கள்.`;
    } else if (wantsNav) {
      answerEn += ` Navigation ready: ${navAction.firstDirectionEn} (${navAction.distanceMeters} m, ~${navAction.estimatedMinutes} min walk).`;
      answerTa += ` ${navAction.firstDirectionTa}`;
    } else {
      answerEn += ` Located in ${primary.galleryName} (${navAction.distanceMeters} m walk via Indoor Navigation).`;
      answerTa += ` இது ${primary.galleryNameTa} பகுதியில் (${navAction.distanceMeters} மீ தொலைவில்) உள்ளது.`;
    }
  }

  const intent: AssistantTurnResult['intent'] =
    policyFlag === 'unmodeled-facility'
      ? 'unavailable'
      : wantsNav
        ? 'navigation'
        : isStudentIntent(query)
          ? 'student-summary'
          : isFactIntent(query)
            ? 'interesting-fact'
            : primary.docKind === 'gallery-overview'
              ? 'gallery-discovery'
              : 'artifact-qa';

  return finalize({
    intent,
    answerEn,
    answerTa,
    retrievedDocs: topDocs,
    retrievedIds: topDocs.map((d) => d.id),
    citations: summarizeCitations(topDocs),
    navAction,
    grounded: true,
    mode: 'grounded-rag-local',
  });
}
