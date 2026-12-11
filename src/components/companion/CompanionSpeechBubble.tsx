import React, { useState } from 'react';
import type { ConversationTurn } from '../../guide/useMuseumConversation';
import type { GuideLang } from '../../guide/guideTypes';

export interface ContextualPromptBanner {
  id: string;
  textEn: string;
  textTa: string;
  acceptPrompt?: string;
}

interface CompanionSpeechBubbleProps {
  lang: GuideLang;
  visible: boolean;
  expanded: boolean;
  isSending: boolean;
  isListening: boolean;
  isSpeaking: boolean;
  turn: ConversationTurn;
  contextualPrompt: ContextualPromptBanner | null;
  onDismissContextualPrompt: () => void;
  onAcceptContextualPrompt: (prompt: string) => void;
  onNavigate?: (destId: string) => void;
  onStopSpeaking: () => void;
  onSpeakCurrent: (text: string) => void;
  onOpenFullGuide: () => void;
  onHideBubble: () => void;
}

const COMPACT_WELCOME_EN =
  "Hi! I'm Veda, your museum guide. Ask me about any gallery, artifact, facility, or route!";
const COMPACT_WELCOME_TA =
  'வணக்கம்! நான் வேதா, உங்கள் அருங்காட்சியக வழிகாட்டி. காட்சியகம், சிற்பம் அல்லது வழி குறித்துக் கேளுங்கள்!';

export const CompanionSpeechBubble: React.FC<CompanionSpeechBubbleProps> = ({
  lang,
  visible,
  expanded,
  isSending,
  isListening,
  isSpeaking,
  turn,
  contextualPrompt,
  onDismissContextualPrompt,
  onAcceptContextualPrompt,
  onNavigate,
  onStopSpeaking,
  onSpeakCurrent,
  onOpenFullGuide,
  onHideBubble,
}) => {
  const [showFullInline, setShowFullInline] = useState(false);

  if (!visible) return null;

  const isTa = lang === 'ta';
  const rawMainText = contextualPrompt
    ? isTa
      ? contextualPrompt.textTa
      : contextualPrompt.textEn
    : turn.id === 'welcome-turn' && !expanded
    ? isTa
      ? COMPACT_WELCOME_TA
      : COMPACT_WELCOME_EN
    : isTa
    ? turn.textTa
    : turn.textEn;

  const isLong = !contextualPrompt && rawMainText.length > 210 && !showFullInline && !expanded;
  const displayText = isLong ? `${rawMainText.slice(0, 195).trim()}…` : rawMainText;

  const res = contextualPrompt ? undefined : turn.response;
  const thumb = expanded ? res?.card_data?.artifact?.image_reference : undefined;
  const navTarget = res?.navigation;

  return (
    <div
      className={`cmp-bubble ${expanded ? 'expanded' : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className="cmp-bubble-head">
        <span className="cmp-bubble-name">
          {isTa ? 'வேதா • வழிகாட்டி' : 'Veda • Museum Guide'}
        </span>
        <div className="cmp-bubble-head-btns">
          <button
            type="button"
            className="cmp-icon-btn"
            onClick={onOpenFullGuide}
            title={isTa ? 'முழு உரையாடலைத் திற' : 'Open full chat panel'}
          >
            {isTa ? 'முழு அரட்டை' : 'Full Chat'}
          </button>
          <button
            type="button"
            className="cmp-icon-btn"
            onClick={onHideBubble}
            title={isTa ? 'உரையை மறை' : 'Hide speech bubble'}
          >
            –
          </button>
        </div>
      </div>

      {isSending ? (
        <p className="cmp-bubble-text cmp-muted">
          {isTa ? 'அருங்காட்சியகத் தகவல்களைத் தேடுகிறேன்...' : 'Checking the museum archive...'}
        </p>
      ) : isListening ? (
        <p className="cmp-bubble-text cmp-listening-txt">
          {isTa ? 'கேட்டுக்கொண்டிருக்கிறேன்... பேசுங்கள்.' : 'Listening to you... go ahead.'}
        </p>
      ) : (
        <>
          {thumb && (
            <img
              src={thumb}
              alt={res?.card_data?.artifact?.title || 'Exhibit preview'}
              className="cmp-bubble-thumb"
              loading="lazy"
            />
          )}
          <p className="cmp-bubble-text">{displayText}</p>
          {isLong && (
            <button
              type="button"
              className="cmp-read-more-link"
              onClick={() => setShowFullInline(true)}
            >
              {isTa ? 'மேலும் படிக்க...' : 'Read full response...'}
            </button>
          )}
          {showFullInline && rawMainText.length > 210 && (
            <button
              type="button"
              className="cmp-read-more-link"
              onClick={() => setShowFullInline(false)}
            >
              {isTa ? 'சுருக்கு' : 'Show less'}
            </button>
          )}
        </>
      )}

      {contextualPrompt && (
        <div className="cmp-bubble-actions">
          {contextualPrompt.acceptPrompt && (
            <button
              type="button"
              className="cmp-act-primary"
              onClick={() => onAcceptContextualPrompt(contextualPrompt.acceptPrompt!)}
            >
              {isTa ? 'ஆம், விளக்குங்கள்' : 'Yes, tell me'}
            </button>
          )}
          <button
            type="button"
            className="cmp-act-secondary"
            onClick={onDismissContextualPrompt}
          >
            {isTa ? 'பின்னர்' : 'Dismiss'}
          </button>
        </div>
      )}

      {!contextualPrompt && !isSending && (
        <div className="cmp-bubble-actions">
          {navTarget && onNavigate && (
            <button
              type="button"
              className="cmp-act-primary"
              onClick={() => onNavigate(navTarget.destination_id)}
            >
              {isTa ? `வழி காட்டு (${navTarget.name})` : `Guide to ${navTarget.name}`}
            </button>
          )}
          {turn.id !== 'welcome-turn' && (
            <button
              type="button"
              className="cmp-act-secondary"
              onClick={() => (isSpeaking ? onStopSpeaking() : onSpeakCurrent(rawMainText))}
            >
              {isSpeaking ? (isTa ? 'நிறுத்து' : 'Stop Voice') : isTa ? 'கேள்' : 'Read Aloud'}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
