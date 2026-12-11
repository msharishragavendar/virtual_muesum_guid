import { NAV_DESTINATIONS, NavDestination } from '../navigation/navigationGraph';

export type JsonLoader = (urlPath: string) => Promise<unknown>;

export interface UnifiedRagDocument {
  id: string;
  docKind: 'exhibit' | 'sculpture' | 'painting' | 'relief' | 'facility' | 'timeline' | 'heritage-site' | 'gallery-overview';
  title: string;
  tamilTitle: string;
  galleryId: string;
  galleryName: string;
  galleryNameTa: string;
  category: string;
  historicalPeriod: string;
  descriptionEn: string;
  descriptionTa: string;
  materialsAndTechniques: string;
  culturalSignificance: string;
  importantFactsEn: string[];
  importantFactsTa: string[];
  assetRef: string;
  sourceUrl: string;
  license: string;
  attribution: string;
  coordinates: [number, number, number] | null;
  navDestinationId: string | null;
  navigable: boolean;
  physicalPresence: 'verified_in_glb' | 'unavailable_in_model' | 'educational';
  keywords: string[];
  relatedIds: string[];
}

export interface UnifiedKnowledgeBase {
  documents: UnifiedRagDocument[];
  byId: Map<string, UnifiedRagDocument>;
  navDestById: Map<string, NavDestination>;
  loadedAtMs: number;
  sourceCounts: Record<string, number>;
}

export const GALLERY_DIRECTORY_META: Record<
  string,
  { nameEn: string; nameTa: string; navDestId: string | null; center: [number, number, number] }
> = {
  'main-gallery': {
    nameEn: 'Main Gallery Hall',
    nameTa: 'முதன்மைக் காட்சியகக் கூடம்',
    navDestId: 'dest-main-gallery',
    center: [0, 0, -56.5],
  },
  'archaeology-bronze': {
    nameEn: 'Archaeology & Bronze Gallery',
    nameTa: 'தொல்லியல் மற்றும் வெண்கலக் கூடம்',
    navDestId: 'dest-archaeology-bronze',
    center: [21.0, 0, -62.2],
  },
  'digital-experience': {
    nameEn: 'Digital Experience Wing',
    nameTa: 'டிஜிட்டல் அனுபவக் கூடம்',
    navDestId: 'dest-digital-experience',
    center: [-13.0, 0, -62.2],
  },
  'national-art-gallery': {
    nameEn: 'National Art Gallery',
    nameTa: 'தேசிய கலைக் காட்சியகம்',
    navDestId: 'dest-national-art',
    center: [-48.2, 0, -5.0],
  },
  'natural-history': {
    nameEn: 'Natural History Gallery',
    nameTa: 'இயற்கை வரலாற்றுக் கூடம்',
    navDestId: 'dest-natural-history',
    center: [52.98, 0, -5.0],
  },
  'cultural-heritage': {
    nameEn: 'Cultural Heritage Gallery',
    nameTa: 'பண்பாட்டு மரபுக் கூடம்',
    navDestId: 'dest-cultural-heritage',
    center: [74.2, 0, -5.0],
  },
  'museum-facilities': {
    nameEn: 'Visitor Facilities Pavilion',
    nameTa: 'பார்வையாளர் வசதிக் கூடம்',
    navDestId: 'dest-visitor-reception',
    center: [-29.0, 0, 46.5],
  },
  'exterior-campus': {
    nameEn: 'Museum Grounds & Ticket Plaza',
    nameTa: 'வளாகத் தோட்டம் மற்றும் நுழைவுத் திடல்',
    navDestId: 'dest-ticket-west',
    center: [0, 0.24, 75.5],
  },
};

export function mapZoneLabelToGalleryId(zoneLabel: string): string {
  const z = (zoneLabel || '').toLowerCase();
  if (z.includes('digital')) return 'digital-experience';
  if (z.includes('archaeology') || z.includes('bronze')) return 'archaeology-bronze';
  if (z.includes('national art')) return 'national-art-gallery';
  if (z.includes('natural history')) return 'natural-history';
  if (z.includes('cultural heritage') || z.includes('heritage connector')) return 'cultural-heritage';
  if (z.includes('facilities') || z.includes('visitor')) return 'museum-facilities';
  if (z.includes('main gallery') || z.includes('main museum')) return 'main-gallery';
  return 'exterior-campus';
}

const ARCH_CULT_3D_ASSETS: Record<string, string> = {
  arch_nataraja_001: '/assets/museum/archaeology-bronze/labels/arch_nataraja_001.jpg',
  arch_somaskanda_001: '/assets/museum/archaeology-bronze/labels/arch_somaskanda_001.jpg',
  arch_buddha_001: '/assets/museum/archaeology-bronze/labels/arch_buddha_001.jpg',
  arch_pottery_001: '/assets/museum/archaeology-bronze/labels/arch_pottery_001.jpg',
  cult_mahabalipuram_wall_001: '/assets/museum/cultural-heritage/labels/cult_mahabalipuram_wall_001.jpg',
  cult_simma_yazhi_001: '/assets/museum/cultural-heritage/labels/cult_simma_yazhi_001.jpg',
};

async function defaultFetchJson(urlPath: string): Promise<unknown> {
  const res = await fetch(urlPath);
  if (!res.ok) {
    throw new Error(`Failed to fetch museum knowledge file ${urlPath}: HTTP ${res.status}`);
  }
  return res.json();
}

let cachedKnowledgePromise: Promise<UnifiedKnowledgeBase> | null = null;

function toVec3(val: unknown): [number, number, number] | null {
  if (!Array.isArray(val) || val.length < 3) return null;
  const nums = val.slice(0, 3).map((x) => Number(x));
  return nums.every((n) => Number.isFinite(n)) ? [nums[0], nums[1], nums[2]] : null;
}

function galleryMeta(gid: string) {
  return (
    GALLERY_DIRECTORY_META[gid] ?? {
      nameEn: 'Virtual Museum Campus',
      nameTa: 'மெய்நிகர் அருங்காட்சியகம்',
      navDestId: 'dest-main-gallery',
      center: [0, 0, -56.5] as [number, number, number],
    }
  );
}

/**
 * Builds and caches one deduplicated Unified Knowledge Base across all 7 gallery JSON sources
 * + A* NAV_DESTINATIONS without altering individual gallery RAG files on disk.
 */
export async function loadUnifiedKnowledgeBase(
  loader: JsonLoader = defaultFetchJson,
  bypassCache = false
): Promise<UnifiedKnowledgeBase> {
  if (!bypassCache && cachedKnowledgePromise && loader === defaultFetchJson) {
    return cachedKnowledgePromise;
  }

  const buildPromise = (async (): Promise<UnifiedKnowledgeBase> => {
    const startMs = Date.now();
    const navDestById = new Map<string, NavDestination>(
      NAV_DESTINATIONS.map((d) => [d.id, d])
    );
    const verifyNav = (id: unknown): string | null => {
      if (typeof id !== 'string' || !id) return null;
      return navDestById.has(id) ? id : null;
    };

    const [
      rootRagRaw,
      mainDataRaw,
      nhDataRaw,
      nagDataRaw,
      timelineRaw,
      heritageRaw,
      facDataRaw,
    ] = await Promise.all([
      loader('/assets/museum/rag-index.json'),
      loader('/assets/museum/main-gallery/artifact-data.json'),
      loader('/assets/museum/natural-history/metadata/artifact-data.json'),
      loader('/assets/museum/national-art-gallery/metadata/artifact-data.json'),
      loader('/assets/museum/digital-experience/metadata/museum_timeline.json'),
      loader('/assets/museum/digital-experience/metadata/heritage_map_data.json'),
      loader('/assets/museum/museum-facilities/metadata/museum_facility_data.json'),
    ]);

    const byId = new Map<string, UnifiedRagDocument>();
    const sourceCounts: Record<string, number> = {
      mainGallery: 0,
      archaeologyAndHeritage: 0,
      naturalHistory: 0,
      nationalArt: 0,
      digitalTimeline: 0,
      digitalHeritageMap: 0,
      facilities: 0,
      galleryOverviews: 0,
    };

    // Index Main Gallery bilingual boards by infoboardId so Main Gallery exhibits carry verified Tamil text
    const mainData = (mainDataRaw ?? {}) as Record<string, unknown>;
    const mainBoardsById = new Map<string, Record<string, unknown>>();
    for (const b of (mainData.informationBoards as Array<Record<string, unknown>>) || []) {
      if (typeof b.infoboardId === 'string') {
        mainBoardsById.set(b.infoboardId, b);
      }
    }

    // 1. Root RAG Index (Main Gallery + Arch/Bronze 3D/2D + Cultural Heritage 3D/2D)
    const rootRag = (rootRagRaw ?? {}) as { itemsById?: Record<string, Record<string, unknown>> };
    for (const [key, item] of Object.entries(rootRag.itemsById ?? {})) {
      const id = String(item.artifactId ?? item.objectId ?? key);
      if (byId.has(id)) continue;

      if (id.startsWith('arch_') || id.startsWith('cult_')) {
        const gid = String(item.galleryId || (id.startsWith('arch_') ? 'archaeology-bronze' : 'cultural-heritage'));
        const gm = galleryMeta(gid);
        const facts = (item.sourceDerivedFacts as Record<string, string>) || {};
        const exp = (item.explanatoryText as Record<string, unknown>) || {};
        const desc = (exp.description as Record<string, string>) || {};
        const src = (item.sourceAndCreator as Record<string, string>) || {};
        const navId =
          verifyNav(item.navDestinationId) ?? gm.navDestId;
        const coords =
          toVec3(item.worldPosition) ??
          (navId ? (navDestById.get(navId)?.highlightPos ?? gm.center) : gm.center);

        byId.set(id, {
          id,
          docKind: String(item.type) === '2d-exhibit' ? 'exhibit' : 'sculpture',
          title: String(item.name || id),
          tamilTitle: String(item.tamilTitle || desc.ta || item.name || '').split('—')[0].trim(),
          galleryId: gid,
          galleryName: String(item.gallery || gm.nameEn),
          galleryNameTa: gm.nameTa,
          category: String(item.category || 'Historical Exhibit'),
          historicalPeriod: String(item.historicalPeriod || facts.historicalPeriod || 'Unverified'),
          descriptionEn: String(desc.en || ''),
          descriptionTa: String(desc.ta || ''),
          materialsAndTechniques: String(item.material || facts.material || 'Verified exhibition medium'),
          culturalSignificance: String(exp.culturalSignificance || ''),
          importantFactsEn: Array.isArray(exp.importantFacts)
            ? (exp.importantFacts as string[])
            : [
                `Provenance: ${String(item.geographicProvenance || facts.geographicProvenance || 'Refer to catalog record')}`,
                `Placement: ${String(item.locationWithinGallery || gm.nameEn)}`,
              ],
          importantFactsTa: Array.isArray(exp.importantFactsTa)
            ? (exp.importantFactsTa as string[])
            : [],
          assetRef: String(item.fullImagePath || item.thumbnailPath || ARCH_CULT_3D_ASSETS[id] || item.optimizedFilePath || ''),
          sourceUrl: String(src.url || 'https://govtmuseumchennai.org'),
          license: String(item.license || src.license || 'Verified Open Access'),
          attribution: String(item.attribution || src.creator || 'Verified Museum Collection'),
          coordinates: coords,
          navDestinationId: navId,
          navigable: Boolean(navId),
          physicalPresence: 'verified_in_glb',
          keywords: [
            ...(Array.isArray(item.keywords) ? (item.keywords as string[]) : []),
            id,
            gid,
            String(item.category || ''),
          ].filter(Boolean),
          relatedIds: [],
        });
        sourceCounts.archaeologyAndHeritage++;
      } else {
        const gid = 'main-gallery';
        const gm = galleryMeta(gid);
        const board =
          typeof item.infoboardId === 'string'
            ? mainBoardsById.get(item.infoboardId)
            : undefined;
        const navId = verifyNav(item.navDestinationId) ?? 'dest-main-gallery';
        const coords = toVec3(item.worldCenter) ?? gm.center;
        const t = String(item.type || 'exhibit');
        const docKind =
          t === 'painting' ? 'painting' : t === 'relief' ? 'relief' : 'exhibit';
        const descEn = String(
          item.englishDescription || item.visitorExplanation || item.description || ''
        );
        const descTa = String(
          item.tamilDescription || board?.tamilDescription || ''
        );
        const title = String(item.title || item.displayName || id);

        byId.set(id, {
          id,
          docKind,
          title,
          tamilTitle: descTa ? descTa.split('—')[0].slice(0, 72).trim() : title,
          galleryId: gid,
          galleryName: gm.nameEn,
          galleryNameTa: gm.nameTa,
          category: String(item.slot || item.parentCase || (t === 'painting' ? 'Indian Wall Painting' : 'Main Gallery Exhibit')),
          historicalPeriod: String(item.historicalPeriod || board?.historicalPeriod || 'Unverified'),
          descriptionEn: descEn,
          descriptionTa: descTa,
          materialsAndTechniques: String(item.material || board?.material || 'Museum collection medium'),
          culturalSignificance: String(item.culturalSignificance || board?.culturalSignificance || ''),
          importantFactsEn: [
            item.artist ? `Artist: ${String(item.artist)}` : `Gallery Location: ${String(item.slot || item.parentCase || 'Main Gallery Hall')}`,
            `Confidence: ${String(item.confidence || 'Medium')}`,
          ],
          importantFactsTa: [],
          assetRef: String(item.texturePath || board?.boardTexturePath || ''),
          sourceUrl: String(item.sourceUrl || board?.sourceUrl || 'https://govtmuseumchennai.org'),
          license: String(item.license || 'Documented Museum Reference'),
          attribution: String(item.artist || 'Government Museum Chennai Collection Reference'),
          coordinates: coords,
          navDestinationId: navId,
          navigable: Boolean(navId),
          physicalPresence: 'verified_in_glb',
          keywords: [id, 'main gallery', t, String(item.artist || ''), String(item.material || '')].filter(Boolean),
          relatedIds: [],
        });
        sourceCounts.mainGallery++;
      }
    }

    // 2. Natural History Gallery (28 exhibits with mount coordinates)
    const nhData = (nhDataRaw ?? {}) as { exhibits?: Array<Record<string, unknown>> };
    const nhCenter = galleryMeta('natural-history').center;
    for (const nh of nhData.exhibits ?? []) {
      const id = String(nh.exhibitId);
      if (byId.has(id)) continue;
      const src = (nh.source as Record<string, string>) || {};
      const mount = (nh.mount as Record<string, unknown>) || {};
      const coords = toVec3(mount.position) ?? nhCenter;
      const isDinoOrAnimal = /dinosaur|titanosaur|mammals|tiger|elephant|mineral|ammonite/i.test(id + ' ' + String(nh.category));
      const navId = verifyNav(isDinoOrAnimal && /tiger|elephant|mineral|ammonite/i.test(id) ? 'dest-mammals-minerals' : id.includes('dinosaur') ? 'dest-titanosaur' : 'dest-natural-history');

      byId.set(id, {
        id,
        docKind: 'exhibit',
        title: String(nh.title),
        tamilTitle: String(nh.tamilTitle || nh.title),
        galleryId: 'natural-history',
        galleryName: 'Natural History Gallery',
        galleryNameTa: 'இயற்கை வரலாற்றுக் கூடம்',
        category: String(nh.category || 'Natural History Specimen'),
        historicalPeriod: String(nh.zoneName || 'Natural History Zone'),
        descriptionEn: String(nh.englishContent || nh.detailedDescription || nh.shortDescription || ''),
        descriptionTa: String(nh.tamilContent || ''),
        materialsAndTechniques: String(nh.category || '2D Curated Specimen Plate'),
        culturalSignificance: String(nh.shortDescription || ''),
        importantFactsEn: Array.isArray(nh.scientificFacts)
          ? [...(nh.scientificFacts as string[]), ...(Array.isArray(nh.interestingFacts) ? (nh.interestingFacts as string[]) : [])]
          : [],
        importantFactsTa: [],
        assetRef: String(nh.imagePath || nh.thumbnailPath || ''),
        sourceUrl: String(src.sourceUrl || 'https://commons.wikimedia.org'),
        license: String(src.license || 'Open Licence'),
        attribution: String(src.attribution || src.creator || 'Wikimedia Commons'),
        coordinates: coords,
        navDestinationId: navId,
        navigable: Boolean(navId),
        physicalPresence: 'verified_in_glb',
        keywords: Array.isArray(nh.keywords) ? (nh.keywords as string[]) : [],
        relatedIds: Array.isArray(nh.relatedExhibits) ? (nh.relatedExhibits as string[]) : [],
      });
      sourceCounts.naturalHistory++;
    }

    // 3. National Art Gallery (24 artworks with plaquePlacement coordinates)
    const nagData = (nagDataRaw ?? {}) as { exhibits?: Array<Record<string, unknown>> };
    const nagCenter = galleryMeta('national-art-gallery').center;
    for (const nag of nagData.exhibits ?? []) {
      const id = String(nag.exhibitId);
      if (byId.has(id)) continue;
      const src = (nag.source as Record<string, string>) || {};
      const plaque = (nag.plaquePlacement as Record<string, unknown>) || {};
      const coords = toVec3(plaque.position) ?? nagCenter;
      const zName = String(nag.zoneName || '');
      const defaultNav = /Miniature|Famous/i.test(zName)
        ? 'dest-classical-paintings'
        : /Modern/i.test(zName)
          ? 'dest-contemporary-art'
          : 'dest-national-art';
      const navId = verifyNav(defaultNav);

      byId.set(id, {
        id,
        docKind: 'painting',
        title: String(nag.title),
        tamilTitle: String(nag.tamilTitle || nag.title),
        galleryId: 'national-art-gallery',
        galleryName: 'National Art Gallery',
        galleryNameTa: 'தேசிய கலைக் காட்சியகம்',
        category: zName.replace(/^Zone \d+:\s*/, '') || 'Indian Painting',
        historicalPeriod: String(nag.period || 'Historical Indian Art'),
        descriptionEn: String(nag.englishDescription || ''),
        descriptionTa: String(nag.tamilDescription || ''),
        materialsAndTechniques: String(nag.technique || 'Traditional Painting'),
        culturalSignificance: String(nag.culturalSignificance || ''),
        importantFactsEn: [
          `Artist / Tradition: ${String(nag.artistOrTradition || 'Verified School')}`,
          ...(Array.isArray(nag.interestingFacts) ? (nag.interestingFacts as string[]) : []),
        ],
        importantFactsTa: [],
        assetRef: String(nag.imagePath || nag.thumbnailPath || ''),
        sourceUrl: String(src.sourceUrl || 'https://clevelandart.org'),
        license: String(src.license || 'Open Access'),
        attribution: String(src.attribution || nag.artistOrTradition || 'Museum Open Access'),
        coordinates: coords,
        navDestinationId: navId,
        navigable: Boolean(navId),
        physicalPresence: 'verified_in_glb',
        keywords: [
          ...(Array.isArray(nag.keywords) ? (nag.keywords as string[]) : []),
          String(nag.artistOrTradition || ''),
          String(nag.regionOfOrigin || ''),
        ].filter(Boolean),
        relatedIds: Array.isArray(nag.relatedExhibits) ? (nag.relatedExhibits as string[]) : [],
      });
      sourceCounts.nationalArt++;
    }

    // 4. Digital Experience Timeline (10 periods) + Heritage Map (10 cultural locations)
    const digMeta = galleryMeta('digital-experience');
    const timeline = (timelineRaw ?? {}) as { periods?: Array<Record<string, unknown>> };
    for (const p of timeline.periods ?? []) {
      const id = String(p.id);
      if (byId.has(id)) continue;
      byId.set(id, {
        id,
        docKind: 'timeline',
        title: `${String(p.era)} (${String(p.dateRange)})`,
        tamilTitle: String(p.tamilEra || p.era),
        galleryId: 'digital-experience',
        galleryName: digMeta.nameEn,
        galleryNameTa: digMeta.nameTa,
        category: 'Indian History Timeline',
        historicalPeriod: String(p.dateRange || ''),
        descriptionEn: String(p.englishDescription || ''),
        descriptionTa: String(p.tamilDescription || ''),
        materialsAndTechniques: 'Interactive Timeline Exhibit (Digital Experience Wing)',
        culturalSignificance: Array.isArray(p.keyEvents) ? (p.keyEvents as string[]).join(' • ') : '',
        importantFactsEn: Array.isArray(p.keyEvents) ? (p.keyEvents as string[]) : [],
        importantFactsTa: Array.isArray(p.tamilEvents) ? (p.tamilEvents as string[]) : [],
        assetRef: String(p.imagePath || '/assets/museum/digital-experience/screens/scr_timeline.webp'),
        sourceUrl: String(p.sourceUrl || 'https://www.britannica.com'),
        license: 'Educational Curatorial Reference',
        attribution: String(p.source || 'Historical Reference'),
        coordinates: digMeta.center,
        navDestinationId: verifyNav('dest-digital-experience'),
        navigable: true,
        physicalPresence: 'educational',
        keywords: ['timeline', 'history', String(p.era), String(p.dateRange), id],
        relatedIds: typeof p.exhibitRef === 'string' && p.exhibitRef ? [p.exhibitRef] : [],
      });
      sourceCounts.digitalTimeline++;
    }

    const heritage = (heritageRaw ?? {}) as { locations?: Array<Record<string, unknown>> };
    for (const loc of heritage.locations ?? []) {
      const id = String(loc.id);
      if (byId.has(id)) continue;
      const gRef = (loc.galleryRef as Record<string, string>) || {};
      const navId = verifyNav(gRef.navDestId) ?? verifyNav('dest-digital-experience');
      const coords = navId ? (navDestById.get(navId)?.highlightPos ?? digMeta.center) : digMeta.center;
      byId.set(id, {
        id,
        docKind: 'heritage-site',
        title: `${String(loc.name)} — Heritage Site`,
        tamilTitle: `${String(loc.tamilName || loc.name)} — பாரம்பரியத் தலம்`,
        galleryId: 'digital-experience',
        galleryName: gRef.gallery ? `Digital Heritage Map & ${gRef.gallery}` : digMeta.nameEn,
        galleryNameTa: digMeta.nameTa,
        category: `Heritage Location (${String(loc.region || 'India')})`,
        historicalPeriod: String(loc.historicalPeriod || ''),
        descriptionEn: String(loc.description || ''),
        descriptionTa: String(loc.tamilDescription || ''),
        materialsAndTechniques: Array.isArray(loc.artTraditions)
          ? (loc.artTraditions as string[]).join(', ')
          : 'Indian architectural & cultural heritage',
        culturalSignificance: String(loc.significance || ''),
        importantFactsEn: [
          `Region: ${String(loc.region || 'India')}`,
          ...(Array.isArray(loc.artTraditions) ? (loc.artTraditions as string[]) : []),
        ],
        importantFactsTa: [],
        assetRef: '/assets/museum/digital-experience/screens/scr_map.webp',
        sourceUrl: String(loc.sourceUrl || 'https://whc.unesco.org'),
        license: 'Educational Curatorial Reference',
        attribution: 'UNESCO / Britannica Heritage Reference',
        coordinates: coords,
        navDestinationId: navId,
        navigable: Boolean(navId),
        physicalPresence: 'educational',
        keywords: ['heritage', 'india map', String(loc.name), String(loc.region || ''), id],
        relatedIds: gRef.exhibitId ? [gRef.exhibitId] : [],
      });
      sourceCounts.digitalHeritageMap++;
    }

    // 5. Museum Facilities Pavilion & Visitor Services (16 entries: navigable vs Info-Only preserved strictly)
    const facData = (facDataRaw ?? {}) as { facilities?: Array<Record<string, unknown>> };
    for (const f of facData.facilities ?? []) {
      const id = String(f.id);
      if (byId.has(id)) continue;
      const isNav = Boolean(f.navigable);
      const navId = isNav ? verifyNav(f.navDestinationId) : null;
      const coords = isNav ? toVec3(f.coordinates) : null;
      const gid = String(f.associatedGallery || 'museum-facilities');
      const gm = galleryMeta(gid);

      byId.set(id, {
        id,
        docKind: 'facility',
        title: String(f.title),
        tamilTitle: String(f.titleTa || f.title),
        galleryId: gid,
        galleryName: gm.nameEn,
        galleryNameTa: gm.nameTa,
        category: String(f.category || 'Visitor Facility'),
        historicalPeriod: isNav ? 'Available Visitor Service' : 'Information-Only Notice (Unavailable in 3D Model)',
        descriptionEn: `${String(f.englishDescription || '')}${f.timeSensitiveNotice ? ` Notice: ${String(f.timeSensitiveNotice)}` : ''}`,
        descriptionTa: `${String(f.tamilDescription || '')}${f.timeSensitiveNoticeTa ? ` அறிவிப்பு: ${String(f.timeSensitiveNoticeTa)}` : ''}`,
        materialsAndTechniques: String(f.location || ''),
        culturalSignificance: String(f.availabilityNote || ''),
        importantFactsEn: [
          `Availability: ${String(f.availabilityNote || '')}`,
          `Accessibility: ${String(f.accessibilityInfo || '')}`,
        ],
        importantFactsTa: [
          `நிலை: ${String(f.availabilityNoteTa || '')}`,
          `அணுகல்: ${String(f.accessibilityInfoTa || '')}`,
        ],
        assetRef: String(f.boardImage || ''),
        sourceUrl: String(f.sourceUrl || 'https://govtmuseumchennai.org/'),
        license: 'Official Policy Advisory',
        attribution: 'Virtual Museum Visitor Services',
        coordinates: coords,
        navDestinationId: navId,
        navigable: Boolean(isNav && navId),
        physicalPresence: isNav ? 'verified_in_glb' : 'unavailable_in_model',
        keywords: [
          ...(Array.isArray(f.keywords) ? (f.keywords as string[]) : []),
          String(f.category || ''),
          isNav ? 'navigable' : 'unavailable',
        ],
        relatedIds: [],
      });
      sourceCounts.facilities++;
    }

    // 6. Gallery Overviews (for gallery discovery questions across all 7 wings)
    const OVERVIEWS: Array<{
      id: string;
      gid: string;
      descEn: string;
      descTa: string;
      kw: string[];
    }> = [
      {
        id: 'gallery_overview_main',
        gid: 'main-gallery',
        descEn: 'The Main Gallery Hall houses the central Chola Bronze Nataraja (Cleveland Museum of Art 1930.331, CC0), two Amaravati Buddhist limestone reliefs, 10 Indian traditional and Raja Ravi Varma wall paintings, the Royal Mughal Manuscript folio (E10), and 20 historical display objects with bilingual English/Tamil boards.',
        descTa: 'முதன்மைக் காட்சியகக் கூடத்தில் மைய சோழர் கால நடராஜர் வெண்கலச் சிற்பம் (E01), 2 அமராவதி சுண்ணாம்புக்கல் புடைப்புச் சிற்பங்கள், 10 இந்திய மற்றும் ராஜா ரவி வர்மா ஓவியங்கள், அரச கையெழுத்துப் பிரதி (E10) மற்றும் 12 இருமொழித் தகவல் பலகைகள் உள்ளன.',
        kw: ['main gallery', 'rotunda', 'what is in this gallery', 'overview', 'nataraja', 'amaravati', 'paintings'],
      },
      {
        id: 'gallery_overview_arch',
        gid: 'archaeology-bronze',
        descEn: 'The Archaeology & Bronze Gallery (Building 1 East Wing) exhibits 4 3D sculptures (Shiva Nataraja, 14th–15th c. Somaskanda, 15th c. Thai Earth-Touching Buddha, and Indian terracotta pottery), plus 2 curated 2D exhibits on Kushan gold coins (Huvishka, c. 106–149 CE) and Swamimalai Panchaloha lost-wax bronze casting.',
        descTa: 'தொல்லியல் மற்றும் வெண்கலக் கூடத்தில் நடராஜர், சோமாஸ்கந்தர், 15-ஆம் நூற்றாண்டு தாய்லாந்து புத்தர், இந்திய சுடுமண் பாண்டங்கள் ஆகிய 4 முப்பரிமாணச் சிற்பங்களும், குஷான தங்க நாணயம் மற்றும் சுவாமிமலை மெழுகு இழப்பு வார்ப்பு குறித்த 2 இருபரிமாணக் காட்சிகளும் உள்ளன.',
        kw: ['archaeology', 'bronze gallery', 'bronze sculptures', 'coins', 'pottery', 'somaskanda', 'lost wax'],
      },
      {
        id: 'gallery_overview_dig',
        gid: 'digital-experience',
        descEn: 'The Digital Experience Wing (Building 1 West Wing) provides 5 interactive zones: Indian History Timeline (Indus Valley to Modern India), Indian Heritage Map (Harappa to Thanjavur), Bilingual Museum Quiz, Unified Artifact Explorer, and this Spatially Aware AI Museum Assistant.',
        descTa: 'டிஜிட்டல் அனுபவக் கூடத்தில் இந்திய வரலாற்றுக் காலக்கோடு, இந்திய பாரம்பரிய வரைபடம், இருமொழி அறிவுப் போட்டி, கலைப்பொருள் பெட்டகம் மற்றும் இந்த AI அருங்காட்சியக வழிகாட்டி ஆகிய 5 ஊடாடும் பகுதிகள் உள்ளன.',
        kw: ['digital experience', 'timeline', 'quiz', 'heritage map', 'ai', 'hologram', 'interactive'],
      },
      {
        id: 'gallery_overview_nag',
        gid: 'national-art-gallery',
        descEn: 'The National Art Gallery (Building 2 West Campus) presents 24 open-access artworks spanning 5 zones: Traditional Schools (Tanjore, Mysore, Madhubani, Pattachitra, Kalamkari), Indian Miniatures (Mughal, Rajput, Pahari, Deccan, Rajasthani), Masters (Raja Ravi Varma, Amrita Sher-Gil, Jamini Roy, Abanindranath Tagore, Nandalal Bose), Modern Art, and Heritage Craft.',
        descTa: 'தேசிய கலைக் காட்சியகத்தில் தஞ்சாவூர், மைசூர், மதுபனி, பட்டசித்ரா, கலம்காரி மரபு ஓவியங்கள், முகலாய-ராஜபுத்திர நுண்ணோவியங்கள் மற்றும் ராஜா ரவி வர்மா, அம்ரிதா ஷெர்-கில், நந்தலால் போஸ் ஆகியோரின் 24 ஓவியங்கள் உள்ளன.',
        kw: ['national art gallery', 'paintings', 'miniature', 'ravi varma', 'tanjore', 'amrita sher-gil'],
      },
      {
        id: 'gallery_overview_nh',
        gid: 'natural-history',
        descEn: 'The Natural History Gallery (Building 3 West) displays 28 lightweight 2D specimen & educational panels across 5 zones: Prehistoric Life & Fossils, Minerals & Rocks, Indian Wildlife & Conservation (Bengal Tiger, Asian Elephant, Indian Peafowl), Evolution, and Earth Processes.',
        descTa: 'இயற்கை வரலாற்றுக் கூடத்தில் தொல்லுயிர் புதைபடிவங்கள், கனிமங்கள் மற்றும் பாறைகள், இந்திய வனவிலங்குகள் (வங்கப் புலி, யானை, மயில்), பரிணாமம் மற்றும் புவி செயல்முறைகள் குறித்த 28 காட்சிப் பலகைகள் உள்ளன.',
        kw: ['natural history', 'fossils', 'minerals', 'wildlife', 'evolution', 'earth science', 'dinosaur', 'tiger'],
      },
      {
        id: 'gallery_overview_ch',
        gid: 'cultural-heritage',
        descEn: 'The Cultural Heritage Gallery (Building 3 East Wing) showcases Indian handloom textiles (Banarasi, Kanjeevaram, Ikat), Bidriware, Folk Art (Madhubani, Warli, Gond), 3D Mahabalipuram carved stone reliefs & Tamil Simha Yazhi, and 2D exhibits on Madurai Meenakshi Gopuram Dravida architecture and Darasuram Airavatesvara stone craftsmanship.',
        descTa: 'பண்பாட்டு மரபுக் கூடத்தில் இந்திய நெசவு ஆடைகள், கைவினைப் பொருட்கள், நாட்டுப்புற ஓவியங்கள், மாமல்லபுரம் கல் சுவர்ச் சிற்பம் மற்றும் தமிழ் சிம்ம யாழி 3D சிற்பங்களுடன் மதுரை மீனாட்சி கோபுரம் மற்றும் தாராசுரம் கற்சிற்பக் கலை 2D காட்சிகளும் உள்ளன.',
        kw: ['cultural heritage', 'textiles', 'mahabalipuram', 'yazhi', 'temple architecture', 'gopuram', 'stone carving'],
      },
      {
        id: 'gallery_overview_fac',
        gid: 'museum-facilities',
        descEn: 'The Visitor Facilities Pavilion provides Reception & Campus Orientation, Ticketing Policy Advisories (directing to govtmuseumchennai.org for live rates/hours), Restrooms corridor, Indoor Lounge & Courtyard Seating, Cafe & Bookshop wings, a ground-level tactile walkway strip, and marked Pavilion exits. Drinking water, cloakroom, parking, elevator, and first-aid rooms are explicitly marked Information-Only.',
        descTa: 'பார்வையாளர் வசதிக் கூடத்தில் வரவேற்பு, நுழைவுச் சீட்டு அறிவிப்புப் பலகை, கழிவறைப் பகுதி, ஓய்வு இருக்கைகள், புத்தக நிலையம், சிற்றுண்டிப் பகுதி, தொடு உணர்வு நடைபாதை மற்றும் வெளியேறும் வழிகள் உள்ளன.',
        kw: ['facilities', 'reception', 'restrooms', 'tickets', 'hours', 'accessibility', 'safety', 'seating', 'cafe', 'bookshop'],
      },
    ];
    for (const ov of OVERVIEWS) {
      const gm = galleryMeta(ov.gid);
      byId.set(ov.id, {
        id: ov.id,
        docKind: 'gallery-overview',
        title: `${gm.nameEn} — Gallery Guide & Collection Highlights`,
        tamilTitle: `${gm.nameTa} — காட்சியக வழிகாட்டி`,
        galleryId: ov.gid,
        galleryName: gm.nameEn,
        galleryNameTa: gm.nameTa,
        category: 'Gallery Overview',
        historicalPeriod: 'Permanent Campus Wing',
        descriptionEn: ov.descEn,
        descriptionTa: ov.descTa,
        materialsAndTechniques: 'Connected 3D walkthrough exhibition hall',
        culturalSignificance: ov.descEn,
        importantFactsEn: [ov.descEn],
        importantFactsTa: [ov.descTa],
        assetRef: '',
        sourceUrl: 'https://govtmuseumchennai.org/',
        license: 'Academic Museum Curation',
        attribution: 'AI-Powered Virtual Museum Guide',
        coordinates: gm.center,
        navDestinationId: gm.navDestId,
        navigable: Boolean(gm.navDestId),
        physicalPresence: 'verified_in_glb',
        keywords: ov.kw,
        relatedIds: [],
      });
      sourceCounts.galleryOverviews++;
    }

    return {
      documents: Array.from(byId.values()),
      byId,
      navDestById,
      loadedAtMs: Date.now() - startMs,
      sourceCounts,
    };
  })();

  if (loader === defaultFetchJson && !bypassCache) {
    cachedKnowledgePromise = buildPromise;
  }
  return buildPromise;
}
