import {
  DestinationCategory,
  NAV_DESTINATIONS,
  NAV_EDGES,
  NAV_NODES,
  NavDestination,
  NavEdge,
  NavNode,
} from './navigationGraph';

export interface RouteWaypoint {
  x: number;
  y: number;
  z: number;
  nodeId?: string;
  zone: string;
  label?: string;
}

export interface PathResult {
  reachable: boolean;
  reason?: string;
  waypoints: RouteWaypoint[];
  totalDistance: number;
  destination: NavDestination;
}

export type ManeuverType =
  | 'straight'
  | 'left'
  | 'right'
  | 'turn-around'
  | 'enter-gallery'
  | 'arrived';

export interface TurnGuidance {
  maneuver: ManeuverType;
  instruction: string;
  subInstruction: string;
  remainingDistance: number;
  nextWaypointIndex: number;
  arrived: boolean;
  needsRecalculation: boolean;
}

interface AdjEdge {
  to: string;
  weight: number;
}

export class MuseumNavigationGraph {
  private nodeMap = new Map<string, NavNode>();
  private adjacency = new Map<string, AdjEdge[]>();

  constructor(nodes: NavNode[] = NAV_NODES, edges: NavEdge[] = NAV_EDGES) {
    for (const node of nodes) {
      this.nodeMap.set(node.id, node);
      this.adjacency.set(node.id, []);
    }

    for (const edge of edges) {
      const a = this.nodeMap.get(edge.from);
      const b = this.nodeMap.get(edge.to);
      if (!a || !b) continue;
      const dist =
        edge.weight ??
        Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);

      this.adjacency.get(a.id)?.push({ to: b.id, weight: dist });
      this.adjacency.get(b.id)?.push({ to: a.id, weight: dist });
    }
  }

  public getNode(id: string): NavNode | undefined {
    return this.nodeMap.get(id);
  }

  public getAllNodes(): NavNode[] {
    return Array.from(this.nodeMap.values());
  }

  /**
   * Finds the nearest graph node respecting room/sub-hall partitions so start
   * snapping never jumps across a solid wall.
   */
  public findNearestStartNode(x: number, z: number): NavNode | null {
    const roomNodes = this.filterNodesInCurrentRoom(x, z);
    const pool = roomNodes.length > 0 ? roomNodes : this.getAllNodes();

    let best: NavNode | null = null;
    let bestDistSq = Infinity;
    for (const node of pool) {
      const dx = node.x - x;
      const dz = node.z - z;
      const dSq = dx * dx + dz * dz;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        best = node;
      }
    }
    return best;
  }

  private filterNodesInCurrentRoom(x: number, z: number): NavNode[] {
    const all = this.getAllNodes();

    // National Art Gallery sub-rooms divided at z = 2.0 and z = -12.0
    if (x >= -57.7 && x <= -45.0 && z >= -26.7 && z <= 16.7) {
      if (z > 2.0) return all.filter((n) => n.id.startsWith('b2_classical') || n.id === 'b2_door_z2');
      if (z < -12.0) return all.filter((n) => n.id.startsWith('b2_contemp') || n.id === 'b2_door_z_neg12');
      return all.filter((n) => n.id.startsWith('b2_trad') || n.id === 'b2_entrance');
    }

    // Cultural Heritage sub-rooms divided at z = 2.0 and z = -12.0
    if (x >= 71.0 && x <= 83.7 && z >= -26.7 && z <= 16.7) {
      if (z > 2.0) return all.filter((n) => n.id.startsWith('ch_textiles') || n.id === 'ch_door_z2');
      if (z < -12.0) return all.filter((n) => n.id.startsWith('ch_folk') || n.id === 'ch_door_z_neg12');
      return all.filter((n) => n.id.startsWith('ch_handicraft') || n.id === 'ch_entrance');
    }

    // Facilities wings
    if (x >= -51.4 && x <= -4.6 && z >= 32.3 && z <= 63.8) {
      if (x < -41.0) return all.filter((n) => n.id === 'fac_bookshop' || n.id === 'fac_west_door');
      if (x > -16.8) return all.filter((n) => n.id === 'fac_cafe' || n.id === 'fac_east_door');
      return all.filter((n) => n.id.startsWith('fac_lobby') || n.id === 'fac_north_door' || n.id === 'fac_south_door');
    }

    // Building 1 interior wings
    if (x >= -24.6 && x <= -7.6 && z >= -74.7 && z <= -49.7) {
      return all.filter((n) => n.id.startsWith('dig_'));
    }
    if (x >= -7.6 && x <= 7.6 && z >= -74.8 && z <= -49.6) {
      return all.filter((n) => n.id.startsWith('b1_main') || n.id.startsWith('b1_door'));
    }
    if (x >= 7.6 && x <= 34.4 && z >= -74.6 && z <= -49.8) {
      return all.filter((n) => n.id.startsWith('arc_'));
    }

    // Natural History
    if (x >= 45.2 && x <= 60.8 && z >= -17.8 && z <= 7.8) {
      return all.filter((n) => n.id.startsWith('nh_'));
    }

    // Exterior grounds
    return all.filter(
      (n) => n.id.startsWith('ext_') || n.id.endsWith('_approach')
    );
  }

  /**
   * Executes A* shortest-path search from the visitor's current 3D position
   * to the selected destination.
   */
  public findShortestPath(
    startPos: { x: number; y: number; z: number },
    destination: NavDestination
  ): PathResult {
    const goalNode = this.nodeMap.get(destination.nodeId);
    if (!goalNode) {
      return {
        reachable: false,
        reason: `Destination "${destination.name}" is missing a valid navigation node.`,
        waypoints: [],
        totalDistance: 0,
        destination,
      };
    }

    const startNode = this.findNearestStartNode(startPos.x, startPos.z);
    if (!startNode) {
      return {
        reachable: false,
        reason: 'Unable to locate a walkable node near your current position.',
        waypoints: [],
        totalDistance: 0,
        destination,
      };
    }

    // Standard A* with open-set priority queue
    const gScore = new Map<string, number>();
    const fScore = new Map<string, number>();
    const cameFrom = new Map<string, string>();
    const openSet = new Set<string>([startNode.id]);
    const closedSet = new Set<string>();

    const heuristic = (a: NavNode, b: NavNode) =>
      Math.hypot(b.x - a.x, b.z - a.z);

    gScore.set(startNode.id, 0);
    fScore.set(startNode.id, heuristic(startNode, goalNode));

    while (openSet.size > 0) {
      let currentId: string | null = null;
      let lowestF = Infinity;
      for (const id of openSet) {
        const f = fScore.get(id) ?? Infinity;
        if (f < lowestF) {
          lowestF = f;
          currentId = id;
        }
      }

      if (!currentId) break;
      if (currentId === goalNode.id) {
        const nodeChain = reconstructNodePath(cameFrom, currentId, this.nodeMap);
        const waypoints = buildSmoothStartWaypoints(startPos, nodeChain);
        const totalDistance = computePolylineLength(waypoints);
        return {
          reachable: true,
          waypoints,
          totalDistance,
          destination,
        };
      }

      openSet.delete(currentId);
      closedSet.add(currentId);

      const currentG = gScore.get(currentId) ?? Infinity;
      const neighbors = this.adjacency.get(currentId) ?? [];
      for (const edge of neighbors) {
        if (closedSet.has(edge.to)) continue;
        const neighbor = this.nodeMap.get(edge.to);
        if (!neighbor) continue;

        const tentativeG = currentG + edge.weight;
        if (tentativeG < (gScore.get(edge.to) ?? Infinity)) {
          cameFrom.set(edge.to, currentId);
          gScore.set(edge.to, tentativeG);
          fScore.set(edge.to, tentativeG + heuristic(neighbor, goalNode));
          openSet.add(edge.to);
        }
      }
    }

    return {
      reachable: false,
      reason: `No walkable path could be found to ${destination.name}.`,
      waypoints: [],
      totalDistance: 0,
      destination,
    };
  }
}

function reconstructNodePath(
  cameFrom: Map<string, string>,
  currentId: string,
  nodeMap: Map<string, NavNode>
): NavNode[] {
  const path: NavNode[] = [];
  let cur: string | undefined = currentId;
  while (cur) {
    const node = nodeMap.get(cur);
    if (node) path.push(node);
    cur = cameFrom.get(cur);
  }
  path.reverse();
  return path;
}

function buildSmoothStartWaypoints(
  startPos: { x: number; y: number; z: number },
  nodes: NavNode[]
): RouteWaypoint[] {
  if (nodes.length === 0) return [];

  const waypoints: RouteWaypoint[] = [
    {
      x: startPos.x,
      y: startPos.y,
      z: startPos.z,
      zone: nodes[0].zone,
      label: 'Current Location',
    },
  ];

  let startIdx = 0;
  // Avoid backtracking to nodes[0] if visitor is already between nodes[0] and nodes[1]
  if (nodes.length >= 2) {
    const n0 = nodes[0];
    const n1 = nodes[1];
    const segX = n1.x - n0.x;
    const segZ = n1.z - n0.z;
    const segLenSq = segX * segX + segZ * segZ;
    if (segLenSq > 0.1) {
      const t = ((startPos.x - n0.x) * segX + (startPos.z - n0.z) * segZ) / segLenSq;
      if (t > 0.15 && t < 1.05) {
        startIdx = 1;
      }
    }
  }

  for (let i = startIdx; i < nodes.length; i++) {
    const n = nodes[i];
    // Skip redundant point if visitor is standing right on it
    const prev = waypoints[waypoints.length - 1];
    if (Math.hypot(n.x - prev.x, n.z - prev.z) < 0.35 && nodes.length > 1) {
      continue;
    }
    waypoints.push({
      x: n.x,
      y: n.y,
      z: n.z,
      nodeId: n.id,
      zone: n.zone,
      label: n.label,
    });
  }

  return waypoints;
}

export function computePolylineLength(waypoints: RouteWaypoint[]): number {
  let total = 0;
  for (let i = 1; i < waypoints.length; i++) {
    total += Math.hypot(
      waypoints[i].x - waypoints[i - 1].x,
      waypoints[i].z - waypoints[i - 1].z
    );
  }
  return total;
}

/**
 * Evaluates live visitor progress along the active route, computes turn-by-turn
 * instructions, and triggers route recalculation if the visitor strays off-path.
 */
export function evaluateTurnByTurnGuidance(
  playerPos: { x: number; z: number },
  headingXZ: { x: number; z: number },
  waypoints: RouteWaypoint[],
  destination: NavDestination,
  currentIdx: number
): TurnGuidance {
  if (waypoints.length === 0) {
    return {
      maneuver: 'arrived',
      instruction: 'No active route.',
      subInstruction: '',
      remainingDistance: 0,
      nextWaypointIndex: 0,
      arrived: false,
      needsRecalculation: false,
    };
  }

  const goal = waypoints[waypoints.length - 1];
  const distToGoal = Math.hypot(goal.x - playerPos.x, goal.z - playerPos.z);

  if (distToGoal <= destination.arrivalRadius) {
    return {
      maneuver: 'arrived',
      instruction: `You have reached your destination`,
      subInstruction: destination.name,
      remainingDistance: 0,
      nextWaypointIndex: waypoints.length - 1,
      arrived: true,
      needsRecalculation: false,
    };
  }

  // Advance waypoint index as visitor passes within 2.0m of upcoming nodes
  let idx = Math.max(1, Math.min(currentIdx, waypoints.length - 1));
  while (idx < waypoints.length - 1) {
    const wp = waypoints[idx];
    const d = Math.hypot(wp.x - playerPos.x, wp.z - playerPos.z);
    if (d < 2.0) {
      idx++;
    } else {
      break;
    }
  }

  // Check distance to current active segment to detect off-route deviation
  const prevWp = waypoints[Math.max(0, idx - 1)];
  const nextWp = waypoints[idx];
  const offRouteDist = distancePointToSegmentXZ(
    playerPos.x,
    playerPos.z,
    prevWp.x,
    prevWp.z,
    nextWp.x,
    nextWp.z
  );
  const needsRecalculation = offRouteDist > 5.5;

  // Compute remaining distance along route from visitor's current position
  const distToNext = Math.hypot(nextWp.x - playerPos.x, nextWp.z - playerPos.z);
  let remainingDistance = distToNext;
  for (let i = idx + 1; i < waypoints.length; i++) {
    remainingDistance += Math.hypot(
      waypoints[i].x - waypoints[i - 1].x,
      waypoints[i].z - waypoints[i - 1].z
    );
  }

  // Determine maneuver instruction from camera heading -> next waypoint, and upcoming turn
  const dirToNextX = nextWp.x - playerPos.x;
  const dirToNextZ = nextWp.z - playerPos.z;
  const headingAngle = signedAngleXZ(headingXZ.x, headingXZ.z, dirToNextX, dirToNextZ);

  // Check if visitor needs to turn toward the path first (> 50 deg off)
  if (Math.abs(headingAngle) > 2.15) {
    return {
      maneuver: 'turn-around',
      instruction: 'Turn around to follow the route',
      subInstruction: `Toward ${nextWp.label ?? nextWp.zone}`,
      remainingDistance,
      nextWaypointIndex: idx,
      arrived: false,
      needsRecalculation,
    };
  }
  if (headingAngle > 0.72) {
    return {
      maneuver: 'right',
      instruction: 'Turn right',
      subInstruction: `Head toward ${nextWp.label ?? nextWp.zone}`,
      remainingDistance,
      nextWaypointIndex: idx,
      arrived: false,
      needsRecalculation,
    };
  }
  if (headingAngle < -0.72) {
    return {
      maneuver: 'left',
      instruction: 'Turn left',
      subInstruction: `Head toward ${nextWp.label ?? nextWp.zone}`,
      remainingDistance,
      nextWaypointIndex: idx,
      arrived: false,
      needsRecalculation,
    };
  }

  // Check upcoming zone transition or junction turn
  if (idx < waypoints.length - 1) {
    const afterNext = waypoints[idx + 1];
    if (afterNext.zone !== prevWp.zone && distToNext < 6.5) {
      return {
        maneuver: 'enter-gallery',
        instruction: `Enter ${afterNext.zone}`,
        subInstruction: `${Math.round(distToNext)} m ahead`,
        remainingDistance,
        nextWaypointIndex: idx,
        arrived: false,
        needsRecalculation,
      };
    }

    const upcomingTurn = signedAngleXZ(
      nextWp.x - prevWp.x,
      nextWp.z - prevWp.z,
      afterNext.x - nextWp.x,
      afterNext.z - nextWp.z
    );

    if (distToNext < 7.5) {
      if (upcomingTurn > 0.55) {
        return {
          maneuver: 'right',
          instruction: `Turn right in ${Math.max(1, Math.round(distToNext))} m`,
          subInstruction: afterNext.label ?? afterNext.zone,
          remainingDistance,
          nextWaypointIndex: idx,
          arrived: false,
          needsRecalculation,
        };
      }
      if (upcomingTurn < -0.55) {
        return {
          maneuver: 'left',
          instruction: `Turn left in ${Math.max(1, Math.round(distToNext))} m`,
          subInstruction: afterNext.label ?? afterNext.zone,
          remainingDistance,
          nextWaypointIndex: idx,
          arrived: false,
          needsRecalculation,
        };
      }
    }
  }

  if (nextWp.zone !== prevWp.zone && distToNext < 6.0) {
    return {
      maneuver: 'enter-gallery',
      instruction: `Enter ${nextWp.zone}`,
      subInstruction: `Continue ${Math.max(1, Math.round(remainingDistance))} m to destination`,
      remainingDistance,
      nextWaypointIndex: idx,
      arrived: false,
      needsRecalculation,
    };
  }

  return {
    maneuver: 'straight',
    instruction: 'Continue straight',
    subInstruction:
      idx === waypoints.length - 1
        ? `Approaching ${destination.name}`
        : `Toward ${nextWp.label ?? nextWp.zone} (${Math.max(1, Math.round(distToNext))} m)`,
    remainingDistance,
    nextWaypointIndex: idx,
    arrived: false,
    needsRecalculation,
  };
}

/**
 * Signed angle in radians from vector A to vector B in XZ plane (Three.js: +X right, -Z forward).
 * Positive = turn right (clockwise from top-down view), Negative = turn left (counter-clockwise).
 */
function signedAngleXZ(ax: number, az: number, bx: number, bz: number): number {
  const la = Math.hypot(ax, az);
  const lb = Math.hypot(bx, bz);
  if (la < 1e-5 || lb < 1e-5) return 0;
  const nax = ax / la;
  const naz = az / la;
  const nbx = bx / lb;
  const nbz = bz / lb;
  const dot = Math.max(-1, Math.min(1, nax * nbx + naz * nbz));
  // In Three.js XZ (+X east, -Z north): nax * nbz - naz * nbx is +1 for right turn, -1 for left turn
  const cross = nax * nbz - naz * nbx;
  return Math.atan2(cross, dot);
}

function distancePointToSegmentXZ(
  px: number,
  pz: number,
  x0: number,
  z0: number,
  x1: number,
  z1: number
): number {
  const sx = x1 - x0;
  const sz = z1 - z0;
  const lenSq = sx * sx + sz * sz;
  if (lenSq < 1e-6) return Math.hypot(px - x0, pz - z0);
  const t = Math.max(0, Math.min(1, ((px - x0) * sx + (pz - z0) * sz) / lenSq));
  return Math.hypot(px - (x0 + t * sx), pz - (z0 + t * sz));
}

export function searchDestinations(
  query: string,
  category: DestinationCategory | 'All' = 'All'
): NavDestination[] {
  const q = query.trim().toLowerCase();
  return NAV_DESTINATIONS.filter((dest) => {
    if (category !== 'All' && dest.category !== category) return false;
    if (!q) return true;
    return (
      dest.name.toLowerCase().includes(q) ||
      dest.category.toLowerCase().includes(q) ||
      dest.zone.toLowerCase().includes(q) ||
      dest.description.toLowerCase().includes(q) ||
      dest.keywords.some((kw) => kw.includes(q))
    );
  });
}

export const museumNavGraph = new MuseumNavigationGraph();
