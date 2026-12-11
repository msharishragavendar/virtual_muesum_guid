import React, { useState } from 'react';
import type { GuideLang } from '../../guide/guideTypes';
import type { CompanionAnimationState } from './companionState';

interface CompanionControlsProps {
  lang: GuideLang;
  animationState: CompanionAnimationState;
  expanded: boolean;
  bubbleOpen: boolean;
  isSending: boolean;
  isListening: boolean;
  autoSpeak: boolean;
  isSpeaking: boolean;
  speechInputSupported: boolean;
  onToggleExpand: () => void;
  onMinimizeCompanion: () => void;
  onToggleBubble: () => void;
  onToggleLang: () => void;
  onToggleAutoSpeak: () => void;
  onStopSpeaking: () => void;
  onToggleMic: () => void;
  onSendMessage: (text: string) => void;
  onDisableCompanion: () => void;
}

const ANIM_LABELS: Record<CompanionAnimationState, { en: string; ta: string }> = {
  idle: { en: 'Veda • Ready', ta: 'வேதா • தயார்' },
  welcome: { en: 'Welcome!', ta: 'நல்வரவு!' },
  listening: { en: 'Listening...', ta: 'கேட்கிறேன்...' },
  thinking: { en: 'Thinking...', ta: 'சிந்திக்கிறேன்...' },
  speaking: { en: 'Speaking', ta: 'பேசுகிறேன்' },
  explaining: { en: 'Explaining', ta: 'விளக்குகிறேன்' },
  navigation: { en: 'Guiding route', ta: 'வழிகாட்டுகிறேன்' },
  farewell: { en: 'Goodbye!', ta: 'வருகிறேன்!' },
};

export const CompanionControls: React.FC<CompanionControlsProps> = ({
  lang,
  animationState,
  expanded,
  bubbleOpen,
  isSending,
  isListening,
  autoSpeak,
  isSpeaking,
  speechInputSupported,
  onToggleExpand,
  onMinimizeCompanion,
  onToggleBubble,
  onToggleLang,
  onToggleAutoSpeak,
  onStopSpeaking,
  onToggleMic,
  onSendMessage,
  onDisableCompanion,
}) => {
  const [draft, setDraft] = useState('');
  const isTa = lang === 'ta';
  const stateLabel = isTa
    ? ANIM_LABELS[animationState].ta
    : ANIM_LABELS[animationState].en;

  return (
    <div className="cmp-controls-wrap">
      <div className="cmp-toolbar">
        <span className="cmp-state-badge">{stateLabel}</span>
        <div className="cmp-tool-btns">
          <button
            type="button"
            className="cmp-tool-btn"
            onClick={onToggleBubble}
            title={bubbleOpen ? 'Hide speech bubble' : 'Show speech bubble'}
          >
            {bubbleOpen ? '💬' : '💬+'}
          </button>
          <button
            type="button"
            className={`cmp-tool-btn ${autoSpeak || isSpeaking ? 'active' : ''}`}
            onClick={isSpeaking ? onStopSpeaking : onToggleAutoSpeak}
            title={
              isSpeaking
                ? 'Stop speaking'
                : autoSpeak
                ? 'Disable voice reply'
                : 'Enable voice reply'
            }
          >
            {isSpeaking ? '⏹' : autoSpeak ? '🔊' : '🔇'}
          </button>
          <button
            type="button"
            className="cmp-tool-btn"
            onClick={onToggleLang}
            title="Switch English / Tamil"
          >
            {isTa ? 'EN' : 'தமிழ்'}
          </button>
          <button
            type="button"
            className={`cmp-tool-btn ${expanded ? 'active' : ''}`}
            onClick={onToggleExpand}
            title={expanded ? 'Normal size' : 'Expand companion window'}
          >
            {expanded ? '↙' : '⤢'}
          </button>
          <button
            type="button"
            className="cmp-tool-btn"
            onClick={onMinimizeCompanion}
            title="Minimize to small avatar icon"
          >
            –
          </button>
          <button
            type="button"
            className="cmp-tool-btn cmp-close-btn"
            onClick={onDisableCompanion}
            title="Close / Disable Virtual Companion"
          >
            ✕
          </button>
        </div>
      </div>

      <form
        className="cmp-mini-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (!draft.trim() || isSending) return;
          const q = draft;
          setDraft('');
          onSendMessage(q);
        }}
      >
        <button
          type="button"
          className={`cmp-mini-mic ${isListening ? 'listening' : ''}`}
          onClick={onToggleMic}
          title={
            speechInputSupported
              ? isTa
                ? 'குரல் மூலம் கேளுங்கள்'
                : 'Speak to Veda'
              : 'Speech input unavailable in this browser'
          }
          aria-label="Voice input"
        >
          {isListening ? '●' : '🎤'}
        </button>
        <input
          type="text"
          className="cmp-mini-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={isTa ? 'வேதாவிடம் கேளுங்கள்...' : 'Ask Veda anything...'}
        />
        <button
          type="submit"
          className="cmp-mini-send"
          disabled={isSending || !draft.trim()}
          aria-label="Send message"
        >
          ➤
        </button>
      </form>
    </div>
  );
};
