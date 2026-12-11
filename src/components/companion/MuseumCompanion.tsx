import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import type { SharedConversationApi } from '../../guide/useMuseumConversation';
import type { CanonicalExhibit } from '../../guide/guideTypes';
import { loadCanonicalKnowledgeBase } from '../../guide/guideEngine';
import type { PathResult, TurnGuidance } from '../../navigation/pathfinding';
import { NavDestination } from '../../navigation/navigationGraph';
import { CompanionCharacter } from './CompanionCharacter';
import {
  buildGalleryArrivalMessage,
  CompanionAnimationState,
  computeRelativeRouteBearing,
  findClosestCanonicalExhibit,
  resolveCompanionAnimationState,
} from './companionState';
import {
  CompanionSpeechBubble,
  ContextualPromptBanner,
} from './CompanionSpeechBubble';
import { CompanionControls } from './CompanionControls';

interface MuseumCompanionProps {
  enabled: boolean;
  isFarewell: boolean;
  walkthroughActive: boolean;
  anyModalOpen: boolean;
  currentZone: string;
  visitorPose: { x: number; y: number; z: number; headingX?: number; headingZ?: number };
  isNavigating: boolean;
  selectedDestination: NavDestination | null;
  activePath: PathResult | null;
  guidance: TurnGuidance | null;
  conversation: SharedConversationApi;
  onNavigateToDestination: (destId: string) => void;
  onOpenFullGuide: () => void;
  onDisableCompanion: () => void;
}

/** Keeps companion camera targeted strictly at character chest center [0, 0.02, 0]. */
function CompanionCameraRig() {
  const { camera } = useThree();
  useEffect(() => {
    camera.lookAt(0, 0.02, 0);
  }, [camera]);
  return null;
}

export const MuseumCompanion: React.FC<MuseumCompanionProps> = ({
  enabled,
  isFarewell,
  walkthroughActive,
  anyModalOpen,
  currentZone,
  visitorPose,
  isNavigating,
  selectedDestination,
  activePath,
  guidance,
  conversation,
  onNavigateToDestination,
  onOpenFullGuide,
  onDisableCompanion,
}) => {
  const [minimized, setMinimized] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(true);
  const [welcomePulse, setWelcomePulse] = useState(false);
  const [contextualPrompt, setContextualPrompt] =
    useState<ContextualPromptBanner | null>(null);
  const [kbExhibits, setKbExhibits] = useState<CanonicalExhibit[]>([]);

  const lastZoneRef = useRef<string>(currentZone);
  const prevNavRef = useRef<boolean>(isNavigating);
  const promptedExhibitsRef = useRef<Set<string>>(new Set());
  const lastActivityMsRef = useRef<number>(Date.now());
  const idleOfferedRef = useRef<boolean>(false);
  const prevPosRef = useRef({ x: visitorPose.x, z: visitorPose.z });
  const prevTurnIdRef = useRef<string>(conversation.latestAssistantTurn.id);

  useEffect(() => {
    void loadCanonicalKnowledgeBase()
      .then((kb) => setKbExhibits(kb.exhibits))
      .catch(() => {});
  }, []);

  // Welcome wave & short greeting speech when companion is activated
  useEffect(() => {
    if (!enabled) return;
    setMinimized(false);
    setWelcomePulse(true);
    setBubbleOpen(true);
    setContextualPrompt(null);
    const t = window.setTimeout(() => setWelcomePulse(false), 3200);
    if (conversation.autoSpeak && conversation.messages.length === 1) {
      const greeting =
        conversation.lang === 'ta'
          ? 'வணக்கம்! நான் வேதா, உங்கள் அருங்காட்சியக வழிகாட்டி. எந்தக் காட்சியகம் அல்லது சிற்பம் குறித்தும் கேட்கலாம்!'
          : "Hi! I'm Veda, your virtual museum guide. Ask me about any gallery, sculpture, or route!";
      conversation.speakText(greeting, conversation.lang);
    }
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  useEffect(() => {
    if (conversation.latestAssistantTurn.id !== prevTurnIdRef.current) {
      prevTurnIdRef.current = conversation.latestAssistantTurn.id;
      setContextualPrompt(null);
      setBubbleOpen(true);
      lastActivityMsRef.current = Date.now();
      idleOfferedRef.current = false;
    }
  }, [conversation.latestAssistantTurn.id]);

  useEffect(() => {
    const dx = visitorPose.x - prevPosRef.current.x;
    const dz = visitorPose.z - prevPosRef.current.z;
    if (dx * dx + dz * dz > 0.08) {
      prevPosRef.current = { x: visitorPose.x, z: visitorPose.z };
      lastActivityMsRef.current = Date.now();
      idleOfferedRef.current = false;
    }
  }, [visitorPose.x, visitorPose.z]);

  useEffect(() => {
    if (!enabled || isFarewell) return;
    if (currentZone && currentZone !== lastZoneRef.current) {
      lastZoneRef.current = currentZone;
      if (!conversation.isSpeaking && !conversation.isSending && !isNavigating) {
        const msg = buildGalleryArrivalMessage(currentZone, conversation.lang);
        setContextualPrompt({
          id: `zone-${currentZone}`,
          textEn: msg.en,
          textTa: msg.ta,
          acceptPrompt: msg.askPrompt,
        });
        setBubbleOpen(true);
      }
    }
  }, [
    enabled,
    isFarewell,
    currentZone,
    conversation.isSpeaking,
    conversation.isSending,
    conversation.lang,
    isNavigating,
  ]);

  useEffect(() => {
    if (!enabled || isFarewell) {
      prevNavRef.current = isNavigating;
      return;
    }
    if (isNavigating && !prevNavRef.current && selectedDestination) {
      const textEn = `Follow the highlighted route. I'll help you reach ${selectedDestination.name}.`;
      const textTa = `ஒளிரும் பாதையைப் பின்தொடரவும். ${selectedDestination.name} பகுதியை அடைய உதவுகிறேன்.`;
      setContextualPrompt({
        id: `nav-${selectedDestination.id}`,
        textEn,
        textTa,
      });
      setBubbleOpen(true);
      if (conversation.autoSpeak && !conversation.isSpeaking) {
        conversation.speakText(conversation.lang === 'ta' ? textTa : textEn, conversation.lang);
      }
    }
    prevNavRef.current = isNavigating;
  }, [enabled, isFarewell, isNavigating, selectedDestination, conversation]);

  useEffect(() => {
    if (
      !enabled ||
      isFarewell ||
      !kbExhibits.length ||
      conversation.isSpeaking ||
      conversation.isSending ||
      isNavigating
    ) {
      return;
    }
    const timer = window.setTimeout(() => {
      const hit = findClosestCanonicalExhibit(kbExhibits, visitorPose, 3.8);
      if (hit && !promptedExhibitsRef.current.has(hit.exhibit.exhibit_id)) {
        promptedExhibitsRef.current.add(hit.exhibit.exhibit_id);
        const ex = hit.exhibit;
        setContextualPrompt({
          id: `prox-${ex.exhibit_id}`,
          textEn: `You're near ${ex.exhibit_name} (~${hit.distance}m). Would you like me to explain it?`,
          textTa: `${ex.exhibit_name_ta} அருகில் உள்ளீர்கள். இதைப் பற்றி விளக்கட்டுமா?`,
          acceptPrompt:
            conversation.lang === 'ta'
              ? `${ex.exhibit_name_ta} பற்றி கூறுங்கள்.`
              : `Tell me about ${ex.exhibit_name}.`,
        });
        setBubbleOpen(true);
      }
    }, 1400);
    return () => window.clearTimeout(timer);
  }, [
    enabled,
    isFarewell,
    kbExhibits,
    visitorPose,
    conversation.isSpeaking,
    conversation.isSending,
    conversation.lang,
    isNavigating,
  ]);

  useEffect(() => {
    if (!enabled || isFarewell) return;
    const iv = window.setInterval(() => {
      if (
        !idleOfferedRef.current &&
        !conversation.isSpeaking &&
        !conversation.isSending &&
        !isNavigating &&
        !anyModalOpen &&
        Date.now() - lastActivityMsRef.current >= 45000
      ) {
        idleOfferedRef.current = true;
        setContextualPrompt({
          id: `idle-${Date.now()}`,
          textEn: 'Would you like recommendations on what galleries or sculptures to visit next?',
          textTa: 'அடுத்து எந்தக் காட்சியகம் அல்லது சிற்பத்தைப் பார்க்கலாம் எனப் பரிந்துரைக்கட்டுமா?',
          acceptPrompt:
            conversation.lang === 'ta'
              ? 'என் தற்போதைய இடத்திற்கு அருகில் உள்ள காட்சிகள் எவை?'
              : 'Show me exhibits near my current location.',
        });
        setBubbleOpen(true);
      }
    }, 8000);
    return () => window.clearInterval(iv);
  }, [
    enabled,
    isFarewell,
    conversation.isSpeaking,
    conversation.isSending,
    conversation.lang,
    isNavigating,
    anyModalOpen,
  ]);

  const animState: CompanionAnimationState = useMemo(
    () =>
      resolveCompanionAnimationState({
        isFarewell,
        isWelcome: welcomePulse,
        isListening: conversation.isListening,
        isSending: conversation.isSending,
        isSpeaking: conversation.isSpeaking,
        isNavigating,
        latestIntent: conversation.latestAssistantTurn.response?.intent,
        hasBubbleContent: bubbleOpen && !contextualPrompt,
      }),
    [
      isFarewell,
      welcomePulse,
      conversation.isListening,
      conversation.isSending,
      conversation.isSpeaking,
      isNavigating,
      conversation.latestAssistantTurn.response?.intent,
      bubbleOpen,
      contextualPrompt,
    ],
  );

  const routeBearingRad = useMemo(() => {
    const wp =
      activePath?.reachable && guidance
        ? activePath.waypoints[guidance.nextWaypointIndex] ||
          activePath.waypoints[activePath.waypoints.length - 1]
        : null;
    const coords: [number, number, number] | null | undefined = wp
      ? [wp.x, wp.y, wp.z]
      : conversation.latestAssistantTurn.response?.navigation?.coordinates ||
        selectedDestination?.coordinates;
    return computeRelativeRouteBearing(visitorPose, coords);
  }, [
    activePath,
    guidance,
    conversation.latestAssistantTurn.response?.navigation?.coordinates,
    selectedDestination?.coordinates,
    visitorPose,
  ]);

  if ((!enabled && !isFarewell) || !walkthroughActive) return null;

  // Minimized pill avatar retains easy 1-click reopen without running idle WebGL loop
  if (minimized && !isFarewell) {
    return (
      <div
        className={`cmp-minimized-dock ${anyModalOpen ? 'under-modal' : ''}`}
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="cmp-restore-pill"
          onClick={() => setMinimized(false)}
          title="Restore Veda 3D Virtual Museum Guide"
        >
          <span className="cmp-restore-avatar" aria-hidden="true">
            V
          </span>
          <span>
            {conversation.lang === 'ta' ? 'வேதா வழிகாட்டி' : 'Veda Guide'}
          </span>
        </button>
        <button
          type="button"
          className="cmp-restore-close"
          onClick={onDisableCompanion}
          title="Close Companion"
          aria-label="Close Companion"
        >
          ✕
        </button>
      </div>
    );
  }

  return (
    <aside
      className={`cmp-dock ${expanded ? 'expanded' : ''} ${anyModalOpen ? 'under-modal' : ''}`}
      aria-label="3D Virtual Museum Companion"
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
    >
      <CompanionSpeechBubble
        lang={conversation.lang}
        visible={bubbleOpen}
        expanded={expanded}
        isSending={conversation.isSending}
        isListening={conversation.isListening}
        isSpeaking={conversation.isSpeaking}
        turn={conversation.latestAssistantTurn}
        contextualPrompt={contextualPrompt}
        onDismissContextualPrompt={() => setContextualPrompt(null)}
        onAcceptContextualPrompt={(prompt) => {
          setContextualPrompt(null);
          void conversation.sendMessage(prompt);
        }}
        onNavigate={onNavigateToDestination}
        onStopSpeaking={conversation.stopSpeaking}
        onSpeakCurrent={(text) => conversation.speakText(text, conversation.lang)}
        onOpenFullGuide={onOpenFullGuide}
        onHideBubble={() => setBubbleOpen(false)}
      />

      <div className="cmp-stage-card">
        <div
          className="cmp-canvas-box"
          onClick={() => setBubbleOpen((v) => !v)}
          title="Click Veda to toggle speech card"
        >
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.06, 2.9], fov: 38, near: 0.1, far: 25 }}
            gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          >
            <CompanionCameraRig />
            {/* Studio-grade 3-point + hemisphere museum companion lighting */}
            <ambientLight intensity={0.75} />
            <hemisphereLight args={['#dff8f6', '#2a3d4d', 1.1]} />
            <directionalLight position={[1.8, 2.4, 3.8]} intensity={2.0} color="#fff9ef" />
            <directionalLight position={[-2.2, 0.9, 3.0]} intensity={1.05} color="#d9f4f2" />
            <directionalLight position={[-0.6, 2.2, -3.2]} intensity={1.35} color="#72ece2" />

            <CompanionCharacter
              animationState={animState}
              mouthLevelRef={conversation.speechMouthLevelRef}
              routeBearingRad={routeBearingRad}
              paused={anyModalOpen && !isFarewell}
            />
          </Canvas>
        </div>

        <CompanionControls
          lang={conversation.lang}
          animationState={animState}
          expanded={expanded}
          bubbleOpen={bubbleOpen}
          isSending={conversation.isSending}
          isListening={conversation.isListening}
          autoSpeak={conversation.autoSpeak}
          isSpeaking={conversation.isSpeaking}
          speechInputSupported={conversation.speechInputSupported}
          onToggleExpand={() => {
            setExpanded((v) => !v);
            setBubbleOpen(true);
          }}
          onMinimizeCompanion={() => setMinimized(true)}
          onToggleBubble={() => setBubbleOpen((v) => !v)}
          onToggleLang={() =>
            conversation.setLang(conversation.lang === 'en' ? 'ta' : 'en')
          }
          onToggleAutoSpeak={() => conversation.setAutoSpeak((v) => !v)}
          onStopSpeaking={conversation.stopSpeaking}
          onToggleMic={conversation.toggleVoiceInput}
          onSendMessage={(txt) => {
            setContextualPrompt(null);
            setBubbleOpen(true);
            void conversation.sendMessage(txt);
          }}
          onDisableCompanion={onDisableCompanion}
        />
      </div>
    </aside>
  );
};
