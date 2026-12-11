import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import * as THREE from 'three';
import { Museum } from './components/Museum';
import { LookMode, PlayerControls } from './components/PlayerControls';
import { LoadingScreen } from './components/LoadingScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
import { NavigationPanel } from './components/NavigationPanel';
import { Crosshair } from './components/Crosshair';
import { ErrorBoundary } from './components/ErrorBoundary';
import { RouteVisualizer3D } from './components/RouteVisualizer3D';
import { NaturalHistoryExhibitModal } from './components/NaturalHistoryExhibitModal';
import { NationalArtExhibitModal } from './components/NationalArtExhibitModal';
import type { DigitalZoneId } from './components/DigitalExperienceGallery';
import { DigitalExperienceModal } from './components/DigitalExperienceModal';
import { MuseumFacilityDirectory } from './components/MuseumFacilityDirectory';
import { MuseumFacilityModal } from './components/MuseumFacilityModal';
import { ArchaeologyCulturalExhibitModal } from './components/ArchaeologyCulturalExhibitModal';
import { mapZoneLabelToGalleryId } from './guide/guideEngine';
import { useMuseumConversation } from './guide/useMuseumConversation';
import {
  readCompanionEnabledPreference,
  writeCompanionEnabledPreference,
} from './components/companion/companionState';

const MuseumCompanion = lazy(() =>
  import('./components/companion/MuseumCompanion').then((m) => ({
    default: m.MuseumCompanion,
  })),
);
import type { VisitorPose } from './components/MuseumMap2D';
import { MuseumCollisionSystem } from './utils/collisionSystem';
import { MUSEUM_CONFIG, SpawnPoint } from './utils/museumConfig';
import { NAV_DESTINATIONS, NavDestination } from './navigation/navigationGraph';
import {
  evaluateTurnByTurnGuidance,
  museumNavGraph,
  PathResult,
  TurnGuidance,
} from './navigation/pathfinding';
import './App.css';

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function App() {
  const webglSupported = useMemo(() => checkWebGLSupport(), []);

  const [collisionSystem, setCollisionSystem] =
    useState<MuseumCollisionSystem | null>(null);
  const [modelReady, setModelReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [contextLost, setContextLost] = useState(false);

  const [walkthroughActive, setWalkthroughActive] = useState(false);
  const [lookMode, setLookMode] = useState<LookMode>('pointer-lock');
  const [isLocked, setIsLocked] = useState(false);
  const [lockRequestNonce, setLockRequestNonce] = useState(0);
  const [pointerLockWarning, setPointerLockWarning] = useState<string | null>(
    null
  );
  const [currentZone, setCurrentZone] = useState<string>(
    MUSEUM_CONFIG.initialSpawn.label
  );
  const [spawnRequest, setSpawnRequest] = useState<{
    point: SpawnPoint;
    nonce: number;
  } | null>(null);

  // Indoor Navigation State
  const [visitorPose, setVisitorPose] = useState<VisitorPose>(() => ({
    x: MUSEUM_CONFIG.initialSpawn.position[0],
    y: MUSEUM_CONFIG.initialSpawn.position[1],
    z: MUSEUM_CONFIG.initialSpawn.position[2],
    headingX: 0,
    headingZ: -1,
  }));
  const [navOpen, setNavOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] =
    useState<NavDestination | null>(null);
  const [activePath, setActivePath] = useState<PathResult | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);
  const [guidance, setGuidance] = useState<TurnGuidance | null>(null);
  const [activeNhExhibitId, setActiveNhExhibitId] = useState<string | null>(null);
  const [activeNagExhibitId, setActiveNagExhibitId] = useState<string | null>(null);
  const [activeDigZone, setActiveDigZone] = useState<DigitalZoneId | null>(null);
  const [activeFacilityId, setActiveFacilityId] = useState<string | null>(null);
  const [facilityDirectoryOpen, setFacilityDirectoryOpen] = useState(false);
  const [activeArchCult2DExhibitId, setActiveArchCult2DExhibitId] = useState<string | null>(null);
  const [focusedExhibitId, setFocusedExhibitId] = useState<string | null>(null);
  const [visitedExhibitIds, setVisitedExhibitIds] = useState<string[]>([]);
  const [pendingAiPrompt, setPendingAiPrompt] = useState<string | null>(null);
  const [companionEnabled, setCompanionEnabled] = useState<boolean>(() =>
    readCompanionEnabledPreference(),
  );
  const [companionFarewell, setCompanionFarewell] = useState(false);
  const farewellTimerRef = useRef<number | null>(null);

  const sharedConversation = useMuseumConversation(
    useMemo(
      () => ({
        currentZoneLabel: currentZone,
        currentGalleryId: mapZoneLabelToGalleryId(currentZone),
        visitorPose,
        selectedExhibitId: focusedExhibitId,
        selectedDestinationId: selectedDestination?.id ?? null,
        isNavigating,
        remainingDistanceMeters: guidance?.remainingDistance ?? null,
        visitedExhibitIds,
      }),
      [
        currentZone,
        visitorPose,
        focusedExhibitId,
        selectedDestination?.id,
        isNavigating,
        guidance?.remainingDistance,
        visitedExhibitIds,
      ],
    ),
    companionEnabled,
  );

  const handleToggleCompanion = useCallback(() => {
    if (farewellTimerRef.current) {
      window.clearTimeout(farewellTimerRef.current);
      farewellTimerRef.current = null;
    }
    if (companionEnabled) {
      sharedConversation.stopSpeaking();
      setCompanionFarewell(true);
      setCompanionEnabled(false);
      writeCompanionEnabledPreference(false);
      farewellTimerRef.current = window.setTimeout(() => {
        setCompanionFarewell(false);
        farewellTimerRef.current = null;
      }, 1100);
    } else {
      setCompanionFarewell(false);
      setCompanionEnabled(true);
      writeCompanionEnabledPreference(true);
    }
  }, [companionEnabled, sharedConversation]);

  useEffect(() => {
    return () => {
      if (farewellTimerRef.current) window.clearTimeout(farewellTimerRef.current);
    };
  }, []);

  const trackExhibitFocus = useCallback((id: string | null | undefined) => {
    if (!id) return;
    setFocusedExhibitId(id);
    setVisitedExhibitIds((prev) => (prev.includes(id) ? prev : [id, ...prev].slice(0, 20)));
  }, []);
  const nextWaypointIndexRef = useRef(1);

  const handleCollisionReady = useCallback((system: MuseumCollisionSystem) => {
    setCollisionSystem(system);
  }, []);

  const handleModelLoaded = useCallback(() => {
    setModelReady(true);
    setLoadError(null);
  }, []);

  const handleStartExploring = useCallback(() => {
    setLookMode('pointer-lock');
    setWalkthroughActive(true);
    setPointerLockWarning(null);
    setLockRequestNonce((n) => n + 1);
  }, []);

  const handleStartFreeCursor = useCallback(() => {
    setLookMode('free-cursor');
    setWalkthroughActive(true);
    setPointerLockWarning(null);
  }, []);

  const handleToggleLookMode = useCallback(() => {
    setLookMode((prev) => {
      const next: LookMode = prev === 'pointer-lock' ? 'free-cursor' : 'pointer-lock';
      setPointerLockWarning(null);
      if (next === 'pointer-lock') {
        setLockRequestNonce((n) => n + 1);
      } else if (document.pointerLockElement) {
        document.exitPointerLock();
      }
      return next;
    });
  }, []);

  const handleLockChange = useCallback((locked: boolean) => {
    setIsLocked(locked);
    if (locked) {
      setPointerLockWarning(null);
    } else {
      // Pressing ESC cleanly drops into Free Cursor mode so the user isn't blocked by a modal
      setLookMode('free-cursor');
    }
  }, []);

  const handlePointerLockError = useCallback((message: string) => {
    setLookMode('free-cursor');
    setPointerLockWarning(message);
  }, []);

  const handleSelectWaypoint = useCallback((point: SpawnPoint) => {
    setSpawnRequest((prev) => ({
      point,
      nonce: (prev?.nonce ?? 0) + 1,
    }));
    setCurrentZone(point.label);
  }, []);

  const handleToggleNavPanel = useCallback(() => {
    setNavOpen((prev) => {
      const next = !prev;
      if (next && document.pointerLockElement) {
        document.exitPointerLock();
      }
      return next;
    });
  }, []);

  const handleSelectDestination = useCallback(
    (dest: NavDestination) => {
      setSelectedDestination(dest);
      const result = museumNavGraph.findShortestPath(visitorPose, dest);
      setActivePath(result);
      nextWaypointIndexRef.current = 1;
      if (isNavigating && result.reachable) {
        const initialGuidance = evaluateTurnByTurnGuidance(
          visitorPose,
          { x: visitorPose.headingX, z: visitorPose.headingZ },
          result.waypoints,
          dest,
          1
        );
        setGuidance(initialGuidance);
      }
    },
    [visitorPose, isNavigating]
  );

  const handleStartNavigation = useCallback(() => {
    if (!selectedDestination) return;
    const result = museumNavGraph.findShortestPath(visitorPose, selectedDestination);
    setActivePath(result);
    nextWaypointIndexRef.current = 1;
    if (!result.reachable) {
      setIsNavigating(false);
      setGuidance(null);
      return;
    }
    setIsNavigating(true);
    setNavOpen(false);
    setGuidance(
      evaluateTurnByTurnGuidance(
        visitorPose,
        { x: visitorPose.headingX, z: visitorPose.headingZ },
        result.waypoints,
        selectedDestination,
        1
      )
    );
    if (lookMode === 'pointer-lock') {
      setLockRequestNonce((n) => n + 1);
    }
  }, [selectedDestination, visitorPose, lookMode]);

  const handleStopNavigation = useCallback(() => {
    setIsNavigating(false);
    setGuidance(null);
  }, []);

  const closeAllOverlayModals = useCallback(() => {
    setActiveNhExhibitId(null);
    setActiveNagExhibitId(null);
    setActiveDigZone(null);
    setActiveFacilityId(null);
    setFacilityDirectoryOpen(false);
    setActiveArchCult2DExhibitId(null);
  }, []);

  const openModalExclusive = useCallback(
    (openTarget: () => void) => {
      if (document.pointerLockElement) {
        document.exitPointerLock();
      }
      closeAllOverlayModals();
      openTarget();
    },
    [closeAllOverlayModals]
  );

  const handleOpenNhExhibit = useCallback(
    (exhibitId: string) =>
      openModalExclusive(() => {
        trackExhibitFocus(exhibitId);
        setActiveNhExhibitId(exhibitId);
      }),
    [openModalExclusive, trackExhibitFocus]
  );

  const handleOpenNagExhibit = useCallback(
    (exhibitId: string) =>
      openModalExclusive(() => {
        trackExhibitFocus(exhibitId);
        setActiveNagExhibitId(exhibitId);
      }),
    [openModalExclusive, trackExhibitFocus]
  );

  const handleOpenDigZone = useCallback(
    (zoneId: DigitalZoneId) => openModalExclusive(() => setActiveDigZone(zoneId)),
    [openModalExclusive]
  );

  const handleOpenFacility = useCallback(
    (facilityId: string) =>
      openModalExclusive(() => {
        trackExhibitFocus(facilityId);
        setActiveFacilityId(facilityId);
      }),
    [openModalExclusive, trackExhibitFocus]
  );

  const handleOpenFacilityDirectory = useCallback(
    () => openModalExclusive(() => setFacilityDirectoryOpen(true)),
    [openModalExclusive]
  );

  const handleOpenArchCult2DExhibit = useCallback(
    (exhibitId: string) =>
      openModalExclusive(() => {
        trackExhibitFocus(exhibitId);
        setActiveArchCult2DExhibitId(exhibitId);
      }),
    [openModalExclusive, trackExhibitFocus]
  );

  const handleAskAiGuide = useCallback(
    (exhibitId?: string | null, prompt?: string) =>
      openModalExclusive(() => {
        if (exhibitId) trackExhibitFocus(exhibitId);
        else if (exhibitId === null) setFocusedExhibitId(null);
        if (prompt) setPendingAiPrompt(prompt);
        setActiveDigZone('ai-assistant');
      }),
    [openModalExclusive, trackExhibitFocus]
  );

  const handleNavigateFromHub = useCallback(
    (destId: string) => {
      const dest = NAV_DESTINATIONS.find((d) => d.id === destId);
      closeAllOverlayModals();
      if (!dest) {
        setNavOpen(true);
        return;
      }
      setSelectedDestination(dest);
      const result = museumNavGraph.findShortestPath(visitorPose, dest);
      setActivePath(result);
      nextWaypointIndexRef.current = 1;
      if (result.reachable) {
        setIsNavigating(true);
        setNavOpen(false);
        setGuidance(
          evaluateTurnByTurnGuidance(
            visitorPose,
            { x: visitorPose.headingX, z: visitorPose.headingZ },
            result.waypoints,
            dest,
            1
          )
        );
      } else {
        setNavOpen(true);
      }
    },
    [visitorPose, closeAllOverlayModals]
  );

  const anyOverlayOpen =
    navOpen ||
    Boolean(activeNhExhibitId) ||
    Boolean(activeNagExhibitId) ||
    Boolean(activeDigZone) ||
    Boolean(activeFacilityId) ||
    facilityDirectoryOpen ||
    Boolean(activeArchCult2DExhibitId);

  // Keyboard shortcuts: N toggles Indoor Navigation Map, Tab switches Free Cursor <-> FPS Locked
  useEffect(() => {
    if (!walkthroughActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.code === 'KeyN') {
        e.preventDefault();
        handleToggleNavPanel();
      } else if (e.code === 'Tab') {
        e.preventDefault();
        if (!anyOverlayOpen) {
          handleToggleLookMode();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    walkthroughActive,
    navOpen,
    activeNhExhibitId,
    activeNagExhibitId,
    activeDigZone,
    handleToggleNavPanel,
    handleToggleLookMode,
  ]);

  // Live progress tracking, turn-by-turn updates, and off-route A* recalculation
  useEffect(() => {
    if (!isNavigating || !selectedDestination || !activePath?.reachable) return;

    const nextG = evaluateTurnByTurnGuidance(
      visitorPose,
      { x: visitorPose.headingX, z: visitorPose.headingZ },
      activePath.waypoints,
      selectedDestination,
      nextWaypointIndexRef.current
    );

    if (nextG.needsRecalculation && !nextG.arrived) {
      const recalculated = museumNavGraph.findShortestPath(
        visitorPose,
        selectedDestination
      );
      if (recalculated.reachable) {
        setActivePath(recalculated);
        nextWaypointIndexRef.current = 1;
        setGuidance(
          evaluateTurnByTurnGuidance(
            visitorPose,
            { x: visitorPose.headingX, z: visitorPose.headingZ },
            recalculated.waypoints,
            selectedDestination,
            1
          )
        );
        return;
      }
    }

    nextWaypointIndexRef.current = nextG.nextWaypointIndex;
    setGuidance(nextG);
  }, [visitorPose, isNavigating, selectedDestination, activePath]);

  // Refresh preview path when panel is open and visitor moved/teleported
  useEffect(() => {
    if (!navOpen || !selectedDestination || isNavigating) return;
    const preview = museumNavGraph.findShortestPath(visitorPose, selectedDestination);
    setActivePath(preview);
  }, [navOpen, selectedDestination, visitorPose, isNavigating]);

  if (!webglSupported) {
    return (
      <div className="museum-overlay loading-overlay" role="alert">
        <div className="loading-card">
          <p className="eyebrow-label">GRAPHICS COMPATIBILITY</p>
          <h2 className="loading-title">VIRTUAL MUSEUM</h2>
          <div className="error-box">
            <p className="error-heading">WebGL Not Available</p>
            <p className="error-detail">
              Your browser or graphics driver does not currently support WebGL,
              which is required to render the 3D museum walkthrough. Please
              enable hardware acceleration or try a modern browser.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="museum-canvas-wrapper" className="museum-app">
      <ErrorBoundary
        onError={(err) =>
          setLoadError(err.message || 'Failed to load /models/complete_museum.glb')
        }
      >
        <Canvas
          shadows
          dpr={MUSEUM_CONFIG.rendering.dpr}
          camera={{
            fov: MUSEUM_CONFIG.rendering.fov,
            near: MUSEUM_CONFIG.rendering.near,
            far: MUSEUM_CONFIG.rendering.far,
          }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: MUSEUM_CONFIG.rendering.toneMappingExposure,
          }}
          onCreated={({ gl }) => {
            gl.outputColorSpace = THREE.SRGBColorSpace;
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setContextLost(true);
            });
            gl.domElement.addEventListener('webglcontextrestored', () => {
              setContextLost(false);
            });
          }}
        >
          <color attach="background" args={['#b8c7d8']} />
          <fog attach="fog" args={['#c8d4e0', 140, 360]} />
          <Sky
            distance={450000}
            sunPosition={[75, 45, 85]}
            turbidity={5.5}
            rayleigh={1.1}
            mieCoefficient={0.005}
            mieDirectionalG={0.82}
          />

          <Suspense fallback={null}>
            <Museum
              onCollisionReady={handleCollisionReady}
              onModelLoaded={handleModelLoaded}
              onSelectNhExhibit={handleOpenNhExhibit}
              onSelectNagExhibit={handleOpenNagExhibit}
              onSelectDigZone={handleOpenDigZone}
              onSelectFacility={handleOpenFacility}
              onSelectArchCult2DExhibit={handleOpenArchCult2DExhibit}
            />
          </Suspense>

          {isNavigating && activePath?.reachable && (
            <RouteVisualizer3D
              waypoints={activePath.waypoints}
              destination={selectedDestination}
              collisionSystem={collisionSystem}
              arrived={guidance?.arrived ?? false}
            />
          )}

          <PlayerControls
            active={walkthroughActive}
            movementPaused={anyOverlayOpen}
            lookMode={lookMode}
            isLocked={isLocked}
            collisionSystem={collisionSystem}
            spawnRequest={spawnRequest}
            lockRequestNonce={lockRequestNonce}
            onLockChange={handleLockChange}
            onPointerLockError={handlePointerLockError}
            onZoneChange={setCurrentZone}
            onPoseUpdate={setVisitorPose}
          />
        </Canvas>
      </ErrorBoundary>

      <LoadingScreen
        visible={!modelReady}
        error={
          contextLost
            ? 'WebGL graphics context was lost. Please reload to restore the 3D museum.'
            : loadError
        }
        onRetry={() => window.location.reload()}
      />

      <WelcomeScreen
        visible={modelReady && !walkthroughActive && !loadError}
        modelReady={modelReady}
        onStartExploring={handleStartExploring}
        onStartFreeCursor={handleStartFreeCursor}
      />

      <Crosshair
        active={walkthroughActive && isLocked && !anyOverlayOpen}
      />

      <NavigationPanel
        walkthroughActive={walkthroughActive}
        lookMode={lookMode}
        isLocked={isLocked}
        currentZone={currentZone}
        pointerLockWarning={pointerLockWarning}
        visitorPose={visitorPose}
        navOpen={navOpen}
        selectedDestination={selectedDestination}
        activePath={activePath}
        isNavigating={isNavigating}
        guidance={guidance}
        onToggleLookMode={handleToggleLookMode}
        onToggleNavPanel={handleToggleNavPanel}
        onSelectDestination={handleSelectDestination}
        onStartNavigation={handleStartNavigation}
        onStopNavigation={handleStopNavigation}
        onSelectWaypoint={handleSelectWaypoint}
        onOpenNaturalHistoryGuide={() => handleOpenNhExhibit('nh_fossil_dinosaur')}
        onOpenNationalArtGuide={() => handleOpenNagExhibit('nag_tanjore_001')}
        onOpenDigitalExperience={() => handleOpenDigZone('timeline')}
        onOpenFacilityDirectory={handleOpenFacilityDirectory}
        onOpenAiGuide={() => handleAskAiGuide(undefined)}
        companionEnabled={companionEnabled}
        onToggleCompanion={handleToggleCompanion}
      />

      <NaturalHistoryExhibitModal
        exhibitId={activeNhExhibitId}
        onClose={() => setActiveNhExhibitId(null)}
        onSelectExhibit={(id) => {
          setFocusedExhibitId(id);
          setActiveNhExhibitId(id);
        }}
        onAskAiGuide={(id, prompt) => handleAskAiGuide(id, prompt)}
      />

      <NationalArtExhibitModal
        exhibitId={activeNagExhibitId}
        onClose={() => setActiveNagExhibitId(null)}
        onSelectExhibit={(id) => {
          setFocusedExhibitId(id);
          setActiveNagExhibitId(id);
        }}
        onAskAiGuide={(id, prompt) => handleAskAiGuide(id, prompt)}
      />

      <DigitalExperienceModal
        activeZone={activeDigZone}
        onChangeZone={(z) => setActiveDigZone(z)}
        onClose={() => setActiveDigZone(null)}
        onNavigateToDestination={handleNavigateFromHub}
        onStopNavigation={handleStopNavigation}
        spatialContext={{
          currentZoneLabel: currentZone,
          currentGalleryId: mapZoneLabelToGalleryId(currentZone),
          visitorPose,
          selectedExhibitId: focusedExhibitId,
          selectedDestinationId: selectedDestination?.id ?? null,
          isNavigating,
          remainingDistanceMeters: guidance?.remainingDistance ?? null,
          visitedExhibitIds,
        }}
        pendingAiPrompt={pendingAiPrompt}
        onConsumePendingAiPrompt={() => setPendingAiPrompt(null)}
        sharedConversation={sharedConversation}
        companionEnabled={companionEnabled}
        onToggleCompanion={handleToggleCompanion}
      />

      <MuseumFacilityDirectory
        open={facilityDirectoryOpen}
        onClose={() => setFacilityDirectoryOpen(false)}
        onSelectFacilityDetail={(id) => {
          setFacilityDirectoryOpen(false);
          setFocusedExhibitId(id);
          setActiveFacilityId(id);
        }}
        onNavigateToDestination={handleNavigateFromHub}
        onOpenAiHub={() => handleAskAiGuide(null)}
      />

      <MuseumFacilityModal
        facilityId={activeFacilityId}
        onSelectFacility={(id) => {
          setFocusedExhibitId(id);
          setActiveFacilityId(id);
        }}
        onOpenDirectory={() => {
          setActiveFacilityId(null);
          setFacilityDirectoryOpen(true);
        }}
        onOpenAiHub={() =>
          handleAskAiGuide(
            activeFacilityId,
            activeFacilityId ? `Tell me about ${activeFacilityId}.` : undefined
          )
        }
        onNavigateToDestination={handleNavigateFromHub}
        onClose={() => setActiveFacilityId(null)}
      />

      <ArchaeologyCulturalExhibitModal
        exhibitId={activeArchCult2DExhibitId}
        onSelectExhibit={(id) => {
          setFocusedExhibitId(id);
          setActiveArchCult2DExhibitId(id);
        }}
        onAskAiGuide={(id, prompt) => handleAskAiGuide(id, prompt)}
        onClose={() => setActiveArchCult2DExhibitId(null)}
      />

      {(companionEnabled || companionFarewell) && (
        <Suspense fallback={null}>
          <MuseumCompanion
            enabled={companionEnabled}
            isFarewell={companionFarewell}
            walkthroughActive={walkthroughActive}
            anyModalOpen={anyOverlayOpen}
            currentZone={currentZone}
            visitorPose={visitorPose}
            isNavigating={isNavigating}
            selectedDestination={selectedDestination}
            activePath={activePath}
            guidance={guidance}
            conversation={sharedConversation}
            onNavigateToDestination={handleNavigateFromHub}
            onOpenFullGuide={() => handleAskAiGuide(undefined)}
            onDisableCompanion={handleToggleCompanion}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
