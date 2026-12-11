import { useMemo, useState } from 'react';
import {
  DestinationCategory,
  NavDestination,
} from '../navigation/navigationGraph';
import {
  PathResult,
  searchDestinations,
  TurnGuidance,
} from '../navigation/pathfinding';
import { MuseumMap2D, VisitorPose } from './MuseumMap2D';
import { MUSEUM_WAYPOINTS, SpawnPoint } from '../utils/museumConfig';
import type { LookMode } from './PlayerControls';
import { CreditsModal } from './CreditsModal';

interface NavigationPanelProps {
  walkthroughActive: boolean;
  lookMode: LookMode;
  isLocked: boolean;
  currentZone: string;
  pointerLockWarning: string | null;
  visitorPose: VisitorPose;
  navOpen: boolean;
  selectedDestination: NavDestination | null;
  activePath: PathResult | null;
  isNavigating: boolean;
  guidance: TurnGuidance | null;
  onToggleLookMode: () => void;
  onToggleNavPanel: () => void;
  onSelectDestination: (dest: NavDestination) => void;
  onStartNavigation: () => void;
  onStopNavigation: () => void;
  onSelectWaypoint: (point: SpawnPoint) => void;
  onOpenNaturalHistoryGuide: () => void;
  onOpenNationalArtGuide: () => void;
  onOpenDigitalExperience: () => void;
  onOpenFacilityDirectory: () => void;
  onOpenAiGuide: () => void;
  companionEnabled?: boolean;
  onToggleCompanion?: () => void;
}

const CATEGORIES: (DestinationCategory | 'All')[] = [
  'All',
  'Exhibition Hall',
  'Gallery',
  'Artifact',
  'Restrooms',
  'Ticket Counter',
  'Exit',
];

function maneuverGlyph(maneuver: TurnGuidance['maneuver']): string {
  switch (maneuver) {
    case 'left':
      return '↰';
    case 'right':
      return '↱';
    case 'turn-around':
      return '↺';
    case 'enter-gallery':
      return '⊞';
    case 'arrived':
      return '✓';
    default:
      return '↑';
  }
}

export function NavigationPanel({
  walkthroughActive,
  lookMode,
  isLocked,
  currentZone,
  pointerLockWarning,
  visitorPose,
  navOpen,
  selectedDestination,
  activePath,
  isNavigating,
  guidance,
  onToggleLookMode,
  onToggleNavPanel,
  onSelectDestination,
  onStartNavigation,
  onStopNavigation,
  onSelectWaypoint,
  onOpenNaturalHistoryGuide,
  onOpenNationalArtGuide,
  onOpenDigitalExperience,
  onOpenFacilityDirectory,
  onOpenAiGuide,
  companionEnabled = false,
  onToggleCompanion,
}: NavigationPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<DestinationCategory | 'All'>('All');
  const [showQuickJump, setShowQuickJump] = useState(false);
  const [showCredits, setShowCredits] = useState(false);

  const filteredDestinations = useMemo(
    () => searchDestinations(searchQuery, categoryFilter),
    [searchQuery, categoryFilter]
  );

  if (!walkthroughActive) return null;

  const estimatedMinutes = activePath?.reachable
    ? Math.max(1, Math.round(activePath.totalDistance / 4.2 / 60))
    : 0;

  return (
    <>
      {/* Top-left subtle zone badge + mode status */}
      <div className="hud-top-left">
        <div className="hud-zone-badge" aria-live="polite">
          <span className="zone-dot" aria-hidden="true" />
          <span className="zone-name">{currentZone || 'Main Visitor Gate'}</span>
        </div>

        <div className="hud-mode-hint">
          {lookMode === 'pointer-lock' && isLocked
            ? 'FPS Look Active • Press ESC or Tab for Free Cursor'
            : 'Free Cursor • Drag mouse or Q/E to look • Tab for FPS'}
        </div>
      </div>

      {/* Top-center Live Turn-by-Turn Guidance Banner */}
      {isNavigating && guidance && (
        <div
          className={`turn-guidance-banner ${guidance.arrived ? 'arrived' : ''}`}
          role="status"
          aria-live="polite"
        >
          <div className="turn-glyph" aria-hidden="true">
            {maneuverGlyph(guidance.maneuver)}
          </div>
          <div className="turn-text">
            <div className="turn-primary">{guidance.instruction}</div>
            <div className="turn-secondary">
              {guidance.subInstruction}
              {!guidance.arrived && (
                <span className="turn-dist">
                  {' '}
                  • {Math.max(1, Math.round(guidance.remainingDistance))} m remaining
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            className="turn-stop-btn"
            onClick={onStopNavigation}
            title="Stop Navigation"
          >
            Stop
          </button>
        </div>
      )}

      {/* Top-right HUD Controls & Compact Live Mini-Map */}
      <div className="hud-top-right">
        <div className="hud-btn-row">
          <button
            type="button"
            className={`hud-pill-btn ${lookMode === 'free-cursor' ? 'active' : ''}`}
            onClick={onToggleLookMode}
            title="Switch between Free Cursor (Drag to Look) and Locked FPS (Press Tab)"
          >
            {lookMode === 'free-cursor' ? 'Free Cursor (Tab)' : 'FPS Locked (Tab)'}
          </button>
          <button
            type="button"
            className={`hud-pill-btn ${navOpen ? 'active' : ''}`}
            onClick={onToggleNavPanel}
            title="Toggle Indoor Navigation (Press N)"
          >
            {navOpen ? 'Close Map (N)' : 'Indoor Map (N)'}
          </button>
          <button
            type="button"
            className="hud-pill-btn"
            onClick={() => setShowQuickJump((prev) => !prev)}
            title="Quick Jump to Galleries"
          >
            {showQuickJump ? 'Close Jump' : 'Quick Jump'}
          </button>
          <button
            type="button"
            className="hud-pill-btn"
            onClick={onOpenNaturalHistoryGuide}
            title="Browse Natural History Interactive Exhibits (5 Zones)"
          >
            NH Exhibits
          </button>
          <button
            type="button"
            className="hud-pill-btn"
            onClick={onOpenNationalArtGuide}
            title="Browse National Art Gallery Collection (5 Zones)"
          >
            NG Exhibits
          </button>
          <button
            type="button"
            className="hud-pill-btn"
            onClick={onOpenDigitalExperience}
            title="Open Digital Experience Interactive Hub (Timeline, Map, Quiz, Explorer, AI)"
          >
            Digital Hub
          </button>
          <button
            type="button"
            className="hud-pill-btn"
            onClick={onOpenFacilityDirectory}
            title="Open Visitor Facilities Directory (Reception, Ticketing, Restrooms, Accessibility, Safety)"
          >
            Facilities
          </button>
          <button
            type="button"
            className="hud-pill-btn ai-guide-pill"
            onClick={onOpenAiGuide}
            title="Open Interactive Virtual Museum Guide (Explore, Compare, Bilingual RAG & A* Navigation)"
          >
            Virtual Guide
          </button>
          {onToggleCompanion && (
            <button
              type="button"
              className={`hud-pill-btn ${companionEnabled ? 'active' : ''}`}
              onClick={onToggleCompanion}
              title="Toggle animated 3D Virtual Museum Companion overlay"
            >
              {companionEnabled ? 'Companion On' : 'Enable Virtual Companion'}
            </button>
          )}
          <button
            type="button"
            className={`hud-pill-btn ${showCredits ? 'active' : ''}`}
            onClick={() => setShowCredits((prev) => !prev)}
            title="View 3D Asset Credits, Sources & Licences"
          >
            Credits &amp; Sources
          </button>
        </div>

        {/* Always-on compact mini-map while walking when full panel is closed */}
        {!navOpen && !showQuickJump && (
          <div
            className="minimap-card"
            onClick={onToggleNavPanel}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onToggleNavPanel();
            }}
            title="Click or press N to open Indoor Navigation"
          >
            <MuseumMap2D
              visitorPose={visitorPose}
              selectedDestination={selectedDestination}
              activeRoute={activePath?.reachable ? activePath.waypoints : []}
              isNavigating={isNavigating}
              compact
            />
          </div>
        )}

        {showQuickJump && !navOpen && (
          <div className="waypoints-drawer" role="region" aria-label="Museum Galleries">
            <p className="waypoints-heading">GALLERY QUICK JUMP</p>
            <div className="waypoints-list">
              {MUSEUM_WAYPOINTS.map((wp) => (
                <button
                  key={wp.id}
                  type="button"
                  className="waypoint-item"
                  onClick={() => {
                    onSelectWaypoint(wp);
                    setShowQuickJump(false);
                  }}
                >
                  <span className="waypoint-title">{wp.label}</span>
                  <span className="waypoint-sub">{wp.subtitle}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Full Indoor Navigation Panel (Search + Destination Selector + 2D Map + Route Controls) */}
      {navOpen && (
        <section
          className="indoor-nav-panel"
          role="dialog"
          aria-label="Indoor Museum Navigation"
        >
          <div className="indoor-nav-header">
            <div>
              <p className="eyebrow-label">INDOOR WAYFINDING</p>
              <h2 className="indoor-nav-title">Museum Navigator</h2>
            </div>
            <button
              type="button"
              className="hud-pill-btn"
              onClick={onToggleNavPanel}
            >
              Close
            </button>
          </div>

          <div className="indoor-nav-body">
            {/* Left Column: Search, Category Filters, Destination List, Route Info */}
            <div className="indoor-nav-sidebar">
              <div className="nav-search-wrap">
                <input
                  type="search"
                  className="nav-search-input"
                  placeholder="Search galleries, artifacts, restrooms, tickets, exits..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search museum destinations"
                />
              </div>

              <div
                className="nav-category-chips"
                role="tablist"
                aria-label="Destination categories"
              >
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={categoryFilter === cat}
                    className={`category-chip ${categoryFilter === cat ? 'active' : ''}`}
                    onClick={() => setCategoryFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div
                className="destination-list"
                role="listbox"
                aria-label="Available destinations"
              >
                {filteredDestinations.length === 0 ? (
                  <div className="destination-empty">
                    No matching museum locations found.
                  </div>
                ) : (
                  filteredDestinations.map((dest) => {
                    const isSelected = selectedDestination?.id === dest.id;
                    return (
                      <button
                        key={dest.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={`destination-card ${isSelected ? 'selected' : ''}`}
                        onClick={() => onSelectDestination(dest)}
                      >
                        <div className="dest-card-top">
                          <span className="dest-name">{dest.name}</span>
                          <span className="dest-badge">{dest.category}</span>
                        </div>
                        <div className="dest-zone">{dest.zone}</div>
                        <div className="dest-desc">{dest.description}</div>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Route Information & Start/Stop Controls */}
              <div className="route-summary-card">
                {selectedDestination ? (
                  activePath ? (
                    activePath.reachable ? (
                      <>
                        <div className="route-stats">
                          <div>
                            <span className="route-stat-label">DESTINATION</span>
                            <span className="route-stat-value">
                              {selectedDestination.name}
                            </span>
                          </div>
                          <div className="route-metrics">
                            <span>
                              <strong>{Math.round(activePath.totalDistance)} m</strong>{' '}
                              walkable route
                            </span>
                            <span>~{estimatedMinutes} min</span>
                          </div>
                        </div>
                        <div className="route-actions">
                          <button
                            type="button"
                            className="museum-btn route-action-btn"
                            onClick={onStartNavigation}
                          >
                            {isNavigating ? 'RECENTER & WALK' : 'START NAVIGATION'}
                          </button>
                          {isNavigating && (
                            <button
                              type="button"
                              className="hud-pill-btn route-stop-outline"
                              onClick={onStopNavigation}
                            >
                              Stop Navigation
                            </button>
                          )}
                        </div>
                      </>
                    ) : (
                      <div className="route-unreachable" role="alert">
                        <strong>Destination Unreachable:</strong>{' '}
                        {activePath.reason ??
                          'No walkable path found from your current location.'}
                      </div>
                    )
                  ) : null
                ) : (
                  <p className="route-placeholder">
                    Select a destination from the list or click a gallery on the map to preview the shortest A* route.
                  </p>
                )}
              </div>
            </div>

            {/* Right Column: Interactive 2D Museum Map */}
            <div className="indoor-nav-map-pane">
              <MuseumMap2D
                visitorPose={visitorPose}
                selectedDestination={selectedDestination}
                activeRoute={activePath?.reachable ? activePath.waypoints : []}
                isNavigating={isNavigating}
                onSelectDestination={onSelectDestination}
              />
            </div>
          </div>
        </section>
      )}

      {/* Non-blocking subtle notice if pointer lock failed/blocked */}
      {pointerLockWarning && !navOpen && (
        <div className="hud-notice-toast" role="status">
          {pointerLockWarning}
        </div>
      )}

      {/* Accessible 3D Asset Credits & Licence Registry Modal */}
      <CreditsModal open={showCredits} onClose={() => setShowCredits(false)} />

      {/* Bottom-left minimal navigation help panel */}
      <aside className="nav-help-panel" aria-label="Navigation controls">
        <div className="nav-row">
          <span className="nav-key">W A S D</span>
          <span className="nav-sep">–</span>
          <span className="nav-desc">Movement</span>
        </div>
        <div className="nav-row">
          <span className="nav-key">Mouse</span>
          <span className="nav-sep">–</span>
          <span className="nav-desc">
            {lookMode === 'free-cursor' ? 'Hold & drag to look' : 'Look around'}
          </span>
        </div>
        <div className="nav-row">
          <span className="nav-key">Q / E</span>
          <span className="nav-sep">–</span>
          <span className="nav-desc">Turn left / right</span>
        </div>
        <div className="nav-row">
          <span className="nav-key">SHIFT</span>
          <span className="nav-sep">–</span>
          <span className="nav-desc">Faster movement</span>
        </div>
        <div className="nav-row">
          <span className="nav-key">TAB</span>
          <span className="nav-sep">–</span>
          <span className="nav-desc">Free Cursor / FPS</span>
        </div>
        <div className="nav-row">
          <span className="nav-key">N</span>
          <span className="nav-sep">–</span>
          <span className="nav-desc">Indoor Map &amp; Route</span>
        </div>
        <div className="nav-row">
          <span className="nav-key">ESC</span>
          <span className="nav-sep">–</span>
          <span className="nav-desc">Release mouse</span>
        </div>
      </aside>
    </>
  );
}
