import { lazy, Suspense, useEffect, useState } from 'react';
import type { SpatialVisitorContext } from '../guide/guideTypes';
import type { DigitalZoneId } from './DigitalExperienceGallery';
import type { SharedConversationApi } from '../guide/useMuseumConversation';
import type { DigLanguage } from './digital/MuseumTimeline';

// Lazy-load heavy interactive experiences only when Digital Experience modal opens
const MuseumTimeline = lazy(() =>
  import('./digital/MuseumTimeline').then((m) => ({ default: m.MuseumTimeline }))
);
const HeritageMap = lazy(() =>
  import('./digital/HeritageMap').then((m) => ({ default: m.HeritageMap }))
);
const MuseumQuiz = lazy(() =>
  import('./digital/MuseumQuiz').then((m) => ({ default: m.MuseumQuiz }))
);
const DigitalArtifactExplorer = lazy(() =>
  import('./digital/DigitalArtifactExplorer').then((m) => ({
    default: m.DigitalArtifactExplorer,
  }))
);
const AIAssistantStation = lazy(() =>
  import('./digital/AIAssistantStation').then((m) => ({
    default: m.AIAssistantStation,
  }))
);

interface DigitalExperienceModalProps {
  activeZone: DigitalZoneId | null;
  onChangeZone: (zone: DigitalZoneId) => void;
  onClose: () => void;
  onNavigateToDestination?: (destId: string) => void;
  onStopNavigation?: () => void;
  spatialContext?: Omit<SpatialVisitorContext, 'language'>;
  pendingAiPrompt?: string | null;
  onConsumePendingAiPrompt?: () => void;
  sharedConversation?: SharedConversationApi;
  companionEnabled?: boolean;
  onToggleCompanion?: () => void;
}

const DIGITAL_ZONES: Array<{
  id: DigitalZoneId;
  enLabel: string;
  taLabel: string;
}> = [
  { id: 'timeline', enLabel: 'Zone 1: History Timeline', taLabel: '1. வரலாற்றுக் காலக்கோடு' },
  { id: 'heritage-map', enLabel: 'Zone 2: Heritage Map', taLabel: '2. பாரம்பரிய வரைபடம்' },
  { id: 'quiz', enLabel: 'Zone 3: Learning Quiz', taLabel: '3. அறிவுப் போட்டி' },
  { id: 'explorer', enLabel: 'Zone 4: Artifact Explorer', taLabel: '4. கலைப்பொருள் பெட்டகம்' },
  { id: 'ai-assistant', enLabel: 'Zone 5: Virtual Museum Guide', taLabel: '5. மெய்நிகர் வழிகாட்டி' },
];

export function DigitalExperienceModal({
  activeZone,
  onChangeZone,
  onClose,
  onNavigateToDestination,
  onStopNavigation,
  spatialContext,
  pendingAiPrompt,
  onConsumePendingAiPrompt,
  sharedConversation,
  companionEnabled,
  onToggleCompanion,
}: DigitalExperienceModalProps) {
  const [localLang, setLocalLang] = useState<DigLanguage>('en');
  const lang: DigLanguage = sharedConversation ? sharedConversation.lang : localLang;
  const setLang = (next: DigLanguage) => {
    if (sharedConversation) sharedConversation.setLang(next);
    else setLocalLang(next);
  };

  useEffect(() => {
    if (!activeZone) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [activeZone, onClose]);

  if (!activeZone) return null;

  const isTa = lang === 'ta';

  return (
    <div
      className="nh-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dig-modal-title"
    >
      <article className="nh-modal dig-modal">
        <header className="nh-modal-header">
          <div>
            <p className="dig-eyebrow">
              {isTa
                ? 'டிஜிட்டல் அனுபவக் கூடம் • ஊடாடும் கற்றல் நிலையம்'
                : 'DIGITAL EXPERIENCE GALLERY • INTERACTIVE LEARNING HUB'}
            </p>
            <h2 id="dig-modal-title" className="nh-modal-title">
              {isTa
                ? 'மெய்நிகர் அருங்காட்சியக டிஜிட்டல் அனுபவ மையம்'
                : 'Interactive Museum Digital Experience Hub'}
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
                lang="ta"
              >
                தமிழ்
              </button>
            </div>
            <button
              type="button"
              className="hud-pill-btn"
              onClick={onClose}
              aria-label="Close Digital Experience hub"
            >
              Close
            </button>
          </div>
        </header>

        <nav className="dig-zone-tabs" aria-label="Digital Experience Zones">
          {DIGITAL_ZONES.map((z) => (
            <button
              key={z.id}
              type="button"
              className={`dig-zone-tab ${activeZone === z.id ? 'active' : ''}`}
              onClick={() => onChangeZone(z.id)}
              lang={isTa ? 'ta' : 'en'}
            >
              {isTa ? z.taLabel : z.enLabel}
            </button>
          ))}
        </nav>

        <div className="dig-modal-scroll">
          <Suspense
            fallback={
              <div className="dig-loading">Loading interactive module...</div>
            }
          >
            {activeZone === 'timeline' && (
              <MuseumTimeline
                lang={lang}
                onNavigateToDestination={onNavigateToDestination}
              />
            )}
            {activeZone === 'heritage-map' && (
              <HeritageMap
                lang={lang}
                onNavigateToDestination={onNavigateToDestination}
              />
            )}
            {activeZone === 'quiz' && <MuseumQuiz lang={lang} />}
            {activeZone === 'explorer' && (
              <DigitalArtifactExplorer
                lang={lang}
                onNavigateToDestination={onNavigateToDestination}
              />
            )}
            {activeZone === 'ai-assistant' && (
              <AIAssistantStation
                lang={lang}
                onChangeLang={setLang}
                onSwitchZone={onChangeZone}
                onNavigateToDestination={onNavigateToDestination}
                onStopNavigation={onStopNavigation}
                spatialContext={
                  spatialContext
                    ? { ...spatialContext, language: lang }
                    : undefined
                }
                pendingPrompt={pendingAiPrompt}
                onConsumePendingPrompt={onConsumePendingAiPrompt}
                sharedConversation={sharedConversation}
                companionEnabled={companionEnabled}
                onToggleCompanion={onToggleCompanion}
              />
            )}
          </Suspense>
        </div>
      </article>
    </div>
  );
}
