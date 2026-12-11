import { useEffect, useMemo, useState } from 'react';
import {
  FACILITY_ZONES,
  FacilityCategory,
  FacilityZoneId,
  MUSEUM_FACILITIES,
} from '../data/museumFacilities';

interface MuseumFacilityDirectoryProps {
  open: boolean;
  onClose: () => void;
  onSelectFacilityDetail: (facilityId: string) => void;
  onNavigateToDestination?: (destId: string) => void;
  onOpenAiHub?: () => void;
}

const FACILITY_CATEGORIES: Array<FacilityCategory | 'All'> = [
  'All',
  'Visitor Information',
  'Ticketing',
  'Restrooms',
  'Drinking Water',
  'Seating',
  'Accessibility',
  'Safety',
  'Emergency',
];

export function MuseumFacilityDirectory({
  open,
  onClose,
  onSelectFacilityDetail,
  onNavigateToDestination,
  onOpenAiHub,
}: MuseumFacilityDirectoryProps) {
  const [lang, setLang] = useState<'en' | 'ta'>('en');
  const [activeZone, setActiveZone] = useState<FacilityZoneId | 'all'>('all');
  const [activeCategory, setActiveCategory] = useState<FacilityCategory | 'All'>('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MUSEUM_FACILITIES.filter((item) => {
      if (activeZone !== 'all' && item.zoneId !== activeZone) return false;
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.titleTa.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.englishDescription.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [activeZone, activeCategory, query]);

  if (!open) return null;

  const isTa = lang === 'ta';

  return (
    <div
      className="nh-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fac-dir-title"
    >
      <article className="nh-modal dig-modal fac-dir-modal">
        <header className="nh-modal-header">
          <div>
            <p className="dig-eyebrow">
              {isTa
                ? 'அருங்காட்சியக வசதிகள் • 5 பார்வையாளர் சேவை மண்டலங்கள்'
                : 'MUSEUM FACILITIES PAVILION • 5 VISITOR SERVICE ZONES'}
            </p>
            <h2 id="fac-dir-title" className="nh-modal-title">
              {isTa
                ? 'பார்வையாளர் வசதிகள் மற்றும் வழிகாட்டிப் பட்டியல்'
                : 'Interactive Museum Facility & Visitor Services Directory'}
            </h2>
          </div>

          <div className="dig-header-actions">
            <div className="dig-lang-toggle" role="group" aria-label="Language switch">
              <button
                type="button"
                className={`dig-lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
              >
                English
              </button>
              <button
                type="button"
                className={`dig-lang-btn ${lang === 'ta' ? 'active' : ''}`}
                onClick={() => setLang('ta')}
              >
                தமிழ்
              </button>
            </div>
            {onOpenAiHub && (
              <button
                type="button"
                className="dig-zone-btn"
                onClick={() => {
                  onClose();
                  onOpenAiHub();
                }}
              >
                {isTa ? 'AI வழிகாட்டி' : 'AI Assistant'}
              </button>
            )}
            <button
              type="button"
              className="nh-modal-close"
              onClick={onClose}
              aria-label="Close Facility Directory"
            >
              ✕
            </button>
          </div>
        </header>

        <div className="fac-dir-controls">
          <div className="fac-zone-tabs" role="tablist" aria-label="Visitor service zones">
            <button
              type="button"
              className={`dig-zone-btn ${activeZone === 'all' ? 'active' : ''}`}
              onClick={() => setActiveZone('all')}
            >
              {isTa ? 'அனைத்து 5 மண்டலங்கள்' : 'All 5 Zones'}
            </button>
            {FACILITY_ZONES.map((z) => (
              <button
                key={z.id}
                type="button"
                className={`dig-zone-btn ${activeZone === z.id ? 'active' : ''}`}
                onClick={() => setActiveZone(z.id)}
              >
                {isTa ? `${z.zoneNumber}. ${z.titleTa}` : `${z.zoneNumber}. ${z.title}`}
              </button>
            ))}
          </div>

          <div className="fac-filter-row">
            <input
              type="search"
              className="nav-search-input fac-search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isTa
                  ? 'வசதிகள், கழிவறை, நுழைவுச் சீட்டு, பாதுகாப்பு தேடு...'
                  : 'Search restrooms, ticketing, seating, accessibility, exits...'
              }
              aria-label="Search museum facilities"
            />
            <div className="fac-cat-pills">
              {FACILITY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`nav-cat-chip ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="fac-advisory-box">
            <strong>{isTa ? 'நம்பகத்தன்மை அறிவிப்பு: ' : 'Official Information Notice: '}</strong>
            <span>
              {isTa
                ? 'தற்போதைய நுழைவுக் கட்டணங்கள் மற்றும் பார்வை நேரங்களுக்கு govtmuseumchennai.org இணையதளத்தைப் பார்க்கவும். 3D மாதிரியில் இல்லாத வசதிகள் "தகவல் மட்டும்" எனக் குறிப்பிடப்பட்டுள்ளன.'
                : 'Please check the official museum website (govtmuseumchennai.org) for current ticket prices and visiting hours. Items not modeled in 3D are clearly labeled Information-Only.'}
            </span>
          </div>
        </div>

        <div className="fac-card-grid">
          {filtered.length === 0 ? (
            <div className="fac-empty-state">
              {isTa
                ? 'தேர்ந்தெடுத்த வடிப்பானுக்குப் பொருந்தும் வசதி எதுவும் இல்லை.'
                : 'No museum facility matches the current zone, category, or search term.'}
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className={`fac-card ${item.navigable ? 'is-navigable' : 'is-info-only'}`}
              >
                <div className="fac-card-top">
                  <span className="fac-card-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <div className="fac-card-headings">
                    <span className="fac-card-cat">{item.category}</span>
                    <h3>{isTa ? item.titleTa : item.title}</h3>
                  </div>
                </div>

                <p className="fac-card-loc">
                  {isTa ? item.locationTa : item.location}
                </p>

                <p className="fac-card-desc">
                  {isTa ? item.tamilDescription : item.englishDescription}
                </p>

                <div className="fac-card-badges">
                  <span
                    className={`fac-status-badge ${
                      item.navigable ? 'available' : 'unavailable'
                    }`}
                  >
                    {item.navigable
                      ? isTa
                        ? '✓ 3D வழிசெலுத்தலுக்குத் தயார்'
                        : '✓ Navigable in 3D'
                      : isTa
                        ? 'ℹ தகவல் மட்டும் (3D இல்லை)'
                        : 'ℹ Unavailable in 3D (Info-Only)'}
                  </span>
                </div>

                <div className="fac-card-actions">
                  <button
                    type="button"
                    className="dig-zone-btn"
                    onClick={() => onSelectFacilityDetail(item.id)}
                  >
                    {isTa ? 'முழு விவரம்' : 'Details'}
                  </button>
                  {item.navigable && item.navDestinationId && onNavigateToDestination ? (
                    <button
                      type="button"
                      className="nav-btn primary"
                      onClick={() => {
                        onNavigateToDestination(item.navDestinationId!);
                        onClose();
                      }}
                    >
                      {isTa ? 'வழி காட்டு ↗' : 'Navigate ↗'}
                    </button>
                  ) : (
                    <span className="fac-card-disabled-label">
                      {isTa ? 'பாதை இல்லை' : 'Info Only'}
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        <footer className="nh-modal-footer fac-modal-footer">
          <span className="fac-footer-count">
            {isTa
              ? `காட்சிப்படுத்தப்படும் வசதிகள்: ${filtered.length} / ${MUSEUM_FACILITIES.length}`
              : `Showing ${filtered.length} of ${MUSEUM_FACILITIES.length} documented entries`}
          </span>
          <button type="button" className="nav-btn" onClick={onClose}>
            {isTa ? 'நடைப்பயணத்திற்குத் திரும்பு' : 'Return to Walkthrough'}
          </button>
        </footer>
      </article>
    </div>
  );
}
