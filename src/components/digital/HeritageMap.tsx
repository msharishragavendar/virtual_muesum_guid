import { useEffect, useState } from 'react';
import type { DigLanguage } from './MuseumTimeline';

export interface HeritageSite {
  id: string;
  name: string;
  tamilName: string;
  region: string;
  historicalPeriod: string;
  svgPoint: [number, number];
  description: string;
  tamilDescription: string;
  significance: string;
  artTraditions: string[];
  galleryRef: {
    gallery: string;
    exhibitId: string;
    navDestId: string;
  };
  sourceUrl: string;
}

interface HeritageMapProps {
  lang: DigLanguage;
  onNavigateToDestination?: (destId: string) => void;
}

// Lightweight geographic silhouette path for India & Indus Basin calibrated to (66E..98E, 37N..6N -> 0..600 x 0..620)
const INDIA_INDUS_PATH =
  'M 218,45 L 258,34 L 298,58 L 285,95 L 306,120 L 348,148 L 392,162 L 430,152 L 468,162 L 502,135 L 548,142 L 544,180 L 516,204 L 518,248 L 494,254 L 478,220 L 452,226 L 444,268 L 408,308 L 368,346 L 325,402 L 308,456 L 282,506 L 266,574 L 246,576 L 222,522 L 198,448 L 182,368 L 160,318 L 116,322 L 94,284 L 122,258 L 96,222 L 116,174 L 154,132 L 194,86 Z';

export function HeritageMap({ lang, onNavigateToDestination }: HeritageMapProps) {
  const [sites, setSites] = useState<HeritageSite[]>([]);
  const [selectedId, setSelectedId] = useState<string>('site_mahabalipuram');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/assets/museum/digital-experience/metadata/heritage_map_data.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (active && Array.isArray(data.locations)) {
          setSites(data.locations);
        }
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load heritage map');
      });
    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return <div className="dig-error">Unable to load heritage map: {error}</div>;
  }
  if (sites.length === 0) {
    return <div className="dig-loading">Loading Heritage Map...</div>;
  }

  const activeSite = sites.find((s) => s.id === selectedId) ?? sites[0];
  const isTa = lang === 'ta';

  return (
    <div className="dig-panel">
      <div className="dig-map-layout">
        {/* Lightweight Interactive SVG Map */}
        <div className="dig-svg-wrap">
          <svg
            viewBox="0 0 600 620"
            className="dig-svg-map"
            role="img"
            aria-label="Interactive Indian Heritage Map"
          >
            <defs>
              <radialGradient id="digGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#47d1c6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#47d1c6" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="600" height="620" fill="#071119" rx="10" />
            <g stroke="rgba(71,209,198,0.12)" strokeWidth="1">
              <line x1="0" y1="155" x2="600" y2="155" />
              <line x1="0" y1="310" x2="600" y2="310" />
              <line x1="0" y1="465" x2="600" y2="465" />
              <line x1="150" y1="0" x2="150" y2="620" />
              <line x1="300" y1="0" x2="300" y2="620" />
              <line x1="450" y1="0" x2="450" y2="620" />
            </g>
            {/* Approximate Subcontinental & Indus Basin Silhouette */}
            <path
              d={INDIA_INDUS_PATH}
              fill="rgba(22, 54, 72, 0.52)"
              stroke="rgba(212, 175, 100, 0.55)"
              strokeWidth="2.2"
            />
            <text x="86" y="495" fill="#5e8798" fontSize="12" letterSpacing="2">
              ARABIAN SEA
            </text>
            <text x="395" y="455" fill="#5e8798" fontSize="12" letterSpacing="2">
              BAY OF BENGAL
            </text>
            <text x="155" y="596" fill="#5e8798" fontSize="12" letterSpacing="2">
              INDIAN OCEAN
            </text>

            {/* Heritage Location Markers */}
            {sites.map((site) => {
              const [cx, cy] = site.svgPoint;
              const isSelected = site.id === activeSite.id;
              return (
                <g
                  key={site.id}
                  className="dig-map-pin-group"
                  onClick={() => setSelectedId(site.id)}
                  style={{ cursor: 'pointer' }}
                >
                  {isSelected && <circle cx={cx} cy={cy} r="22" fill="url(#digGlow)" />}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 8 : 6}
                    fill={isSelected ? '#d4af64' : '#47d1c6'}
                    stroke="#071119"
                    strokeWidth="2"
                  />
                  <text
                    x={cx + 11}
                    y={cy + 4}
                    fill={isSelected ? '#f6eedc' : '#b7d4de'}
                    fontSize={isSelected ? '13' : '11.5'}
                    fontWeight={isSelected ? '700' : '500'}
                  >
                    {isTa ? site.tamilName : site.name}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="dig-map-disclaimer">
            {isTa
              ? 'குறிப்பு: ஒவ்வொரு தலமும் வெவ்வேறு வரலாற்றுக் காலத்தைச் சேர்ந்தது.'
              : 'Note: Sites represent distinct eras from Bronze Age Harappa to 17th-century Mughal Delhi.'}
          </p>
        </div>

        {/* Location Information & Museum Gallery Connection */}
        <div className="dig-info-stack">
          <div className="dig-era-header">
            <span className="dig-badge-gold">{activeSite.region}</span>
            <span className="dig-badge-teal">{activeSite.historicalPeriod}</span>
            <h3>{activeSite.name}</h3>
            <p className="dig-tamil-sub" lang="ta">
              {activeSite.tamilName}
            </p>
          </div>

          <section className="dig-subbox">
            <h4>{isTa ? 'தல விளக்கம்' : 'Site Overview'}</h4>
            <p lang={isTa ? 'ta' : 'en'}>
              {isTa ? activeSite.tamilDescription : activeSite.description}
            </p>
          </section>

          <section className="dig-subbox">
            <h4>{isTa ? 'வரலாற்று முக்கியத்துவம்' : 'Historical Significance'}</h4>
            <p>{activeSite.significance}</p>
          </section>

          <section className="dig-subbox">
            <h4>
              {isTa
                ? 'தொடர்புடைய கலை மரபுகள்'
                : 'Associated Monuments & Art Traditions'}
            </h4>
            <ul className="dig-list">
              {activeSite.artTraditions.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </section>

          <section className="dig-subbox">
            <h4>{isTa ? 'இணை விளக்கம் (English)' : 'தமிழ் விளக்கம்'}</h4>
            <p lang={isTa ? 'en' : 'ta'}>
              {isTa ? activeSite.description : activeSite.tamilDescription}
            </p>
          </section>

          <div className="dig-source-row">
            <span>
              {activeSite.galleryRef.gallery} •{' '}
              <code>{activeSite.galleryRef.exhibitId}</code>
            </span>
            <a
              href={activeSite.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="credits-link"
            >
              UNESCO / Britannica ↗
            </a>
          </div>

          {onNavigateToDestination && (
            <button
              type="button"
              className="dig-action-btn"
              onClick={() =>
                onNavigateToDestination(activeSite.galleryRef.navDestId)
              }
            >
              {isTa
                ? `மெய்நிகர் கூடத்திற்குச் செல்க (${activeSite.galleryRef.gallery})`
                : `Visit ${activeSite.galleryRef.gallery} →`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
