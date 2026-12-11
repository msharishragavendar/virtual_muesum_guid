import { useEffect, useMemo } from 'react';
import {
  NATIONAL_ART_EXHIBITS,
  NATIONAL_ART_ZONES,
  NationalArtExhibit,
} from '../data/nationalArtExhibits';

interface NationalArtExhibitModalProps {
  exhibitId: string | null;
  onClose: () => void;
  onSelectExhibit: (exhibitId: string) => void;
  onAskAiGuide?: (exhibitId: string, prompt: string) => void;
}

export function NationalArtExhibitModal({
  exhibitId,
  onClose,
  onSelectExhibit,
  onAskAiGuide,
}: NationalArtExhibitModalProps) {
  const currentIndex = useMemo(() => {
    if (!exhibitId) return -1;
    return NATIONAL_ART_EXHIBITS.findIndex((e) => e.exhibitId === exhibitId);
  }, [exhibitId]);

  const exhibit: NationalArtExhibit | null =
    currentIndex >= 0 ? NATIONAL_ART_EXHIBITS[currentIndex] : null;

  useEffect(() => {
    if (!exhibit) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prevIdx =
          (currentIndex - 1 + NATIONAL_ART_EXHIBITS.length) %
          NATIONAL_ART_EXHIBITS.length;
        onSelectExhibit(NATIONAL_ART_EXHIBITS[prevIdx].exhibitId);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const nextIdx = (currentIndex + 1) % NATIONAL_ART_EXHIBITS.length;
        onSelectExhibit(NATIONAL_ART_EXHIBITS[nextIdx].exhibitId);
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [exhibit, currentIndex, onClose, onSelectExhibit]);

  if (!exhibit) return null;

  const prevExhibit =
    NATIONAL_ART_EXHIBITS[
      (currentIndex - 1 + NATIONAL_ART_EXHIBITS.length) %
        NATIONAL_ART_EXHIBITS.length
    ];
  const nextExhibit =
    NATIONAL_ART_EXHIBITS[(currentIndex + 1) % NATIONAL_ART_EXHIBITS.length];

  const relatedItems = exhibit.relatedExhibits
    .map((id) => NATIONAL_ART_EXHIBITS.find((e) => e.exhibitId === id))
    .filter((item): item is NationalArtExhibit => Boolean(item));

  const zoneArtworks = NATIONAL_ART_EXHIBITS.filter(
    (e) => e.zoneId === exhibit.zoneId
  );

  return (
    <div
      className="nh-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nag-exhibit-title"
    >
      <article className="nh-modal nag-modal">
        <header className="nh-modal-header">
          <div>
            <div className="nh-modal-badges">
              <span className="nag-zone-pill">{exhibit.zoneName}</span>
              <span className="nh-cat-pill">{exhibit.period}</span>
              <span className="nh-count-pill">
                Artwork {currentIndex + 1} of {NATIONAL_ART_EXHIBITS.length}
              </span>
            </div>
            <h2 id="nag-exhibit-title" className="nh-modal-title">
              {exhibit.title}
            </h2>
            <p className="nh-modal-tamil-title" lang="ta">
              {exhibit.tamilTitle}
            </p>
            <p className="nag-artist-subline">
              {exhibit.artistOrTradition} • {exhibit.regionOfOrigin}
            </p>
          </div>
          <button
            type="button"
            className="hud-pill-btn"
            onClick={onClose}
            aria-label="Close artwork detail modal"
          >
            Close
          </button>
        </header>

        {/* Zone Quick Bar */}
        <nav className="nh-zone-bar" aria-label="National Art Exhibition Zones">
          {NATIONAL_ART_ZONES.map((z) => {
            const firstInZone = NATIONAL_ART_EXHIBITS.find(
              (item) => item.zoneId === z.id
            );
            const active = exhibit.zoneId === z.id;
            return (
              <button
                key={z.id}
                type="button"
                className={`nh-zone-tab ${active ? 'active' : ''}`}
                onClick={() => {
                  if (firstInZone) onSelectExhibit(firstInZone.exhibitId);
                }}
              >
                {z.label}
              </button>
            );
          })}
        </nav>

        <div className="nh-modal-body">
          {/* Left column: Lazy-loaded <=1024px uncropped artwork image + source record */}
          <div className="nh-media-col">
            <figure className="nh-figure">
              <img
                key={exhibit.imagePath}
                src={exhibit.imagePath}
                alt={exhibit.title}
                loading="lazy"
                className="nh-image"
              />
              <figcaption className="nh-figcaption">
                <strong>Technique &amp; Medium:</strong> {exhibit.technique}
              </figcaption>
            </figure>

            <section className="nh-source-box">
              <h3 className="nh-sec-heading">Collection &amp; Licence Attribution</h3>
              <p className="nh-source-line">
                <strong>Repository:</strong> {exhibit.source.collection}
              </p>
              <p className="nh-source-line">
                <strong>Attribution:</strong> {exhibit.source.attribution}
              </p>
              <div className="nh-source-links">
                <a
                  href={exhibit.source.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="credits-link"
                >
                  Verified Source ↗
                </a>
                <a
                  href={exhibit.source.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="credits-license-badge"
                >
                  {exhibit.source.license} ↗
                </a>
              </div>
            </section>
          </div>

          {/* Right column: English + Tamil descriptions, Cultural Significance, Interesting Facts */}
          <div className="nh-info-col">
            <section className="nh-card">
              <h3 className="nh-sec-heading">Style, Technique &amp; Context (English)</h3>
              <p className="nh-para">{exhibit.englishDescription}</p>
            </section>

            <section className="nh-card nag-tamil-card" lang="ta">
              <h3 className="nh-sec-heading">தமிழ் விளக்கம் (Tamil Summary)</h3>
              <p className="nh-para">{exhibit.tamilDescription}</p>
            </section>

            <div className="nh-facts-grid">
              <section className="nh-card">
                <h3 className="nh-sec-heading">Cultural Significance</h3>
                <p className="nh-para">{exhibit.culturalSignificance}</p>
              </section>

              <section className="nh-card">
                <h3 className="nh-sec-heading">Curatorial Highlights</h3>
                <ul className="nh-list">
                  {exhibit.interestingFacts.map((fact, idx) => (
                    <li key={idx}>{fact}</li>
                  ))}
                </ul>
              </section>
            </div>

            {relatedItems.length > 0 && (
              <section className="nh-related">
                <span className="nh-related-label">Related Artworks:</span>
                <div className="nh-related-chips">
                  {relatedItems.map((rel) => (
                    <button
                      key={rel.exhibitId}
                      type="button"
                      className="nh-related-chip"
                      onClick={() => onSelectExhibit(rel.exhibitId)}
                    >
                      {rel.title}
                    </button>
                  ))}
                </div>
              </section>
            )}

            <section className="nh-related">
              <span className="nh-related-label">
                In This Zone ({zoneArtworks.length}):
              </span>
              <div className="nh-related-chips">
                {zoneArtworks.map((item) => (
                  <button
                    key={item.exhibitId}
                    type="button"
                    className={`nh-related-chip ${
                      item.exhibitId === exhibit.exhibitId ? 'active' : ''
                    }`}
                    onClick={() => onSelectExhibit(item.exhibitId)}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </section>
          </div>
        </div>

        <footer className="nh-modal-footer">
          <button
            type="button"
            className="hud-pill-btn"
            onClick={() => onSelectExhibit(prevExhibit.exhibitId)}
          >
            ← Previous: {prevExhibit.title}
          </button>
          {onAskAiGuide && (
            <button
              type="button"
              className="hud-pill-btn ai-guide-pill"
              onClick={() =>
                onAskAiGuide(
                  exhibit.exhibitId,
                  `Tell me about ${exhibit.title} (${exhibit.exhibitId}).`
                )
              }
            >
              ✨ Ask AI Guide
            </button>
          )}
          <button
            type="button"
            className="hud-pill-btn"
            onClick={() => onSelectExhibit(nextExhibit.exhibitId)}
          >
            Next: {nextExhibit.title} →
          </button>
        </footer>
      </article>
    </div>
  );
}
