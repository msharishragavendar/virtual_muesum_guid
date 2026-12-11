import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ConversationSessionState,
  GuideLang,
  GuideQueryResponse,
  SpatialVisitorContext,
} from './guideTypes';
import {
  checkRagBackendHealth,
  createInitialSession,
  mapZoneLabelToGalleryId,
  sendConversationalTurn,
} from './guideEngine';

export interface ConversationTurn {
  id: string;
  role: 'visitor' | 'assistant';
  textEn: string;
  textTa: string;
  response?: GuideQueryResponse;
}

export const INITIAL_WELCOME_TURN: ConversationTurn = {
  id: 'welcome-turn',
  role: 'assistant',
  textEn:
    "Welcome to the Government Museum virtual experience!\n\n" +
    "I'm your virtual museum guide. I can help you discover galleries, learn about historical artifacts, " +
    "explore cultural heritage, find visitor facilities and navigate through the museum.\n\n" +
    'What would you like to explore today?',
  textTa:
    'அரசு அருங்காட்சியக மெய்நிகர் அனுபவத்திற்கு நல்வரவு!\n\n' +
    'நான் உங்கள் மெய்நிகர் அருங்காட்சியக வழிகாட்டி. காட்சியகங்களைக் கண்டறியவும், வரலாற்றுக் கலைப்பொருட்களைப் பற்றி அறியவும், ' +
    'பண்பாட்டு மரபை ஆராயவும், வசதிகளைக் கண்டறிந்து வழிசெலுத்தவும் உதவுவேன்.\n\n' +
    'இன்று நீங்கள் எதை ஆராய விரும்புகிறீர்கள்?',
};

interface SpeechEngine {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export interface SharedConversationApi {
  lang: GuideLang;
  setLang: (lang: GuideLang) => void;
  messages: ConversationTurn[];
  latestAssistantTurn: ConversationTurn;
  session: ConversationSessionState;
  isSending: boolean;
  backendOnline: boolean | null;
  autoSpeak: boolean;
  setAutoSpeak: React.Dispatch<React.SetStateAction<boolean>>;
  isSpeaking: boolean;
  /** Real-time normalized 0..1 envelope pulsed on speech boundaries for 3D lip-sync */
  speechMouthLevelRef: React.MutableRefObject<number>;
  isListening: boolean;
  voiceNote: string | null;
  speechInputSupported: boolean;
  speechOutputSupported: boolean;
  sendMessage: (rawText: string) => Promise<void>;
  speakText: (text: string, speakLang: GuideLang) => void;
  stopSpeaking: () => void;
  toggleVoiceInput: () => void;
  resetConversation: () => void;
  pushContextualHint: (textEn: string, textTa: string) => void;
}

export function useMuseumConversation(
  spatialInput: Omit<SpatialVisitorContext, 'language'>,
  companionActive: boolean,
): SharedConversationApi {
  const [lang, setLang] = useState<GuideLang>('en');
  const [messages, setMessages] = useState<ConversationTurn[]>([INITIAL_WELCOME_TURN]);
  const [session, setSession] = useState<ConversationSessionState>(() => createInitialSession('en'));
  const [isSending, setIsSending] = useState(false);
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null);
  const [autoSpeak, setAutoSpeak] = useState<boolean>(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);

  const speechMouthLevelRef = useRef<number>(0);
  const mouthPulseTimerRef = useRef<number | null>(null);
  const recognitionRef = useRef<SpeechEngine | null>(null);

  const speechInputSupported = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const w = window as unknown as {
      SpeechRecognition?: unknown;
      webkitSpeechRecognition?: unknown;
    };
    return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
  }, []);

  const speechOutputSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    let alive = true;
    void checkRagBackendHealth().then((ok) => {
      if (alive) setBackendOnline(ok);
    });
    return () => {
      alive = false;
      if (mouthPulseTimerRef.current) window.clearInterval(mouthPulseTimerRef.current);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      recognitionRef.current?.stop();
    };
  }, []);

  const spatialContext: SpatialVisitorContext = useMemo(
    () => ({
      ...spatialInput,
      currentGalleryId:
        spatialInput.currentGalleryId ||
        mapZoneLabelToGalleryId(spatialInput.currentZoneLabel || 'Main Gallery'),
      language: lang,
    }),
    [spatialInput, lang],
  );

  const clearSpeechPulse = useCallback(() => {
    if (mouthPulseTimerRef.current) {
      window.clearInterval(mouthPulseTimerRef.current);
      mouthPulseTimerRef.current = null;
    }
    speechMouthLevelRef.current = 0;
  }, []);

  const stopSpeaking = useCallback(() => {
    if (speechOutputSupported) {
      window.speechSynthesis.cancel();
    }
    clearSpeechPulse();
    setIsSpeaking(false);
  }, [speechOutputSupported, clearSpeechPulse]);

  const speakText = useCallback(
    (text: string, speakLang: GuideLang) => {
      if (!speechOutputSupported || !text.trim()) return;
      window.speechSynthesis.cancel();
      clearSpeechPulse();

      const cleanForSpeech = text.replace(/https?:\/\/\S+/g, 'the official website');
      const utter = new SpeechSynthesisUtterance(cleanForSpeech);
      utter.lang = speakLang === 'ta' ? 'ta-IN' : 'en-IN';
      utter.rate = 0.98;

      const voices = window.speechSynthesis.getVoices?.() || [];
      const prefix = speakLang === 'ta' ? 'ta' : 'en';
      const preferred =
        voices.find((v) => v.lang.toLowerCase().startsWith(`${prefix}-in`)) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
      if (preferred) utter.voice = preferred;

      let beat = 0;
      utter.onstart = () => {
        setIsSpeaking(true);
        speechMouthLevelRef.current = 0.72;
        mouthPulseTimerRef.current = window.setInterval(() => {
          beat += 0.35;
          speechMouthLevelRef.current =
            0.35 + 0.55 * Math.abs(Math.sin(beat) * Math.cos(beat * 0.63));
        }, 70);
      };
      utter.onboundary = () => {
        speechMouthLevelRef.current = 0.95;
      };
      utter.onend = () => {
        clearSpeechPulse();
        setIsSpeaking(false);
      };
      utter.onerror = () => {
        clearSpeechPulse();
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utter);
    },
    [speechOutputSupported, clearSpeechPulse],
  );

  const sendMessage = useCallback(
    async (rawText: string) => {
      const cleaned = rawText.trim();
      if (!cleaned || isSending) return;

      const userTurn: ConversationTurn = {
        id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        role: 'visitor',
        textEn: cleaned,
        textTa: cleaned,
      };
      setMessages((prev) => [...prev, userTurn]);
      setIsSending(true);
      setVoiceNote(null);

      try {
        const { response, nextSession } = await sendConversationalTurn(
          cleaned,
          spatialContext,
          session,
        );
        setSession(nextSession);
        setBackendOnline(response.backend_used === 'fastapi-faiss');

        const botTurn: ConversationTurn = {
          id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role: 'assistant',
          textEn: response.answer_en,
          textTa: response.answer_ta,
          response,
        };
        setMessages((prev) => [...prev, botTurn]);

        if (autoSpeak && companionActive) {
          speakText(lang === 'ta' ? response.answer_ta : response.answer_en, lang);
        } else if (autoSpeak && !companionActive) {
          speakText(lang === 'ta' ? response.answer_ta : response.answer_en, lang);
        }
      } finally {
        setIsSending(false);
      }
    },
    [isSending, spatialContext, session, autoSpeak, companionActive, speakText, lang],
  );

  const toggleVoiceInput = useCallback(() => {
    if (!speechInputSupported) {
      setVoiceNote(
        lang === 'ta'
          ? 'இந்த உலாவியில் குரல் உள்ளீடு ஆதரிக்கப்படவில்லை.'
          : 'Speech recognition is not supported in this browser; please type below.',
      );
      return;
    }
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechEngine;
      webkitSpeechRecognition?: new () => SpeechEngine;
    };
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) return;
    stopSpeaking();
    const rec = new Ctor();
    rec.lang = lang === 'ta' ? 'ta-IN' : 'en-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (ev) => {
      const spoken = ev.results?.[0]?.[0]?.transcript?.trim();
      setIsListening(false);
      if (spoken) {
        void sendMessage(spoken);
      }
    };
    rec.onerror = () => {
      setIsListening(false);
      setVoiceNote(
        lang === 'ta'
          ? 'குரல் பதிவில் பிழை ஏற்பட்டது. தட்டச்சு செய்து கேளுங்கள்.'
          : 'Could not capture voice clearly. You can type directly below.',
      );
    };
    rec.onend = () => setIsListening(false);
    recognitionRef.current = rec;
    setVoiceNote(null);
    setIsListening(true);
    rec.start();
  }, [speechInputSupported, isListening, lang, stopSpeaking, sendMessage]);

  const resetConversation = useCallback(() => {
    stopSpeaking();
    setSession(createInitialSession(lang));
    setMessages([INITIAL_WELCOME_TURN]);
    setVoiceNote(null);
  }, [stopSpeaking, lang]);

  const pushContextualHint = useCallback((textEn: string, textTa: string) => {
    setMessages((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.textEn === textEn) return prev;
      return [
        ...prev,
        {
          id: `ctx-${Date.now()}`,
          role: 'assistant',
          textEn,
          textTa,
        },
      ];
    });
  }, []);

  const latestAssistantTurn = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role === 'assistant') return messages[i];
    }
    return INITIAL_WELCOME_TURN;
  }, [messages]);

  return {
    lang,
    setLang,
    messages,
    latestAssistantTurn,
    session,
    isSending,
    backendOnline,
    autoSpeak,
    setAutoSpeak,
    isSpeaking,
    speechMouthLevelRef,
    isListening,
    voiceNote,
    speechInputSupported,
    speechOutputSupported,
    sendMessage,
    speakText,
    stopSpeaking,
    toggleVoiceInput,
    resetConversation,
    pushContextualHint,
  };
}
