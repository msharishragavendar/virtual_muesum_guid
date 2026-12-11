import { useEffect, useState } from 'react';

export type DigLanguage = 'en' | 'ta';

export interface TimelineEntry {
  id: string;
  era: string;
  tamilEra: string;
  dateRange: string;
  keyEvents: string[];
  tamilEvents: string[];
  englishDescription: string;
  tamilDescription: string;
  imagePath: string;
  exhibitRef: {
    gallery: string;
    exhibitId: string;
    navDestId: string;
  };
  source: string;
  sourceUrl: string;
}

interface MuseumTimelineProps {
  lang: DigLanguage;
  onNavigateToDestination?: (destId: string) => void;
}

export function MuseumTimeline({
  lang,
  onNavigateToDestination,
}: MuseumTimelineProps) {
  const [periods, setPeriods] = useState<TimelineEntry[]>([]);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/assets/museum/digital-experience/metadata/museum_timeline.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (active && Array.isArray(data.periods)) {
          setPeriods(data.periods);
        }
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load timeline');
      });
    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return <div className="dig-error">Unable to load timeline data: {error}</div>;
  }
  if (periods.length === 0) {
    return <div className="dig-loading">Loading Indian History Timeline...</div>;
  }

  const current = periods[selectedIdx];
  const isTa = lang === 'ta';

  return (
    <div className="dig-panel">
      {/* Horizontal Interactive Timeline Track */}
      <div className="dig-timeline-track" role="tablist" aria-label="Historical eras">
        {periods.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === selectedIdx}
            className={`dig-timeline-node ${idx === selectedIdx ? 'active' : ''}`}
            onClick={() => setSelectedIdx(idx)}
          >
            <span className="dig-tl-date">{item.dateRange.split('(')[0].trim()}</span>
            <span className="dig-tl-name" lang={isTa ? 'ta' : 'en'}>
              {isTa ? item.tamilEra : item.era}
            </span>
          </button>
        ))}
      </div>

      {/* Selected Era Stage */}
      <div className="dig-split-grid">
        <div className="dig-media-card">
          <img
            src={current.imagePath}
            alt={current.era}
            loading="lazy"
            className="dig-stage-img"
          />
          <div className="dig-img-caption">
            <strong>{current.exhibitRef.gallery}</strong> • ID:{' '}
            <code>{current.exhibitRef.exhibitId}</code>
          </div>
          {onNavigateToDestination && (
            <button
              type="button"
              className="dig-action-btn"
              onClick={() => onNavigateToDestination(current.exhibitRef.navDestId)}
            >
              {isTa
                ? `கூடத்திற்கு வழிகாட்டு (${current.exhibitRef.gallery})`
                : `Navigate to ${current.exhibitRef.gallery} →`}
            </button>
          )}
        </div>

        <div className="dig-info-stack">
          <div className="dig-era-header">
            <span className="dig-badge-teal">{current.dateRange}</span>
            <h3>{current.era}</h3>
            <p className="dig-tamil-sub" lang="ta">
              {current.tamilEra}
            </p>
          </div>

          <section className="dig-subbox">
            <h4>{isTa ? 'வரலாற்றுச் சுருக்கம்' : 'Historical Overview'}</h4>
            <p lang={isTa ? 'ta' : 'en'}>
              {isTa ? current.tamilDescription : current.englishDescription}
            </p>
          </section>

          <section className="dig-subbox">
            <h4>{isTa ? 'முக்கிய நிகழ்வுகள்' : 'Key Historical Developments'}</h4>
            <ul className="dig-list" lang={isTa ? 'ta' : 'en'}>
              {(isTa ? current.tamilEvents : current.keyEvents).map((ev, i) => (
                <li key={i}>{ev}</li>
              ))}
            </ul>
          </section>

          <section className="dig-subbox">
            <h4>{isTa ? 'இணை விளக்கம் (English)' : 'தமிழ் விளக்கம் (Tamil)'}</h4>
            <p lang={isTa ? 'en' : 'ta'}>
              {isTa ? current.englishDescription : current.tamilDescription}
            </p>
          </section>

          <div className="dig-source-row">
            <span>
              {isTa ? 'ஆதாரம்:' : 'Source:'} {current.source}
            </span>
            <a
              href={current.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="credits-link"
            >
              Reference ↗
            </a>
          </div>
        </div>
      </div>

      <footer className="dig-subfooter">
        <button
          type="button"
          className="hud-pill-btn"
          onClick={() =>
            setSelectedIdx((i) => (i - 1 + periods.length) % periods.length)
          }
        >
          ← {isTa ? 'முந்தைய காலம்' : 'Previous Period'}
        </button>
        <span className="dig-step-count">
          {selectedIdx + 1} / {periods.length}
        </span>
        <button
          type="button"
          className="hud-pill-btn"
          onClick={() => setSelectedIdx((i) => (i + 1) % periods.length)}
        >
          {isTa ? 'அடுத்த காலம்' : 'Next Period'} →
        </button>
      </footer>
    </div>
  );
}
