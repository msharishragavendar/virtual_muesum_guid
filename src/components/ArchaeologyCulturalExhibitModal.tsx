import { useEffect, useState } from 'react';
import {
  ARCH_CULT_2D_EXHIBITS,
  ArchCult2DExhibit,
  getArchCult2DExhibitById,
} from '../data/archaeologyCultural2DExhibits';

interface ArchaeologyCulturalExhibitModalProps {
  exhibitId: string | null;
  onSelectExhibit: (id: string) => void;
  onAskAiGuide?: (exhibitId: string, prompt: string) => void;
  onClose: () => void;
}

export function ArchaeologyCulturalExhibitModal({
  exhibitId,
  onSelectExhibit,
  onAskAiGuide,
  onClose,
}: ArchaeologyCulturalExhibitModalProps) {
  const [lang, setLang] = useState<'en' | 'ta'>('en');

  useEffect(() => {
    if (!exhibitId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [exhibitId, onClose]);

  const exhibit: ArchCult2DExhibit | null = getArchCult2DExhibitById(exhibitId);
  if (!exhibit) return null;

  const isTa = lang === 'ta';
  const currentIdx = ARCH_CULT_2D_EXHIBITS.findIndex(
    (item) => item.artifactId === exhibit.artifactId
  );
  const prevItem =
    ARCH_CULT_2D_EXHIBITS[
      (currentIdx - 1 + ARCH_CULT_2D_EXHIBITS.length) % ARCH_CULT_2D_EXHIBITS.length
    ];
  const nextItem =
    ARCH_CULT_2D_EXHIBITS[(currentIdx + 1) % ARCH_CULT_2D_EXHIBITS.length];

  return (
    <div
      className="nh-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ac2d-modal-title"
    >
      <article className="nh-modal fac-modal">
        <header className="nh-modal-header">
          <div>
            <p className="dig-eyebrow">
              {exhibit.galleryName.toUpperCase()} • {exhibit.category.toUpperCase()}
            </p>
            <h2 id="ac2d-modal-title" className="nh-modal-title">
              {isTa ? exhibit.tamilTitle : exhibit.name}
            </h2>
            <p className="fac-subtitle-pair">
              {isTa ? exhibit.name : exhibit.tamilTitle}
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
              className="nh-modal-close"
              onClick={onClose}
              aria-label="Close exhibit dialog"
            >
              ✕
            </button>
          </div>
        </header>

        <div className="fac-modal-body">
          <div className="nh-modal-hero">
            <img
              src={exhibit.fullImagePath}
              alt={isTa ? exhibit.tamilTitle : exhibit.name}
            />
          </div>

          <div className="fac-status-row">
            <span className="fac-meta-chip">
              {isTa ? 'காலம்: ' : 'Period: '}
              {exhibit.historicalPeriod}
            </span>
            <span className="fac-meta-chip">
              {isTa ? 'பொருள் / நுட்பம்: ' : 'Medium / Technique: '}
              {exhibit.material}
            </span>
            <span className="fac-meta-chip">{exhibit.locationWithinGallery}</span>
          </div>

          <div className="fac-info-grid">
            <section className="fac-info-card">
              <h3>{isTa ? 'கண்காட்சி விளக்கம்' : 'Curatorial Overview'}</h3>
              <p>{isTa ? exhibit.tamilDescription : exhibit.englishDescription}</p>
              <p className="fac-access-note">
                <strong>{isTa ? 'பண்பாட்டு முக்கியத்துவம்: ' : 'Historical Significance: '}</strong>
                {exhibit.culturalSignificance}
              </p>
            </section>

            <section className="fac-info-card">
              <h3>{isTa ? 'முக்கிய வரலாற்றுத் தகவல்கள்' : 'Key Verified Facts'}</h3>
              <ul className="ac2d-facts-list">
                {(isTa ? exhibit.importantFactsTa : exhibit.importantFacts).map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </section>
          </div>

          <div className="fac-ai-footer">
            <div>
              <strong>{isTa ? 'மூலம் & உரிமம்: ' : 'Source & Licence: '}</strong>
              <span>
                {exhibit.source.creator} ({exhibit.source.institution}) —{' '}
                {exhibit.source.license}
              </span>
            </div>
            <div className="fac-footer-links">
              <a
                href={exhibit.source.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="fac-source-link"
              >
                {isTa ? 'அசல் ஆவணம் ↗' : 'Original Source ↗'}
              </a>
              <a
                href={exhibit.source.licenseUrl}
                target="_blank"
                rel="noreferrer"
                className="fac-source-link"
              >
                {exhibit.source.license} ↗
              </a>
            </div>
          </div>
        </div>

        <footer className="nh-modal-footer fac-modal-footer">
          <div className="fac-nav-pair">
            <button
              type="button"
              className="dig-zone-btn"
              onClick={() => onSelectExhibit(prevItem.artifactId)}
            >
              ← {isTa ? 'முந்தைய காட்சி' : 'Previous Exhibit'}
            </button>
            <button
              type="button"
              className="dig-zone-btn"
              onClick={() => onSelectExhibit(nextItem.artifactId)}
            >
              {isTa ? 'அடுத்த காட்சி' : 'Next Exhibit'} →
            </button>
          </div>
          <div className="fac-action-pair">
            {onAskAiGuide && (
              <button
                type="button"
                className="hud-pill-btn ai-guide-pill"
                onClick={() =>
                  onAskAiGuide(
                    exhibit.artifactId,
                    isTa
                      ? `${exhibit.tamilTitle} பற்றி விரிவாகக் கூறுங்கள்.`
                      : `Tell me about ${exhibit.name} (${exhibit.artifactId}).`
                  )
                }
              >
                ✨ {isTa ? 'AI வழிகாட்டியிடம் கேள்' : 'Ask AI Guide'}
              </button>
            )}
            <button type="button" className="nav-btn primary" onClick={onClose}>
              {isTa ? 'நடைப்பயணத்திற்குத் திரும்பு' : 'Return to Walkthrough'}
            </button>
          </div>
        </footer>
      </article>
    </div>
  );
}
