import React, { useMemo, useState } from 'react';
import {
  CanonicalExhibit,
  CanonicalGallery,
  CanonicalKnowledgeBase,
  GuideLang,
  SpatialVisitorContext,
} from '../../guide/guideTypes';
import { compareTwoExhibits, dist3D } from '../../guide/guideEngine';

interface Props {
  kb: CanonicalKnowledgeBase;
  lang: GuideLang;
  mode: 'galleries' | 'exhibits';
  spatialContext?: SpatialVisitorContext;
  selectedExhibitId: string | null;
  onSelectExhibit: (id: string | null) => void;
  onOpenGalleryExhibits: (galleryId: string) => void;
  onAskAboutExhibit: (exhibit: CanonicalExhibit) => void;
  onNavigate?: (destId: string) => void;
  initialGalleryFilter?: string;
}

export const GuideExploreSection: React.FC<Props> = ({
  kb,
  lang,
  mode,
  spatialContext,
  selectedExhibitId,
  onSelectExhibit,
  onOpenGalleryExhibits,
  onAskAboutExhibit,
  onNavigate,
  initialGalleryFilter = 'all',
}) => {
  const [galleryFilter, setGalleryFilter] = useState<string>(initialGalleryFilter);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [compareIds, setCompareIds] = useState<[string | null, string | null]>([
    'exhibit_E01_obj0',
    'arch_nataraja_001',
  ]);
  const [showCompareDrawer, setShowCompareDrawer] = useState(false);

  const galleryById = useMemo(
    () => new Map(kb.galleries.map((g) => [g.gallery_id, g])),
    [kb.galleries],
  );

  const categories = useMemo(() => {
    const s = new Set(kb.exhibits.map((e) => e.category));
    return ['all', ...Array.from(s).sort()];
  }, [kb.exhibits]);

  const filteredExhibits = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return kb.exhibits.filter((e) => {
      if (galleryFilter !== 'all' && e.gallery_id !== galleryFilter) return false;
      if (categoryFilter !== 'all' && e.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        e.exhibit_name.toLowerCase().includes(q) ||
        e.exhibit_name_ta.toLowerCase().includes(q) ||
        e.material.toLowerCase().includes(q) ||
        e.historical_period.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q)
      );
    });
  }, [kb.exhibits, galleryFilter, categoryFilter, searchTerm]);

  const focusedExhibit = useMemo(
    () => kb.exhibits.find((e) => e.exhibit_id === selectedExhibitId) || null,
    [kb.exhibits, selectedExhibitId],
  );

  const relatedExhibits = useMemo(() => {
    if (!focusedExhibit) return [];
    return kb.exhibits
      .filter(
        (e) =>
          e.exhibit_id !== focusedExhibit.exhibit_id &&
          (e.gallery_id === focusedExhibit.gallery_id || e.category === focusedExhibit.category),
      )
      .slice(0, 4);
  }, [kb.exhibits, focusedExhibit]);

  const comparison = useMemo(() => {
    if (!compareIds[0] || !compareIds[1]) return null;
    return compareTwoExhibits(kb, compareIds[0], compareIds[1]);
  }, [kb, compareIds]);

  const toggleCompareSlot = (id: string) => {
    setCompareIds(([a, b]) => {
      if (a === id) return [b, null];
      if (b === id) return [a, null];
      if (!a) return [id, b];
      if (!b) return [a, id];
      return [b, id];
    });
    setShowCompareDrawer(true);
  };

  if (mode === 'galleries') {
    const exhibitionGalleries = kb.galleries.filter((g) => g.gallery_category === 'exhibition');
    const campusSections = kb.galleries.filter((g) => g.gallery_category !== 'exhibition');

    const renderGalleryCard = (g: CanonicalGallery) => {
      const sampleImg = kb.exhibits.find(
        (e) => e.gallery_id === g.gallery_id && e.image_reference,
      )?.image_reference;
      const dist = spatialContext
        ? dist3D(spatialContext.visitorPose, g.world_bounds?.center || null)
        : null;
      return (
        <div key={g.gallery_id} className="vmg-gallery-card">
          <div className="vmg-gallery-card-media">
            {sampleImg ? (
              <img src={sampleImg} alt={g.gallery_name} loading="lazy" />
            ) : (
              <div className="vmg-gallery-card-badge">
                {g.gallery_category === 'exhibition' ? '3D Hall' : 'Campus'}
              </div>
            )}
            <span className="vmg-chip-count">
              {g.exhibit_ids.length}{' '}
              {g.gallery_id === 'museum-facilities'
                ? lang === 'ta'
                  ? 'வசதிகள்'
                  : 'Facilities'
                : lang === 'ta'
                ? 'காட்சிகள்'
                : 'Exhibits'}
            </span>
          </div>
          <div className="vmg-gallery-card-body">
            <div className="vmg-card-eyebrow">
              {g.building}
              {dist !== null ? ` • ~${dist}m` : ''}
            </div>
            <h5>{lang === 'ta' ? g.gallery_name_ta : g.gallery_name}</h5>
            <p>{lang === 'ta' ? g.description_ta : g.description}</p>
            <div className="vmg-card-actions">
              {g.exhibit_ids.length > 0 && g.gallery_category === 'exhibition' && (
                <button
                  type="button"
                  className="vmg-btn-secondary"
                  onClick={() => {
                    setGalleryFilter(g.gallery_id);
                    onOpenGalleryExhibits(g.gallery_id);
                  }}
                >
                  {lang === 'ta' ? 'காட்சிகளைக் காண்க' : 'Explore Exhibits'}
                </button>
              )}
              {g.navigation_destination_id && onNavigate && (
                <button
                  type="button"
                  className="vmg-btn-primary"
                  onClick={() => onNavigate(g.navigation_destination_id!)}
                >
                  {lang === 'ta' ? 'வழி காட்டு (A*)' : 'Navigate (A*)'}
                </button>
              )}
            </div>
          </div>
        </div>
      );
    };

    return (
      <div className="vmg-section">
        <div className="vmg-overview-banner">
          <div>
            <span className="vmg-pill-accent">
              {lang === 'ta' ? 'அருங்காட்சியக அறிமுகம்' : 'Verified Museum Overview'}
            </span>
            <h3>{lang === 'ta' ? kb.museum.name_ta : kb.museum.name}</h3>
            <p>{lang === 'ta' ? kb.museum.overview_ta : kb.museum.overview}</p>
          </div>
          <div className="vmg-kpi-strip">
            <div className="vmg-kpi">
              <strong>{exhibitionGalleries.length}</strong>
              <span>{lang === 'ta' ? 'காட்சியகங்கள்' : 'Exhibition Galleries'}</span>
            </div>
            <div className="vmg-kpi">
              <strong>{kb.exhibits.length}</strong>
              <span>{lang === 'ta' ? 'கலைப்பொருட்கள்' : 'Verified Exhibits'}</span>
            </div>
            <div className="vmg-kpi">
              <strong>{kb.facilities.filter((f) => f.navigable).length}</strong>
              <span>{lang === 'ta' ? '3D வசதிகள்' : 'Navigable Facilities'}</span>
            </div>
          </div>
        </div>

        <h4 className="vmg-subheading">
          {lang === 'ta'
            ? `கண்காட்சிக் கூடங்கள் (${exhibitionGalleries.length})`
            : `Exhibition Galleries (${exhibitionGalleries.length})`}
        </h4>
        <div className="vmg-gallery-grid">{exhibitionGalleries.map(renderGalleryCard)}</div>

        <h4 className="vmg-subheading" style={{ marginTop: 18 }}>
          {lang === 'ta' ? 'வளாகப் பிரிவுகள் & வசதிகள் (2)' : 'Visitor Services & Campus Exterior (2)'}
        </h4>
        <div className="vmg-gallery-grid vmg-gallery-grid-2">
          {campusSections.map(renderGalleryCard)}
        </div>
      </div>
    );
  }

  // MODE === 'exhibits'
  return (
    <div className="vmg-section">
      {/* Search, Filters & Compare Bar */}
      <div className="vmg-filter-bar">
        <input
          type="text"
          className="vmg-search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={
            lang === 'ta'
              ? 'பெயர், பொருள் அல்லது காலத்தால் தேடுங்கள்...'
              : 'Search exhibits by name, material, dynasty, or topic...'
          }
        />
        <select
          className="vmg-select"
          value={galleryFilter}
          onChange={(e) => setGalleryFilter(e.target.value)}
          aria-label="Filter by gallery"
        >
          <option value="all">{lang === 'ta' ? 'அனைத்துக் கூடங்கள்' : 'All Galleries (95)'}</option>
          {kb.galleries
            .filter((g) => g.gallery_category === 'exhibition')
            .map((g) => (
              <option key={g.gallery_id} value={g.gallery_id}>
                {lang === 'ta' ? g.gallery_name_ta : g.gallery_name} ({g.exhibit_ids.length})
              </option>
            ))}
        </select>
        <select
          className="vmg-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter by category"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === 'all' ? (lang === 'ta' ? 'அனைத்து வகைகள்' : 'All Categories') : c}
            </option>
          ))}
        </select>
        <button
          type="button"
          className={`vmg-btn-secondary ${showCompareDrawer ? 'active' : ''}`}
          onClick={() => setShowCompareDrawer((v) => !v)}
        >
          {lang === 'ta'
            ? `ஒப்பீடு (${[compareIds[0], compareIds[1]].filter(Boolean).length}/2)`
            : `Compare (${[compareIds[0], compareIds[1]].filter(Boolean).length}/2)`}
        </button>
      </div>

      {/* Side-by-Side Comparison View */}
      {showCompareDrawer && comparison && (comparison.a || comparison.b) && (
        <div className="vmg-compare-panel">
          <div className="vmg-panel-header">
            <h4>
              {lang === 'ta'
                ? 'இரண்டு கலைப்பொருட்கள் ஒப்பீடு'
                : 'Side-by-Side Artifact Comparison'}
            </h4>
            <div className="vmg-preset-pills">
              <button
                type="button"
                className="vmg-mini-pill"
                onClick={() => setCompareIds(['exhibit_E01_obj0', 'arch_nataraja_001'])}
              >
                {lang === 'ta' ? 'இரு நடராஜர் சிற்பங்கள்' : 'Compare Both Natarajas'}
              </button>
              <button
                type="button"
                className="vmg-mini-pill"
                onClick={() => setCompareIds(['cult_temple_arch_2d_001', 'cult_craftsmanship_2d_001'])}
              >
                {lang === 'ta' ? 'மீனாட்சி vs தாராசுரம்' : 'Meenakshi vs Darasuram'}
              </button>
              <button
                type="button"
                className="vmg-mini-pill"
                onClick={() => setShowCompareDrawer(false)}
              >
                ✕
              </button>
            </div>
          </div>
          <div className="vmg-compare-grid">
            {[
              { ex: comparison.a, gal: comparison.galleryA },
              { ex: comparison.b, gal: comparison.galleryB },
            ].map(({ ex, gal }, idx) =>
              ex ? (
                <div key={ex.exhibit_id} className="vmg-compare-col">
                  <div className="vmg-card-eyebrow">
                    {lang === 'ta' ? gal?.gallery_name_ta : gal?.gallery_name}
                  </div>
                  <h5>{lang === 'ta' ? ex.exhibit_name_ta : ex.exhibit_name}</h5>
                  <dl className="vmg-spec-list">
                    <div>
                      <dt>{lang === 'ta' ? 'காலம்' : 'Period'}</dt>
                      <dd>{ex.historical_period}</dd>
                    </div>
                    <div>
                      <dt>{lang === 'ta' ? 'பொருள்' : 'Material'}</dt>
                      <dd>{ex.material}</dd>
                    </div>
                    <div>
                      <dt>{lang === 'ta' ? 'நுட்பம்' : 'Technique'}</dt>
                      <dd>{ex.technique}</dd>
                    </div>
                    <div>
                      <dt>{lang === 'ta' ? 'உரிமம்' : 'Licence'}</dt>
                      <dd>{ex.licence}</dd>
                    </div>
                  </dl>
                  <p className="vmg-muted-small">
                    {lang === 'ta' ? ex.description_ta : ex.description}
                  </p>
                </div>
              ) : (
                <div key={idx} className="vmg-compare-col vmg-compare-empty">
                  {lang === 'ta'
                    ? 'கீழே உள்ள பட்டியலில் இருந்து இரண்டாவது பொருளைத் தேர்ந்தெடுக்கவும்.'
                    : 'Select another exhibit from the catalog below to compare.'}
                </div>
              ),
            )}
          </div>
        </div>
      )}

      {/* Split View: Focused Exhibit Inspector + Filtered Catalog */}
      <div className="vmg-exhibit-workspace">
        <div className="vmg-exhibit-grid">
          {filteredExhibits.slice(0, 36).map((ex) => {
            const g = galleryById.get(ex.gallery_id);
            const isSelected = selectedExhibitId === ex.exhibit_id;
            const inCompare = compareIds.includes(ex.exhibit_id);
            return (
              <div
                key={ex.exhibit_id}
                className={`vmg-exhibit-card ${isSelected ? 'selected' : ''}`}
                onClick={() => onSelectExhibit(ex.exhibit_id)}
              >
                <div className="vmg-exhibit-thumb">
                  {ex.image_reference ? (
                    <img src={ex.image_reference} alt={ex.exhibit_name} loading="lazy" />
                  ) : (
                    <div className="vmg-3d-badge">
                      {ex.model_reference ? '3D GLB' : ex.category}
                    </div>
                  )}
                </div>
                <div className="vmg-exhibit-info">
                  <div className="vmg-card-eyebrow">
                    {lang === 'ta' ? g?.gallery_name_ta : g?.gallery_name}
                  </div>
                  <h6>{lang === 'ta' ? ex.exhibit_name_ta : ex.exhibit_name}</h6>
                  <div className="vmg-chip-row">
                    <span className="vmg-tag">{ex.historical_period}</span>
                    {ex.model_reference && <span className="vmg-tag vmg-tag-3d">3D</span>}
                  </div>
                  <div className="vmg-mini-actions" onClick={(ev) => ev.stopPropagation()}>
                    <button
                      type="button"
                      className={`vmg-mini-btn ${inCompare ? 'active' : ''}`}
                      onClick={() => toggleCompareSlot(ex.exhibit_id)}
                    >
                      {lang === 'ta' ? 'ஒப்பிடு' : 'Compare'}
                    </button>
                    <button
                      type="button"
                      className="vmg-mini-btn"
                      onClick={() => onAskAboutExhibit(ex)}
                    >
                      {lang === 'ta' ? 'வழிகாட்டி' : 'Guide'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          {filteredExhibits.length === 0 && (
            <div className="vmg-empty-box">
              {lang === 'ta'
                ? 'பொருந்தும் காட்சிகள் இல்லை. வடிகட்டியை மாற்றவும்.'
                : 'No exhibits match the current filter criteria.'}
            </div>
          )}
        </div>

        {/* Rich Detail Focus Panel */}
        <aside className="vmg-focus-inspector">
          {focusedExhibit ? (
            <>
              <span className="vmg-pill-accent">{focusedExhibit.category}</span>
              <h4>
                {lang === 'ta' ? focusedExhibit.exhibit_name_ta : focusedExhibit.exhibit_name}
              </h4>
              <p className="vmg-muted-small">
                {lang === 'ta'
                  ? galleryById.get(focusedExhibit.gallery_id)?.gallery_name_ta
                  : galleryById.get(focusedExhibit.gallery_id)?.gallery_name}
              </p>
              {focusedExhibit.image_reference && (
                <img
                  src={focusedExhibit.image_reference}
                  alt={focusedExhibit.exhibit_name}
                  className="vmg-focus-image"
                />
              )}
              <dl className="vmg-spec-list">
                <div>
                  <dt>{lang === 'ta' ? 'காலம்' : 'Period'}</dt>
                  <dd>{focusedExhibit.historical_period}</dd>
                </div>
                <div>
                  <dt>{lang === 'ta' ? 'மூலம்' : 'Origin'}</dt>
                  <dd>{focusedExhibit.origin}</dd>
                </div>
                <div>
                  <dt>{lang === 'ta' ? 'பொருள்' : 'Material'}</dt>
                  <dd>{focusedExhibit.material}</dd>
                </div>
                <div>
                  <dt>{lang === 'ta' ? 'உரிமம்' : 'Licence'}</dt>
                  <dd>{focusedExhibit.licence}</dd>
                </div>
              </dl>
              <p className="vmg-focus-desc">
                {lang === 'ta' ? focusedExhibit.description_ta : focusedExhibit.description}
              </p>
              {focusedExhibit.interesting_facts?.length > 0 && (
                <div className="vmg-facts-box">
                  <strong>{lang === 'ta' ? 'முக்கியத் தகவல்கள்' : 'Verified Highlights'}</strong>
                  <ul>
                    {focusedExhibit.interesting_facts.slice(0, 3).map((fact, idx) => (
                      <li key={idx}>{fact}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="vmg-card-actions" style={{ marginTop: 10 }}>
                <button
                  type="button"
                  className="vmg-btn-secondary"
                  onClick={() => onAskAboutExhibit(focusedExhibit)}
                >
                  {lang === 'ta' ? 'AI வழிகாட்டியிடம் கேள்' : 'Open in Ask Guide'}
                </button>
                {focusedExhibit.navigation_destination_id && onNavigate && (
                  <button
                    type="button"
                    className="vmg-btn-primary"
                    onClick={() => onNavigate(focusedExhibit.navigation_destination_id!)}
                  >
                    {lang === 'ta' ? 'அங்கே செல் (A*)' : 'Navigate Here (A*)'}
                  </button>
                )}
              </div>
              {focusedExhibit.source_references?.length > 0 && (
                <div className="vmg-source-links">
                  <strong>{lang === 'ta' ? 'ஆதாரங்கள்' : 'Sources'}:</strong>
                  {focusedExhibit.source_references.slice(0, 2).map((src, i) => (
                    <a key={i} href={src.url} target="_blank" rel="noreferrer">
                      {src.title || src.creator || src.url}
                    </a>
                  ))}
                </div>
              )}
              {relatedExhibits.length > 0 && (
                <div className="vmg-related-strip">
                  <strong>{lang === 'ta' ? 'தொடர்புடைய காட்சிகள்' : 'Related Exhibits'}</strong>
                  <div className="vmg-preset-pills">
                    {relatedExhibits.map((rel) => (
                      <button
                        key={rel.exhibit_id}
                        type="button"
                        className="vmg-mini-pill"
                        onClick={() => onSelectExhibit(rel.exhibit_id)}
                      >
                        {lang === 'ta' ? rel.exhibit_name_ta : rel.exhibit_name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="vmg-empty-box">
              {lang === 'ta'
                ? 'முழுமையான வரலாறு மற்றும் வழிசெலுத்தல் விவரங்களைக் காண எந்தவொரு காட்சியையும் கிளிக் செய்யவும்.'
                : 'Select any exhibit card on the left to inspect provenance, materials, verified Tamil/English descriptions, and A* navigation.'}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
