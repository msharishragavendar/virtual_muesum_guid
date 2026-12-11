import { useMemo, useState } from 'react';
import {
  NAV_DESTINATIONS,
  NAV_EDGES,
  NAV_NODES,
  NavDestination,
} from '../navigation/navigationGraph';
import { RouteWaypoint } from '../navigation/pathfinding';

export interface VisitorPose {
  x: number;
  y: number;
  z: number;
  headingX: number;
  headingZ: number;
}

interface MuseumMap2DProps {
  visitorPose: VisitorPose;
  selectedDestination: NavDestination | null;
  activeRoute: RouteWaypoint[];
  isNavigating: boolean;
  compact?: boolean;
  onSelectDestination?: (dest: NavDestination) => void;
}

const nodeLookup = new Map(NAV_NODES.map((n) => [n.id, n]));

export function MuseumMap2D({
  visitorPose,
  selectedDestination,
  activeRoute,
  isNavigating,
  compact = false,
  onSelectDestination,
}: MuseumMap2DProps) {
  const [followVisitor, setFollowVisitor] = useState(compact);

  const viewBox = useMemo(() => {
    if (!followVisitor) {
      return '-92 -88 184 192';
    }
    const spanW = compact ? 76 : 92;
    const spanH = compact ? 76 : 96;
    const vx = Math.max(-92 + spanW * 0.5, Math.min(92 - spanW * 0.5, visitorPose.x));
    const vz = Math.max(-88 + spanH * 0.5, Math.min(104 - spanH * 0.5, visitorPose.z));
    return `${(vx - spanW / 2).toFixed(1)} ${(vz - spanH / 2).toFixed(1)} ${spanW} ${spanH}`;
  }, [followVisitor, compact, visitorPose.x, visitorPose.z]);

  const headingDeg =
    (Math.atan2(visitorPose.headingZ, visitorPose.headingX) * 180) / Math.PI;

  const routePointsAttr = useMemo(() => {
    if (activeRoute.length < 2) return '';
    return activeRoute.map((p) => `${p.x.toFixed(2)},${p.z.toFixed(2)}`).join(' ');
  }, [activeRoute]);

  const selectedNode = selectedDestination
    ? nodeLookup.get(selectedDestination.nodeId)
    : undefined;

  const primaryMapDestinations = useMemo(
    () =>
      NAV_DESTINATIONS.filter((d) =>
        [
          'dest-main-gallery',
          'dest-digital-experience',
          'dest-archaeology-bronze',
          'dest-national-art',
          'dest-natural-history',
          'dest-cultural-heritage',
          'dest-restrooms-facilities',
          'dest-ticket-west',
          'dest-main-exit',
        ].includes(d.id)
      ),
    []
  );

  const selectById = (id: string) => {
    if (!onSelectDestination) return;
    const dest = NAV_DESTINATIONS.find((d) => d.id === id);
    if (dest) onSelectDestination(dest);
  };

  return (
    <div className={`map2d-container ${compact ? 'map2d-compact' : ''}`}>
      <div className="map2d-toolbar">
        <span className="map2d-coords">
          X: {visitorPose.x.toFixed(1)}m &nbsp; Z: {visitorPose.z.toFixed(1)}m
        </span>
        {!compact && (
          <button
            type="button"
            className="map2d-zoom-btn"
            onClick={() => setFollowVisitor((f) => !f)}
          >
            {followVisitor ? 'Full Campus' : 'Zoom to Me'}
          </button>
        )}
      </div>

      <svg
        className="map2d-svg"
        viewBox={viewBox}
        role="img"
        aria-label="Interactive 2D Museum Floor Map"
      >
        <defs>
          <radialGradient id="visitorConeGrad" cx="0%" cy="50%" r="100%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Campus Grounds & Road */}
        <rect
          x={-85.5}
          y={-85.5}
          width={171}
          height={171}
          fill="#14171c"
          stroke="#4b4437"
          strokeWidth={1.1}
        />
        <rect x={-92} y={92} width={184} height={12} fill="#1f2329" />
        <line
          x1={-90}
          y1={98}
          x2={90}
          y2={98}
          stroke="#474d57"
          strokeWidth={0.6}
          strokeDasharray="3 3"
        />

        {/* Courtyards & Pathways */}
        <rect x={-48} y={-46.5} width={96} height={137.5} fill="#1b1d22" rx={1} />
        <rect x={-10.9} y={-41} width={21.8} height={132} fill="#23252c" />
        {/* East/West Plaza Walkways */}
        <rect x={-45.8} y={-8.5} width={91.6} height={7} fill="#23252c" />
        {/* Fountain */}
        <circle
          cx={0}
          cy={-5}
          r={4.0}
          fill="#182b3a"
          stroke="#5c768d"
          strokeWidth={0.7}
        />

        {/* Main Visitor Gate & Ticket Offices */}
        <g>
          <rect x={-11.2} y={82.5} width={7.4} height={5} fill="#3a2f26" stroke="#d4af64" strokeWidth={0.4} />
          <rect x={3.8} y={82.5} width={7.4} height={5} fill="#3a2f26" stroke="#d4af64" strokeWidth={0.4} />
          <text x={0} y={89.8} className="map-label-sm" textAnchor="middle">
            VISITOR GATE / EXIT
          </text>

          <rect
            x={-16.2}
            y={68.8}
            width={12.4}
            height={6.4}
            fill="#2b2620"
            stroke="#8b764e"
            strokeWidth={0.45}
            className="map-clickable"
            onClick={() => selectById('dest-ticket-west')}
          />
          <rect
            x={3.8}
            y={68.8}
            width={12.4}
            height={6.4}
            fill="#2b2620"
            stroke="#8b764e"
            strokeWidth={0.45}
            className="map-clickable"
            onClick={() => selectById('dest-ticket-east')}
          />
          <text x={-10} y={72.7} className="map-label-xs" textAnchor="middle">
            TICKETS
          </text>
          <text x={10} y={72.7} className="map-label-xs" textAnchor="middle">
            TICKETS
          </text>
        </g>

        {/* Visitor Facilities Pavilion */}
        <g>
          <rect
            x={-51}
            y={39.5}
            width={10}
            height={12.5}
            fill="#242228"
            stroke="#8b764e"
            strokeWidth={0.5}
            className="map-clickable"
            onClick={() => selectById('dest-museum-bookshop')}
          />
          <rect
            x={-41}
            y={38.8}
            width={24.5}
            height={20.2}
            fill="#29262e"
            stroke="#c6a25a"
            strokeWidth={0.6}
            className="map-clickable"
            onClick={() => selectById('dest-restrooms-facilities')}
          />
          <rect
            x={-16.5}
            y={39.5}
            width={11.5}
            height={14.5}
            fill="#242228"
            stroke="#8b764e"
            strokeWidth={0.5}
            className="map-clickable"
            onClick={() => selectById('dest-museum-cafe')}
          />
          {/* Door gaps */}
          <line x1={-31} y1={38.8} x2={-27} y2={38.8} stroke="#23252c" strokeWidth={1.3} />
          <line x1={-31} y1={59.0} x2={-27} y2={59.0} stroke="#23252c" strokeWidth={1.3} />
          <text x={-29} y={49.5} className="map-label-sm" textAnchor="middle">
            FACILITIES &amp; WC
          </text>
          <text x={-46} y={46.5} className="map-label-xs" textAnchor="middle">
            SHOP
          </text>
          <text x={-10.7} y={47.2} className="map-label-xs" textAnchor="middle">
            CAFE
          </text>
        </g>

        {/* Building 1: Digital Experience, Main Gallery, Archaeology & Bronze */}
        <g>
          {/* Steps south of Main Gallery */}
          <rect x={-8} y={-50.2} width={16} height={6.2} fill="#2a2824" stroke="#6d5f46" strokeWidth={0.4} />

          {/* Digital Experience Wing */}
          <rect
            x={-24.1}
            y={-74.2}
            width={16.0}
            height={24.0}
            fill="#222530"
            stroke="#c6a25a"
            strokeWidth={0.6}
            className="map-clickable"
            onClick={() => selectById('dest-digital-experience')}
          />
          {/* Central Info Station */}
          <circle cx={-17.1} cy={-62.2} r={2.2} fill="#1b3a4b" stroke="#56b6c2" strokeWidth={0.4} />
          <text x={-16.1} y={-68.2} className="map-label-xs" textAnchor="middle">
            DIGITAL
          </text>
          <text x={-16.1} y={-54.2} className="map-label-xs" textAnchor="middle">
            HOLOGRAM / VR
          </text>

          {/* Main Gallery Hall */}
          <rect
            x={-7.0}
            y={-74.2}
            width={14.0}
            height={24.0}
            fill="#2b2620"
            stroke="#e8cb88"
            strokeWidth={0.7}
            className="map-clickable"
            onClick={() => selectById('dest-main-gallery')}
          />
          <circle cx={0} cy={-62.2} r={1.8} fill="#3d3224" stroke="#d4af64" strokeWidth={0.4} />
          <text x={0} y={-66.5} className="map-label-sm" textAnchor="middle">
            MAIN GALLERY
          </text>

          {/* Archaeology & Bronze Gallery */}
          <rect
            x={8.02}
            y={-74.18}
            width={25.96}
            height={23.96}
            fill="#252320"
            stroke="#c6a25a"
            strokeWidth={0.6}
            className="map-clickable"
            onClick={() => selectById('dest-archaeology-bronze')}
          />
          <rect x={20.1} y={-68.3} width={1.8} height={12.2} fill="#3c3329" />
          <text x={21.0} y={-70.5} className="map-label-xs" textAnchor="middle">
            ARCHAEOLOGY &amp; BRONZE
          </text>

          {/* Door openings */}
          <line x1={-2} y1={-50.2} x2={2} y2={-50.2} stroke="#2b2620" strokeWidth={1.6} />
          <line x1={-8.1} y1={-64.0} x2={-7.0} y2={-64.0} stroke="#2b2620" strokeWidth={3.2} />
          <line x1={7.0} y1={-64.0} x2={8.1} y2={-64.0} stroke="#2b2620" strokeWidth={3.2} />
          <rect x={-8.1} y={-63.7} width={1.2} height={3.0} fill="#2b2620" />
          <rect x={6.9} y={-63.7} width={1.2} height={3.0} fill="#2b2620" />
        </g>

        {/* Building 2: National Art Gallery */}
        <g>
          <rect
            x={-57.65}
            y={-26.6}
            width={12.6}
            height={43.2}
            fill="#272226"
            stroke="#c6a25a"
            strokeWidth={0.65}
            className="map-clickable"
            onClick={() => selectById('dest-national-art')}
          />
          {/* Partition walls with center doorway gaps */}
          <line x1={-57.65} y1={2.0} x2={-52.2} y2={2.0} stroke="#c6a25a" strokeWidth={0.55} />
          <line x1={-50.5} y1={2.0} x2={-45.05} y2={2.0} stroke="#c6a25a" strokeWidth={0.55} />
          <line x1={-57.65} y1={-12.0} x2={-52.2} y2={-12.0} stroke="#c6a25a" strokeWidth={0.55} />
          <line x1={-50.5} y1={-12.0} x2={-45.05} y2={-12.0} stroke="#c6a25a" strokeWidth={0.55} />
          {/* East Entrance gap */}
          <line x1={-45.05} y1={-6.8} x2={-45.05} y2={-3.2} stroke="#23252c" strokeWidth={1.4} />
          <text x={-51.35} y={9.8} className="map-label-xs" textAnchor="middle">
            CLASSICAL ART
          </text>
          <text x={-51.35} y={-4.8} className="map-label-xs" textAnchor="middle">
            TRADITIONAL
          </text>
          <text x={-51.35} y={-19.2} className="map-label-xs" textAnchor="middle">
            CONTEMPORARY
          </text>
        </g>

        {/* Building 3: Natural History + Cultural Heritage */}
        <g>
          {/* Natural History */}
          <rect
            x={45.38}
            y={-17.6}
            width={15.2}
            height={25.2}
            fill="#1f2824"
            stroke="#c6a25a"
            strokeWidth={0.65}
            className="map-clickable"
            onClick={() => selectById('dest-natural-history')}
          />
          <rect x={51.2} y={-10.5} width={3.5} height={11.0} fill="#314138" stroke="#6a8f7b" strokeWidth={0.35} />
          <line x1={45.38} y1={-6.8} x2={45.38} y2={-3.2} stroke="#23252c" strokeWidth={1.4} />
          <line x1={60.58} y1={-6.8} x2={60.58} y2={-3.2} stroke="#23252c" strokeWidth={1.4} />
          <text x={52.98} y={-14.2} className="map-label-xs" textAnchor="middle">
            NATURAL HISTORY
          </text>

          {/* Corridor connecting Natural History -> Cultural Heritage */}
          <rect x={60.58} y={-6.8} width={10.5} height={3.6} fill="#23252c" />

          {/* Cultural Heritage */}
          <rect
            x={71.08}
            y={-26.6}
            width={12.6}
            height={43.2}
            fill="#282320"
            stroke="#c6a25a"
            strokeWidth={0.65}
            className="map-clickable"
            onClick={() => selectById('dest-cultural-heritage')}
          />
          <line x1={71.08} y1={2.0} x2={76.5} y2={2.0} stroke="#c6a25a" strokeWidth={0.55} />
          <line x1={78.2} y1={2.0} x2={83.68} y2={2.0} stroke="#c6a25a" strokeWidth={0.55} />
          <line x1={71.08} y1={-12.0} x2={76.5} y2={-12.0} stroke="#c6a25a" strokeWidth={0.55} />
          <line x1={78.2} y1={-12.0} x2={83.68} y2={-12.0} stroke="#c6a25a" strokeWidth={0.55} />
          <line x1={71.08} y1={-6.8} x2={71.08} y2={-3.2} stroke="#23252c" strokeWidth={1.4} />
          <text x={77.38} y={9.8} className="map-label-xs" textAnchor="middle">
            TEXTILES
          </text>
          <text x={77.38} y={-4.8} className="map-label-xs" textAnchor="middle">
            HANDICRAFTS
          </text>
          <text x={77.38} y={-19.2} className="map-label-xs" textAnchor="middle">
            FOLK &amp; JEWELS
          </text>
        </g>

        {/* Subtle underlying walkable corridor graph */}
        <g opacity={0.22}>
          {NAV_EDGES.map((e, i) => {
            const a = nodeLookup.get(e.from);
            const b = nodeLookup.get(e.to);
            if (!a || !b) return null;
            return (
              <line
                key={i}
                x1={a.x}
                y1={a.z}
                x2={b.x}
                y2={b.z}
                stroke="#d4af64"
                strokeWidth={0.45}
                strokeDasharray="1.2 1.2"
              />
            );
          })}
        </g>

        {/* Quick Destination Pins */}
        {!compact &&
          primaryMapDestinations.map((dest) => {
            const node = nodeLookup.get(dest.nodeId);
            if (!node) return null;
            const isSel = selectedDestination?.id === dest.id;
            return (
              <g
                key={dest.id}
                transform={`translate(${node.x}, ${node.z})`}
                className="map-clickable"
                onClick={() => onSelectDestination?.(dest)}
              >
                <circle
                  r={isSel ? 2.4 : 1.5}
                  fill={isSel ? '#f5cb6e' : '#3a3326'}
                  stroke="#e8cb88"
                  strokeWidth={0.55}
                />
                <title>{dest.name}</title>
              </g>
            );
          })}

        {/* Active A* Shortest Path Route */}
        {routePointsAttr && (
          <g>
            <polyline
              points={routePointsAttr}
              fill="none"
              stroke="#d4af64"
              strokeOpacity={0.35}
              strokeWidth={2.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points={routePointsAttr}
              fill="none"
              stroke={isNavigating ? '#ffe599' : '#d4af64'}
              strokeWidth={1.15}
              strokeDasharray={isNavigating ? undefined : '2.2 1.6'}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {/* Selected Destination Pin */}
        {selectedNode && (
          <g transform={`translate(${selectedNode.x}, ${selectedNode.z})`}>
            <circle
              r={3.2}
              fill="none"
              stroke="#6ee7b7"
              strokeWidth={0.7}
              strokeDasharray="1.4 1.0"
            />
            <circle r={1.6} fill="#34d399" stroke="#062c22" strokeWidth={0.5} />
          </g>
        )}

        {/* Live Synchronized Visitor Marker + Heading Cone */}
        <g
          transform={`translate(${visitorPose.x.toFixed(2)}, ${visitorPose.z.toFixed(2)})`}
        >
          <g transform={`rotate(${headingDeg.toFixed(1)})`}>
            <polygon
              points="0,0 12,-5.5 12,5.5"
              fill="url(#visitorConeGrad)"
            />
          </g>
          <circle
            r={2.8}
            fill="rgba(96, 165, 250, 0.25)"
          />
          <circle
            r={1.65}
            fill="#60a5fa"
            stroke="#ffffff"
            strokeWidth={0.65}
          />
        </g>
      </svg>

      {!compact && (
        <div className="map2d-legend">
          <span className="legend-item">
            <span className="legend-swatch swatch-visitor" /> You
          </span>
          <span className="legend-item">
            <span className="legend-swatch swatch-dest" /> Destination
          </span>
          <span className="legend-item">
            <span className="legend-swatch swatch-route" /> A* Route
          </span>
        </div>
      )}
    </div>
  );
}
