import { useEffect, useMemo } from 'react';
import {
  NATURAL_HISTORY_EXHIBITS,
  NATURAL_HISTORY_ZONES,
  NaturalHistoryExhibit,
} from '../data/naturalHistoryExhibits';

interface NaturalHistoryExhibitModalProps {
  exhibitId: string | null;
  onClose: () => void;
  onSelectExhibit: (exhibitId: string) => void;
  onAskAiGuide?: (exhibitId: string, prompt: string) => void;
}

export function NaturalHistoryExhibitModal({
  exhibitId,
  onClose,
  onSelectExhibit,
  onAskAiGuide,
}: NaturalHistoryExhibitModalProps) {
  const currentIndex = useMemo(() => {
    if (!exhibitId) return -1;
    return NATURAL_HISTORY_EXHIBITS.findIndex((e) => e.exhibitId === exhibitId);
  }, [exhibitId]);

  const exhibit: NaturalHistoryExhibit | null =
    currentIndex >= 0 ? NATURAL_HISTORY_EXHIBITS[currentIndex] : null;

  useEffect(() => {
    if (!exhibit) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prevIdx =
          (currentIndex - 1 + NATURAL_HISTORY_EXHIBITS.length) %
          NATURAL_HISTORY_EXHIBITS.length;
        onSelectExhibit(NATURAL_HISTORY_EXHIBITS[prevIdx].exhibitId);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const nextIdx = (currentIndex + 1) % NATURAL_HISTORY_EXHIBITS.length;
        onSelectExhibit(NATURAL_HISTORY_EXHIBITS[nextIdx].exhibitId);
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [exhibit, currentIndex, onClose, onSelectExhibit]);

  if (!exhibit) return null;

  const prevExhibit =
    NATURAL_HISTORY_EXHIBITS[
      (currentIndex - 1 + NATURAL_HISTORY_EXHIBITS.length) %
        NATURAL_HISTORY_EXHIBITS.length
    ];
  const nextExhibit =
    NATURAL_HISTORY_EXHIBITS[
      (currentIndex + 1) % NATURAL_HISTORY_EXHIBITS.length
    ];

  const relatedItems = exhibit.relatedExhibits
    .map((id) => NATURAL_HISTORY_EXHIBITS.find((e) => e.exhibitId === id))
    .filter((item): item is NaturalHistoryExhibit => Boolean(item));

  const zoneExhibits = NATURAL_HISTORY_EXHIBITS.filter(
    (e) => e.zoneId === exhibit.zoneId
  );

  return (
    <div
      className="nh-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nh-exhibit-title"
    >
      <article className="nh-modal">
        <header className="nh-modal-header">
          <div>
            <div className="nh-modal-badges">
              <span className="nh-zone-pill">{exhibit.zoneName}</span>
              <span className="nh-cat-pill">{exhibit.category}</span>
              <span className="nh-count-pill">
                Exhibit {currentIndex + 1} of {NATURAL_HISTORY_EXHIBITS.length}
              </span>
            </div>
            <h2 id="nh-exhibit-title" className="nh-modal-title">
              {exhibit.title}
            </h2>
            <p className="nh-modal-tamil-title" lang="ta">
              {exhibit.tamilTitle}
            </p>
          </div>
          <button
            type="button"
            className="hud-pill-btn"
            onClick={onClose}
            aria-label="Close exhibit panel"
          >
            Close
          </button>
        </header>

        {/* Zone Quick Bar */}
        <nav className="nh-zone-bar" aria-label="Natural History Zones">
          {NATURAL_HISTORY_ZONES.map((z) => {
            const firstInZone = NATURAL_HISTORY_EXHIBITS.find(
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
          {/* Left column: Lazy-loaded <=1024px high-resolution WebP + source box */}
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
                {exhibit.shortDescription}
              </figcaption>
            </figure>

            <section className="nh-source-box">
              <h3 className="nh-sec-heading">Source &amp; Reference Record</h3>
              <p className="nh-source-line">
                <strong>Asset:</strong> {exhibit.source.sourceName}
              </p>
              <p className="nh-source-line">
                <strong>Creator:</strong> {exhibit.source.creator}
              </p>
              <div className="nh-source-links">
                <a
                  href={exhibit.source.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="credits-link"
                >
                  Original Source ↗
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

          {/* Right column: English + Tamil explanations, Scientific facts & Interesting facts */}
          <div className="nh-info-col">
            <section className="nh-card">
              <h3 className="nh-sec-heading">Detailed Explanation (English)</h3>
              <p className="nh-para">{exhibit.englishContent}</p>
            </section>

            <section className="nh-card nh-tamil-card" lang="ta">
              <h3 className="nh-sec-heading">தமிழ் விளக்கம் (Tamil Summary)</h3>
              <p className="nh-para">{exhibit.tamilContent}</p>
            </section>

            <div className="nh-facts-grid">
              <section className="nh-card">
                <h3 className="nh-sec-heading">Scientific Facts</h3>
                <ul className="nh-list">
                  {exhibit.scientificFacts.map((fact, idx) => (
                    <li key={idx}>{fact}</li>
                  ))}
                </ul>
              </section>

              <section className="nh-card">
                <h3 className="nh-sec-heading">Interesting Facts</h3>
                <ul className="nh-list">
                  {exhibit.interestingFacts.map((fact, idx) => (
                    <li key={idx}>{fact}</li>
                  ))}
                </ul>
              </section>
            </div>

            {relatedItems.length > 0 && (
              <section className="nh-related">
                <span className="nh-related-label">Related Exhibits:</span>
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
              <span className="nh-related-label">In This Zone ({zoneExhibits.length}):</span>
              <div className="nh-related-chips">
                {zoneExhibits.map((item) => (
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
