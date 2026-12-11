import React, { useEffect, useMemo, useRef, useState } from 'react';
import { DigitalZoneId } from '../../data/digitalExperienceData';
import { GuideLang, SpatialVisitorContext } from '../../guide/guideTypes';
import {
  SharedConversationApi,
  useMuseumConversation,
} from '../../guide/useMuseumConversation';

interface Props {
  lang: GuideLang;
  onChangeLang?: (lang: GuideLang) => void;
  onSwitchZone?: (zone: DigitalZoneId) => void;
  onNavigateToDestination?: (destId: string) => void;
  onStopNavigation?: () => void;
  spatialContext?: SpatialVisitorContext;
  pendingPrompt?: string | null;
  onConsumePendingPrompt?: () => void;
  sharedConversation?: SharedConversationApi;
  companionEnabled?: boolean;
  onToggleCompanion?: () => void;
}

const DEFAULT_POSE = { x: 0, y: 0, z: 0 };

export const AIAssistantStation: React.FC<Props> = ({
  lang: propLang,
  onChangeLang,
  onNavigateToDestination,
  spatialContext,
  pendingPrompt,
  onConsumePendingPrompt,
  sharedConversation,
  companionEnabled = false,
  onToggleCompanion,
}) => {
  const localConversation = useMuseumConversation(
    spatialContext || {
      currentZoneLabel: 'Main Gallery',
      currentGalleryId: 'main-gallery',
      visitorPose: DEFAULT_POSE,
      selectedExhibitId: null,
      selectedDestinationId: null,
      isNavigating: false,
      remainingDistanceMeters: null,
      visitedExhibitIds: [],
    },
    companionEnabled,
  );
  const conv = sharedConversation || localConversation;
  const lang = conv.lang || propLang;

  const [inputValue, setInputValue] = useState('');
  const threadEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conv.messages, conv.isSending]);

  useEffect(() => {
    if (pendingPrompt) {
      const p = pendingPrompt;
      onConsumePendingPrompt?.();
      void conv.sendMessage(p);
    }
  }, [pendingPrompt, onConsumePendingPrompt, conv]);

  const effectiveZoneLabel = useMemo(
    () => spatialContext?.currentZoneLabel || 'Main Gallery',
    [spatialContext?.currentZoneLabel],
  );

  return (
    <div className="cguide-shell">
      {/* Compact Museum Companion Header */}
      <header className="cguide-header">
        <div className="cguide-identity">
          <div className="cguide-avatar" aria-hidden="true">
            <span>MG</span>
          </div>
          <div>
            <div className="cguide-title-row">
              <h3>
                {lang === 'ta'
                  ? 'மெய்நிகர் அருங்காட்சியக வழிகாட்டி'
                  : 'Virtual Museum Guide'}
              </h3>
              <span
                className={`cguide-status-pill ${conv.backendOnline ? 'online' : 'local'}`}
                title={
                  conv.backendOnline
                    ? 'Connected to FastAPI + Multilingual-E5 FAISS Retrieval Service'
                    : 'Using local verified canonical museum knowledge base'
                }
              >
                <i className="cguide-dot" />
                {conv.backendOnline === true
                  ? lang === 'ta'
                    ? 'RAG இணைப்பு செயல்பாட்டில்'
                    : 'Semantic RAG Online'
                  : lang === 'ta'
                  ? 'உள்ளூர் சரிபார்க்கப்பட்ட அறிவு'
                  : 'Verified Local Guide'}
              </span>
            </div>
            <div className="cguide-subtitle">
              {lang === 'ta'
                ? `உங்கள் இருப்பிடம்: ${effectiveZoneLabel}`
                : `Current Location: ${effectiveZoneLabel}`}
            </div>
          </div>
        </div>

        <div className="cguide-header-actions">
          {onToggleCompanion && (
            <button
              type="button"
              className={`cguide-ctrl-btn ${companionEnabled ? 'active' : ''}`}
              onClick={onToggleCompanion}
              title="Toggle 3D Virtual Companion character overlay"
            >
              {companionEnabled
                ? lang === 'ta'
                  ? '3D வழிகாட்டி: ஆம்'
                  : '3D Companion On'
                : lang === 'ta'
                ? '3D வழிகாட்டியை இயக்கு'
                : 'Enable Virtual Companion'}
            </button>
          )}
          {conv.speechOutputSupported && (
            <button
              type="button"
              className={`cguide-ctrl-btn ${conv.autoSpeak || conv.isSpeaking ? 'active' : ''}`}
              onClick={() => {
                if (conv.isSpeaking) conv.stopSpeaking();
                else conv.setAutoSpeak((v) => !v);
              }}
              title={conv.isSpeaking ? 'Stop audio playback' : 'Toggle automatic voice responses'}
            >
              {conv.isSpeaking
                ? lang === 'ta'
                  ? 'ஒலியை நிறுத்து'
                  : 'Stop Audio'
                : conv.autoSpeak
                ? lang === 'ta'
                  ? 'குரல் பதில்: ஆம்'
                  : 'Voice Reply: On'
                : lang === 'ta'
                ? 'குரல் பதில்: இல்லை'
                : 'Voice Reply: Off'}
            </button>
          )}
          <button
            type="button"
            className="cguide-lang-pill"
            onClick={() => {
              const next: GuideLang = lang === 'en' ? 'ta' : 'en';
              conv.setLang(next);
              onChangeLang?.(next);
            }}
          >
            {lang === 'en' ? 'தமிழ்' : 'English'}
          </button>
          <button
            type="button"
            className="cguide-ctrl-btn"
            onClick={conv.resetConversation}
            title="Start a fresh conversation session"
          >
            {lang === 'ta' ? 'புதிய உரையாடல்' : 'New Chat'}
          </button>
        </div>
      </header>

      {/* Continuous Conversation Thread */}
      <div className="cguide-thread" role="log" aria-live="polite">
        {conv.messages.map((turn, index) => {
          const isVisitor = turn.role === 'visitor';
          const text = lang === 'ta' ? turn.textTa : turn.textEn;
          const res = turn.response;
          const card = res?.card_data;

          return (
            <div
              key={turn.id}
              className={`cguide-row ${isVisitor ? 'visitor' : 'assistant'}`}
            >
              {!isVisitor && (
                <div className="cguide-mini-avatar" aria-hidden="true">
                  MG
                </div>
              )}

              <div className={`cguide-bubble ${isVisitor ? 'visitor' : 'assistant'}`}>
                <div className="cguide-text">{text}</div>

                {index === 0 && conv.messages.length === 1 && (
                  <p className="cguide-gentle-hint">
                    {lang === 'ta'
                      ? 'உதாரணம்: "இந்த அருங்காட்சியகத்தில் என்னென்ன காட்சியகங்கள் உள்ளன?" அல்லது "நடராஜர் சிற்பம் பற்றி கூறுங்கள்" என இயல்பாகக் கேட்கலாம்.'
                      : 'You can ask naturally, for example: "What galleries are available here?" or "Tell me about Nataraja."'}
                  </p>
                )}

                {res && res.card_type === 'gallery_list' && card?.galleries && (
                  <div className="cguide-inline-chips">
                    {card.galleries.map((g) => (
                      <button
                        key={g.gallery_id}
                        type="button"
                        className="cguide-inline-chip"
                        onClick={() =>
                          void conv.sendMessage(
                            lang === 'ta'
                              ? `${g.name_ta} பற்றி கூறுங்கள்`
                              : `Tell me about the ${g.name}`,
                          )
                        }
                      >
                        <span>{lang === 'ta' ? g.name_ta : g.name}</span>
                        <small>{g.count}</small>
                      </button>
                    ))}
                  </div>
                )}

                {res && res.card_type === 'gallery_list' && card?.items && card.items.length > 0 && (
                  <div className="cguide-inline-cards">
                    {card.items.slice(0, 3).map((item) => (
                      <div key={item.exhibit_id} className="cguide-mini-card">
                        {item.image_reference && (
                          <img src={item.image_reference} alt={item.title} loading="lazy" />
                        )}
                        <div className="cguide-mini-card-body">
                          <strong>{lang === 'ta' ? item.title_ta : item.title}</strong>
                          <span>{item.period}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {res && res.card_type === 'artifact' && card?.artifact && (
                  <div className="cguide-artifact-strip">
                    {card.artifact.image_reference && (
                      <img
                        src={card.artifact.image_reference}
                        alt={card.artifact.title}
                        className="cguide-artifact-img"
                        loading="lazy"
                      />
                    )}
                    <div className="cguide-artifact-meta">
                      <div className="cguide-artifact-name">
                        {lang === 'ta' ? card.artifact.title_ta : card.artifact.title}
                      </div>
                      <div className="cguide-meta-pills">
                        <span>
                          {lang === 'ta'
                            ? card.artifact.gallery_name_ta
                            : card.artifact.gallery_name}
                        </span>
                        {card.artifact.period && <span>{card.artifact.period}</span>}
                        {card.artifact.material && <span>{card.artifact.material}</span>}
                      </div>
                    </div>
                  </div>
                )}

                {res && res.card_type === 'comparison' && card?.comparison_pair && (
                  <div className="cguide-compare-table">
                    {card.comparison_pair.map((ex) => (
                      <div key={ex.exhibit_id} className="cguide-compare-cell">
                        <strong>{lang === 'ta' ? ex.title_ta : ex.title}</strong>
                        <small>{lang === 'ta' ? ex.gallery_name_ta : ex.gallery_name}</small>
                        <div>
                          <b>{lang === 'ta' ? 'காலம்:' : 'Period:'}</b> {ex.period}
                        </div>
                        <div>
                          <b>{lang === 'ta' ? 'பொருள்:' : 'Material:'}</b> {ex.material}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {res && res.card_type === 'facility' && card?.facility_name && (
                  <div
                    className={`cguide-facility-badge ${card.navigable ? 'navigable' : 'info-only'}`}
                  >
                    {card.navigable
                      ? lang === 'ta'
                        ? '3D வளாகத்தில் வழிசெலுத்தக் கூடியது'
                        : 'Available as 3D Navigable Location'
                      : lang === 'ta'
                      ? 'தகவல் மட்டும் — 3D வழிசெலுத்தல் இடமல்ல'
                      : 'Visitor Information Only — Not Modeled for 3D Routing'}
                  </div>
                )}

                {res?.navigation && onNavigateToDestination && (
                  <div className="cguide-nav-bar">
                    <div className="cguide-nav-info">
                      <span>{lang === 'ta' ? 'உள் வழிசெலுத்தல்:' : 'Indoor Route Ready:'}</span>
                      <strong>{res.navigation.name}</strong>
                      {res.navigation.approx_distance_m !== null && (
                        <small> (~{res.navigation.approx_distance_m}m)</small>
                      )}
                    </div>
                    <button
                      type="button"
                      className="cguide-nav-btn"
                      onClick={() => onNavigateToDestination(res.navigation!.destination_id)}
                    >
                      {res.navigation.already_nearby
                        ? lang === 'ta'
                          ? 'அருகில் உள்ளீர்கள் • வழி காட்டு'
                          : 'Nearby • Show 3D Route'
                        : lang === 'ta'
                        ? '3D வழிசெலுத்தலைத் தொடங்கு'
                        : 'Start 3D Navigation'}
                    </button>
                  </div>
                )}

                {!isVisitor &&
                  (res?.citations?.length || (conv.speechOutputSupported && index > 0)) && (
                    <div className="cguide-bubble-foot">
                      <div className="cguide-citations">
                        {res?.citations?.slice(0, 2).map((cit, i) => (
                          <a key={i} href={cit.url} target="_blank" rel="noreferrer">
                            {cit.title}
                          </a>
                        ))}
                      </div>
                      {conv.speechOutputSupported && index > 0 && (
                        <button
                          type="button"
                          className="cguide-listen-btn"
                          onClick={() =>
                            conv.isSpeaking
                              ? conv.stopSpeaking()
                              : conv.speakText(text, lang)
                          }
                        >
                          {conv.isSpeaking
                            ? lang === 'ta'
                              ? 'நிறுத்து'
                              : 'Stop'
                            : lang === 'ta'
                            ? 'கேள்'
                            : 'Listen'}
                        </button>
                      )}
                    </div>
                  )}
              </div>
            </div>
          );
        })}

        {conv.isSending && (
          <div className="cguide-row assistant">
            <div className="cguide-mini-avatar" aria-hidden="true">
              MG
            </div>
            <div className="cguide-bubble assistant cguide-typing">
              <span />
              <span />
              <span />
            </div>
          </div>
        )}
        <div ref={threadEndRef} />
      </div>

      {conv.voiceNote && <div className="cguide-voice-note">{conv.voiceNote}</div>}

      <form
        className="cguide-composer"
        onSubmit={(e) => {
          e.preventDefault();
          const v = inputValue;
          setInputValue('');
          void conv.sendMessage(v);
        }}
      >
        <button
          type="button"
          className={`cguide-mic-btn ${conv.isListening ? 'listening' : ''}`}
          onClick={conv.toggleVoiceInput}
          title={
            conv.speechInputSupported
              ? lang === 'ta'
                ? 'குரல் மூலம் கேளுங்கள்'
                : 'Speak your question'
              : 'Voice input unavailable in this browser'
          }
          aria-label="Voice input"
        >
          {conv.isListening ? '●' : '🎤'}
        </button>

        <input
          type="text"
          className="cguide-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={
            lang === 'ta'
              ? 'காட்சியகங்கள், கலைப்பொருட்கள், வசதிகள் அல்லது வழி குறித்து இயல்பாகக் கேளுங்கள்...'
              : 'Ask anything about galleries, artifacts, facilities, or ask me to guide you...'
          }
        />

        <button
          type="submit"
          className="cguide-send-btn"
          disabled={conv.isSending || !inputValue.trim()}
        >
          {lang === 'ta' ? 'அனுப்பு' : 'Send'}
        </button>
      </form>
    </div>
  );
};
