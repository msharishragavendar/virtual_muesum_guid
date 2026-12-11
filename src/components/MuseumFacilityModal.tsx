import { useEffect, useState } from 'react';
import {
  FACILITY_ZONES,
  getFacilityById,
  MUSEUM_FACILITIES,
  MuseumFacilityItem,
} from '../data/museumFacilities';

interface MuseumFacilityModalProps {
  facilityId: string | null;
  onSelectFacility: (id: string) => void;
  onOpenDirectory: () => void;
  onOpenAiHub?: () => void;
  onNavigateToDestination?: (destId: string) => void;
  onClose: () => void;
}

export function MuseumFacilityModal({
  facilityId,
  onSelectFacility,
  onOpenDirectory,
  onOpenAiHub,
  onNavigateToDestination,
  onClose,
}: MuseumFacilityModalProps) {
  const [lang, setLang] = useState<'en' | 'ta'>('en');

  useEffect(() => {
    if (!facilityId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [facilityId, onClose]);

  const facility: MuseumFacilityItem | null = getFacilityById(facilityId);
  if (!facility) return null;

  const isTa = lang === 'ta';
  const currentIndex = MUSEUM_FACILITIES.findIndex((f) => f.id === facility.id);
  const prevItem =
    MUSEUM_FACILITIES[(currentIndex - 1 + MUSEUM_FACILITIES.length) % MUSEUM_FACILITIES.length];
  const nextItem = MUSEUM_FACILITIES[(currentIndex + 1) % MUSEUM_FACILITIES.length];
  const zoneInfo = FACILITY_ZONES.find((z) => z.id === facility.zoneId);

  return (
    <div
      className="nh-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fac-modal-title"
    >
      <article className="nh-modal fac-modal">
        <header className="nh-modal-header">
          <div>
            <p className="dig-eyebrow">
              {zoneInfo
                ? isTa
                  ? `மண்டலம் ${zoneInfo.zoneNumber}: ${zoneInfo.titleTa}`
                  : `ZONE ${zoneInfo.zoneNumber}: ${zoneInfo.title.toUpperCase()} • ${facility.category.toUpperCase()}`
                : facility.category.toUpperCase()}
            </p>
            <h2 id="fac-modal-title" className="nh-modal-title">
              <span className="fac-title-icon" aria-hidden="true">
                {facility.icon}
              </span>{' '}
              {isTa ? facility.titleTa : facility.title}
            </h2>
            <p className="fac-subtitle-pair">
              {isTa ? facility.title : facility.titleTa}
            </p>
          </div>

          <div className="dig-header-actions">
            <div className="dig-lang-toggle" role="group" aria-label="Language toggle">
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
            <button
              type="button"
              className="dig-zone-btn"
              onClick={onOpenDirectory}
            >
              {isTa ? 'அனைத்து வசதிகள்' : 'All Facilities'}
            </button>
            <button
              type="button"
              className="nh-modal-close"
              onClick={onClose}
              aria-label="Close facility dialog"
            >
              ✕
            </button>
          </div>
        </header>

        <div className="fac-modal-body">
          <div className="fac-status-row">
            <span
              className={`fac-status-badge ${
                facility.navigable ? 'available' : 'unavailable'
              }`}
            >
              {facility.navigable
                ? isTa
                  ? '✓ 3D வளாகத்தில் உள்ளது • வழிசெலுத்தலாம்'
                  : '✓ Physically Modeled in 3D • Navigable via A*'
                : isTa
                  ? 'ℹ தகவல் மட்டும் • 3D மாதிரியில் இல்லை'
                  : 'ℹ Information-Only • Unavailable in 3D Model'}
            </span>
            <span className="fac-meta-chip">
              {isTa ? facility.locationTa : facility.location}
            </span>
            {facility.coordinates && (
              <span className="fac-meta-chip fac-coord-chip">
                Coords: [{facility.coordinates.map((v) => v.toFixed(1)).join(', ')}]
              </span>
            )}
          </div>

          {facility.boardImage && (
            <div className="fac-board-preview">
              <img
                src={facility.boardImage}
                alt={isTa ? facility.titleTa : facility.title}
              />
            </div>
          )}

          <div className="fac-info-grid">
            <section className="fac-info-card">
              <h3>{isTa ? 'விளக்கம்' : 'Overview & Visitor Services'}</h3>
              <p>{isTa ? facility.tamilDescription : facility.englishDescription}</p>
            </section>

            <section className="fac-info-card">
              <h3>{isTa ? 'கிடைக்கும் நிலை & அணுகல்தன்மை' : 'Availability & Accessibility'}</h3>
              <p>
                <strong>{isTa ? 'நிலை: ' : 'Model Status: '}</strong>
                {isTa ? facility.availabilityNoteTa : facility.availabilityNote}
              </p>
              <p className="fac-access-note">
                <strong>{isTa ? 'அணுகல்: ' : 'Access Notes: '}</strong>
                {isTa ? facility.accessibilityInfoTa : facility.accessibilityInfo}
              </p>
            </section>
          </div>

          {facility.timeSensitiveNotice && (
            <div className="fac-advisory-box" role="note">
              <strong>
                {isTa
                  ? 'அதிகாரப்பூர்வ தகவல் அறிவிப்பு:'
                  : 'Time-Sensitive Official Information Notice:'}
              </strong>{' '}
              <span>
                {isTa && facility.timeSensitiveNoticeTa
                  ? facility.timeSensitiveNoticeTa
                  : facility.timeSensitiveNotice}
              </span>
            </div>
          )}

          {facility.quickGalleryLinks.length > 0 && onNavigateToDestination && (
            <div className="fac-quick-links">
              <span className="fac-quick-label">
                {isTa
                  ? 'காட்சியகங்களுக்கு நேராக வழிசெலுத்தவும்:'
                  : 'Quick Indoor Navigation to Connected Galleries:'}
              </span>
              <div className="fac-quick-btn-row">
                {facility.quickGalleryLinks.map((lnk) => (
                  <button
                    key={lnk.destId}
                    type="button"
                    className="dig-zone-btn"
                    onClick={() => {
                      onNavigateToDestination(lnk.destId);
                      onClose();
                    }}
                  >
                    {lnk.label} ↗
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="fac-ai-footer">
            <div>
              <span className="fac-ai-label">
                {isTa ? 'AI வழிகாட்டி கேள்வி பரிந்துரை: ' : 'Suggested AI Museum Guide Prompt: '}
              </span>
              <em>“{facility.suggestedAiPrompt}”</em>
            </div>
            <div className="fac-footer-links">
              <a
                href={facility.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="fac-source-link"
              >
                {isTa ? 'அதிகாரப்பூர்வ இணையதளம் ↗' : 'Official Museum Reference ↗'}
              </a>
              {onOpenAiHub && (
                <button
                  type="button"
                  className="dig-zone-btn"
                  onClick={() => {
                    onClose();
                    onOpenAiHub();
                  }}
                >
                  {isTa ? 'AI வழிகாட்டியைத் திற' : 'Open AI Assistant Hub'}
                </button>
              )}
            </div>
          </div>
        </div>

        <footer className="nh-modal-footer fac-modal-footer">
          <div className="fac-nav-pair">
            <button
              type="button"
              className="dig-zone-btn"
              onClick={() => onSelectFacility(prevItem.id)}
            >
              ← {isTa ? 'முந்தையது' : 'Previous'}
            </button>
            <button
              type="button"
              className="dig-zone-btn"
              onClick={() => onSelectFacility(nextItem.id)}
            >
              {isTa ? 'அடுத்தது' : 'Next'} →
            </button>
          </div>

          <div className="fac-action-pair">
            {facility.navigable && facility.navDestinationId && onNavigateToDestination ? (
              <button
                type="button"
                className="nav-btn primary"
                onClick={() => {
                  onNavigateToDestination(facility.navDestinationId!);
                  onClose();
                }}
              >
                {isTa ? '3D பாதையைக் காட்டு (Navigate)' : 'Navigate Here in 3D ↗'}
              </button>
            ) : (
              <span className="fac-unnavigable-note">
                {isTa
                  ? '3D வழிசெலுத்தல் இல்லை (தகவல் மட்டும்)'
                  : 'No 3D destination coordinate available'}
              </span>
            )}
            {facility.secondaryNavDestinationId && onNavigateToDestination && (
              <button
                type="button"
                className="dig-zone-btn"
                onClick={() => {
                  onNavigateToDestination(facility.secondaryNavDestinationId!);
                  onClose();
                }}
              >
                {isTa ? 'மாற்று வழி ↗' : 'Alternate Entrance / Counter ↗'}
              </button>
            )}
            <button type="button" className="nav-btn" onClick={onClose}>
              {isTa ? 'நடைப்பயணத்திற்குத் திரும்பு' : 'Return to Walkthrough'}
            </button>
          </div>
        </footer>
      </article>
    </div>
  );
}
