import { useEffect, useMemo, useState } from 'react';
import type { DigLanguage } from './MuseumTimeline';

export interface UnifiedArtifactItem {
  id: string;
  title: string;
  tamilTitle: string;
  galleryId: string;
  galleryName: string;
  navDestId: string;
  category: string;
  period: string;
  thumbnailPath: string;
  fullImagePath: string;
  englishDescription: string;
  tamilDescription: string;
  sourceLabel: string;
  license: string;
  sourceUrl: string;
}

interface DigitalArtifactExplorerProps {
  lang: DigLanguage;
  onNavigateToDestination?: (destId: string) => void;
}

const ARCH_CULT_IMAGES: Record<string, string> = {
  arch_nataraja_001: '/assets/museum/archaeology-bronze/labels/arch_nataraja_001.jpg',
  arch_somaskanda_001: '/assets/museum/archaeology-bronze/labels/arch_somaskanda_001.jpg',
  arch_buddha_001: '/assets/museum/archaeology-bronze/labels/arch_buddha_001.jpg',
  arch_pottery_001: '/assets/museum/archaeology-bronze/labels/arch_pottery_001.jpg',
  cult_mahabalipuram_wall_001:
    '/assets/museum/cultural-heritage/labels/cult_mahabalipuram_wall_001.jpg',
  cult_simma_yazhi_001:
    '/assets/museum/cultural-heritage/labels/cult_simma_yazhi_001.jpg',
};

let cachedArtifactsPromise: Promise<UnifiedArtifactItem[]> | null = null;

function mapGalleryNavDest(galleryId: string): string {
  switch (galleryId) {
    case 'main-gallery':
      return 'dest-main-gallery';
    case 'archaeology-bronze':
      return 'dest-archaeology-bronze';
    case 'cultural-heritage':
      return 'dest-cultural-heritage';
    case 'natural-history':
      return 'dest-natural-history';
    case 'national-art-gallery':
      return 'dest-national-art';
    default:
      return 'dest-main-gallery';
  }
}

async function loadUnifiedMuseumCatalog(): Promise<UnifiedArtifactItem[]> {
  if (cachedArtifactsPromise) return cachedArtifactsPromise;

  cachedArtifactsPromise = (async () => {
    const [rootRag, nhData, nagData] = await Promise.all([
      fetch('/assets/museum/rag-index.json').then((r) => r.json()),
      fetch('/assets/museum/natural-history/metadata/artifact-data.json').then((r) =>
        r.json()
      ),
      fetch('/assets/museum/national-art-gallery/metadata/artifact-data.json').then(
        (r) => r.json()
      ),
    ]);

    const unified: UnifiedArtifactItem[] = [];
    const seen = new Set<string>();

    // 1. Existing Root RAG Index (Main Gallery + Archaeology & Bronze + Cultural Heritage)
    const byId = (rootRag?.itemsById || {}) as Record<string, Record<string, unknown>>;
    for (const [key, item] of Object.entries(byId)) {
      if (key.startsWith('infoboard_')) continue;

      if (key.startsWith('arch_') || key.startsWith('cult_')) {
        const gid = String(item.galleryId || 'archaeology-bronze');
        const descObj =
          ((item.explanatoryText as Record<string, unknown>)?.description as Record<
            string,
            string
          >) || {};
        const srcCreator = (item.sourceAndCreator as Record<string, string>) || {};
        const id = String(item.artifactId || key);
        if (seen.has(id)) continue;
        seen.add(id);
        unified.push({
          id,
          title: String(item.name || id),
          tamilTitle: String(item.tamilTitle || descObj.ta || item.name || '').slice(0, 65),
          galleryId: gid,
          galleryName: String(item.gallery || 'Archaeology & Bronze Gallery'),
          navDestId: mapGalleryNavDest(gid),
          category: String(item.category || '3D Sculpture'),
          period: String(item.historicalPeriod || 'Verified Source Record'),
          thumbnailPath: String(
            item.thumbnailPath ||
              ARCH_CULT_IMAGES[id] ||
              '/assets/museum/main-gallery/labels/infoboard_01.jpg'
          ),
          fullImagePath: String(
            item.fullImagePath ||
              ARCH_CULT_IMAGES[id] ||
              '/assets/museum/main-gallery/labels/infoboard_01.jpg'
          ),
          englishDescription: String(descObj.en || ''),
          tamilDescription: String(descObj.ta || ''),
          sourceLabel: String(srcCreator.creator || 'Sketchfab / Institutional Scan'),
          license: String(item.license || 'Verified CC'),
          sourceUrl: String(srcCreator.url || 'https://sketchfab.com/'),
        });
      } else {
        const id = String(item.objectId || key);
        if (seen.has(id)) continue;
        seen.add(id);
        unified.push({
          id,
          title: String(item.title || id),
          tamilTitle: String(item.tamilDescription || item.title || '').slice(0, 65),
          galleryId: 'main-gallery',
          galleryName: 'Main Gallery',
          navDestId: 'dest-main-gallery',
          category: String(item.type || 'Main Exhibit'),
          period: String(item.historicalPeriod || 'Heritage Exhibit'),
          thumbnailPath: String(
            item.texturePath || '/assets/museum/main-gallery/labels/infoboard_01.jpg'
          ),
          fullImagePath: String(
            item.texturePath || '/assets/museum/main-gallery/labels/infoboard_01.jpg'
          ),
          englishDescription: String(
            item.englishDescription || item.visitorExplanation || ''
          ),
          tamilDescription: String(item.tamilDescription || ''),
          sourceLabel: String(item.artist || 'Government Museum Chennai Collection Reference'),
          license: String(item.license || 'Open Access'),
          sourceUrl: String(item.sourceUrl || 'https://govtmuseumchennai.org'),
        });
      }
    }

    // 2. Natural History Gallery (28 exhibits)
    for (const nh of nhData?.exhibits || []) {
      if (seen.has(nh.exhibitId)) continue;
      seen.add(nh.exhibitId);
      unified.push({
        id: nh.exhibitId,
        title: nh.title,
        tamilTitle: nh.tamilTitle,
        galleryId: 'natural-history',
        galleryName: 'Natural History Gallery',
        navDestId: 'dest-natural-history',
        category: nh.category,
        period: nh.zoneName,
        thumbnailPath: nh.thumbnailPath,
        fullImagePath: nh.imagePath,
        englishDescription: nh.englishContent,
        tamilDescription: nh.tamilContent,
        sourceLabel: nh.source?.creator || 'Wikimedia Commons',
        license: nh.source?.license || 'Open Licence',
        sourceUrl: nh.source?.sourceUrl || 'https://commons.wikimedia.org',
      });
    }

    // 3. National Art Gallery (24 artworks)
    for (const nag of nagData?.exhibits || []) {
      if (seen.has(nag.exhibitId)) continue;
      seen.add(nag.exhibitId);
      unified.push({
        id: nag.exhibitId,
        title: nag.title,
        tamilTitle: nag.tamilTitle,
        galleryId: 'national-art-gallery',
        galleryName: 'National Art Gallery',
        navDestId: 'dest-national-art',
        category: nag.zoneName.replace(/^Zone \d+:\s*/, ''),
        period: nag.period,
        thumbnailPath: nag.thumbnailPath,
        fullImagePath: nag.imagePath,
        englishDescription: nag.englishDescription,
        tamilDescription: nag.tamilDescription,
        sourceLabel: nag.source?.attribution || nag.artistOrTradition,
        license: nag.source?.license || 'Open Access',
        sourceUrl: nag.source?.sourceUrl || 'https://clevelandart.org',
      });
    }

    return unified;
  })();

  return cachedArtifactsPromise;
}

export function DigitalArtifactExplorer({
  lang,
  onNavigateToDestination,
}: DigitalArtifactExplorerProps) {
  const [items, setItems] = useState<UnifiedArtifactItem[]>([]);
  const [query, setQuery] = useState('');
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    loadUnifiedMuseumCatalog()
      .then((list) => {
        if (!active) return;
        setItems(list);
        if (list.length > 0) setSelectedId(list[0].id);
      })
      .catch((err) => {
        if (active) setError(err?.message || 'Failed to load museum catalog');
      });
    return () => {
      active = false;
    };
  }, []);

  const galleries = useMemo(
    () => ['All', ...Array.from(new Set(items.map((i) => i.galleryName)))],
    [items]
  );

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(items.map((i) => i.category)))],
    [items]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (galleryFilter !== 'All' && item.galleryName !== galleryFilter) return false;
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.tamilTitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.galleryName.toLowerCase().includes(q) ||
        item.englishDescription.toLowerCase().includes(q)
      );
    });
  }, [items, query, galleryFilter, categoryFilter]);

  const activeItem =
    filtered.find((i) => i.id === selectedId) ?? filtered[0] ?? items[0] ?? null;

  if (error) {
    return <div className="dig-error">Unable to load artifact catalog: {error}</div>;
  }
  if (items.length === 0) {
    return <div className="dig-loading">Indexing museum collections...</div>;
  }

  const isTa = lang === 'ta';

  return (
    <div className="dig-panel">
      {/* Search + Gallery & Category Filters */}
      <div className="dig-explorer-controls">
        <input
          type="search"
          className="dig-search-input"
          placeholder={
            isTa
              ? 'கலைப்பொருள், ஓவியம், சிற்பம் தேடுக...'
              : 'Search artifacts, sculptures, fossils, or paintings...'
          }
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search museum artifacts"
        />
        <select
          className="dig-select"
          value={galleryFilter}
          onChange={(e) => {
            setGalleryFilter(e.target.value);
            setCategoryFilter('All');
          }}
          aria-label="Filter by gallery"
        >
          {galleries.map((g) => (
            <option key={g} value={g}>
              {g === 'All' ? (isTa ? 'அனைத்துக் கூடங்கள்' : 'All Galleries') : g}
            </option>
          ))}
        </select>
        <select
          className="dig-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter by category"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === 'All' ? (isTa ? 'அனைத்து வகைகள்' : 'All Categories') : c}
            </option>
          ))}
        </select>
      </div>

      <div className="dig-explorer-split">
        {/* Scrollable Thumbnail Grid */}
        <div className="dig-thumb-grid" role="listbox" aria-label="Artifact results">
          {filtered.length === 0 ? (
            <div className="dig-loading">No matching exhibits found.</div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={activeItem?.id === item.id}
                className={`dig-thumb-card ${
                  activeItem?.id === item.id ? 'active' : ''
                }`}
                onClick={() => setSelectedId(item.id)}
              >
                <img
                  src={item.thumbnailPath}
                  alt={item.title}
                  loading="lazy"
                  className="dig-thumb-img"
                />
                <span className="dig-thumb-gal">{item.galleryName}</span>
                <span className="dig-thumb-title">{item.title}</span>
              </button>
            ))
          )}
        </div>

        {/* Selected Artifact Inspector */}
        {activeItem && (
          <div className="dig-info-stack">
            <img
              key={activeItem.fullImagePath}
              src={activeItem.fullImagePath}
              alt={activeItem.title}
              loading="lazy"
              className="dig-stage-img"
            />
            <div className="dig-era-header">
              <span className="dig-badge-teal">{activeItem.galleryName}</span>
              <span className="dig-badge-gold">{activeItem.category}</span>
              <h3>{activeItem.title}</h3>
              <p className="dig-tamil-sub" lang="ta">
                {activeItem.tamilTitle}
              </p>
            </div>
            <section className="dig-subbox">
              <h4>{isTa ? 'விளக்கம்' : 'Curatorial Overview'}</h4>
              <p lang={isTa ? 'ta' : 'en'}>
                {(isTa ? activeItem.tamilDescription : activeItem.englishDescription) ||
                  activeItem.englishDescription}
              </p>
            </section>
            {activeItem.tamilDescription && (
              <section className="dig-subbox">
                <h4>{isTa ? 'English Description' : 'தமிழ் விளக்கம்'}</h4>
                <p lang={isTa ? 'en' : 'ta'}>
                  {isTa
                    ? activeItem.englishDescription
                    : activeItem.tamilDescription}
                </p>
              </section>
            )}
            <div className="dig-source-row">
              <span>
                {activeItem.sourceLabel} • <strong>{activeItem.license}</strong>
              </span>
              <a
                href={activeItem.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="credits-link"
              >
                Source ↗
              </a>
            </div>
            {onNavigateToDestination && (
              <button
                type="button"
                className="dig-action-btn"
                onClick={() => onNavigateToDestination(activeItem.navDestId)}
              >
                {isTa
                  ? `இக்கலைப்பொருள் உள்ள கூடம்: ${activeItem.galleryName}`
                  : `Locate in ${activeItem.galleryName} →`}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
