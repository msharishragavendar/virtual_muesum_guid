export interface SpawnPoint {
  id: string;
  label: string;
  subtitle: string;
  position: [number, number, number];
  /** World-space point the visitor initially faces */
  lookAt: [number, number, number];
  /** Optional node name prefixes to hide only when inside a specific enclosed building shell */
  hideExteriorShellPrefix?: string;
}

export interface AABBOverride {
  id: string;
  min: [number, number, number];
  max: [number, number, number];
}

export const MUSEUM_CONFIG = {
  modelPath: '/models/complete_museum.glb',

  /** Visitor physical dimensions (1 Three.js unit = 1 meter in this GLB) */
  visitor: {
    eyeHeight: 1.68,
    bodyHeight: 1.78,
    collisionRadius: 0.42,
    maxStepHeight: 0.45,
    walkSpeed: 4.6,
    sprintSpeed: 8.8,
    movementSmoothing: 14.0,
    floorSmoothing: 16.0,
  },

  /** Outer safety boundary within the 420m x 420m grounds */
  worldBounds: {
    minX: -195,
    maxX: 195,
    minZ: -195,
    maxZ: 195,
    fallbackFloorY: 0,
  },

  /**
   * Primary Visitor Entrance:
   * Positioned on the granite approach promenade (Pathways__granite, y = 0.12..0.24)
   * just south of the Main Visitor Gate (Main_Visitor_Gate at z = 85.0, opening x = -3.75..3.75),
   * facing North (-Z) straight through the gate toward the Ticket Offices (z = 72)
   * and the Main Museum facade (z = -50.6).
   */
  initialSpawn: {
    id: 'main-visitor-gate',
    label: 'Main Visitor Gate',
    subtitle: 'Grand Entrance Promenade',
    position: [0, 0.24, 91.5] as [number, number, number],
    lookAt: [0, 2.8, 60] as [number, number, number],
  },

  /**
   * Lighting settings calibrated to preserve original GLB materials
   * while providing balanced exterior daylight and interior gallery clarity.
   */
  lighting: {
    ambientIntensity: 0.55,
    hemisphereIntensity: 0.65,
    sunIntensity: 1.85,
    sunPosition: [75, 110, 85] as [number, number, number],
    maxActiveAccentLights: 10,
    accentLightMaxDistance: 32,
  },

  /**
   * Rendering & performance settings
   */
  rendering: {
    dpr: [1, 2] as [number, number],
    fov: 62,
    near: 0.22,
    far: 360,
    toneMappingExposure: 1.05,
  },
} as const;

/**
 * Verified architectural zones and gallery waypoints derived from complete_museum.glb.
 * Allows visitors to walk continuously outdoors or jump directly to interior exhibition wings
 * (note: exterior building shells in mod_museum_exterior enclose Buildings 1, 2, and 3).
 */
export const MUSEUM_WAYPOINTS: SpawnPoint[] = [
  {
    id: 'main-visitor-gate',
    label: 'Main Visitor Gate',
    subtitle: 'Grand South Entrance',
    position: [0, 0.24, 91.5],
    lookAt: [0, 2.8, 60],
  },
  {
    id: 'courtyard-plaza',
    label: 'Central Courtyard',
    subtitle: 'Fountain & Gardens',
    position: [0, 0.12, 12.0],
    lookAt: [0, 2.5, -20],
  },
  {
    id: 'main-gallery',
    label: 'Main Gallery',
    subtitle: 'Central Exhibition Hall',
    position: [0, 0.0, -52.5],
    lookAt: [0, 1.65, -62.2],
  },
  {
    id: 'digital-experience',
    label: 'Digital Experience',
    subtitle: 'Interactive & Hologram Wing',
    position: [-11.5, 0.0, -62.2],
    lookAt: [-17.1, 1.65, -62.2],
  },
  {
    id: 'archaeology-bronze',
    label: 'Archaeology & Bronze',
    subtitle: 'East Wing Exhibition',
    position: [13.5, 0.0, -62.2],
    lookAt: [21.0, 1.65, -62.2],
  },
  {
    id: 'national-art',
    label: 'National Art Gallery',
    subtitle: 'West Building Exhibition',
    position: [-51.35, 0.0, 11.0],
    lookAt: [-51.35, 1.65, -5.0],
  },
  {
    id: 'natural-history',
    label: 'Natural History',
    subtitle: 'East Building — Titanosaur Hall',
    position: [52.98, 0.0, 4.5],
    lookAt: [52.98, 1.85, -5.0],
  },
  {
    id: 'cultural-heritage',
    label: 'Cultural Heritage',
    subtitle: 'Textiles, Craft & Folk Art',
    position: [77.38, 0.0, 12.0],
    lookAt: [77.38, 1.65, -5.0],
  },
  {
    id: 'museum-facilities',
    label: 'Visitor Facilities',
    subtitle: 'Cafe, Bookshop & Lounge',
    position: [-29.0, 0.0, 56.0],
    lookAt: [-29.0, 1.65, 45.0],
  },
];

/**
 * Node-name patterns used to classify GLB meshes for collision and ground detection.
 * Adjustable if future GLB revisions add or rename architectural elements.
 */
export const COLLISION_CLASSIFICATION = {
  /** Walkable floor surfaces (used for ground height raycasting/projection) */
  floorPatterns: [
    'Ground__grass',
    'Ground__earth',
    'Ground__asphalt',
    'Pathways__paving',
    'Pathways__granite',
    'Entrance_Anchors__marble',
    'arch_floor_marble_polished',
    'arch_floor_inlay_stone',
    'floor_medallion',
    'Hall_Shell_0/floor',
    'VR_Floor_Mat',
    'Floor_Wayfinding',
    'floorA',
    'floorB',
    'floor#1',
    'floor_paths',
    '/floor',
    'grout',
  ],

  /**
   * Exterior building shell meshes that overlap interior galleries in world space.
   * When the visitor is inside a building wing, these shell volumes should not trap
   * the player inside solid plinth geometry.
   */
  overlappingBuildingShellPatterns: [
    'Building1_Main_Museum__paving',
    'Building1_Main_Museum__red_brick',
    'Building1_Main_Museum__cream',
    'Building1_Main_Museum__glass',
    'Building1_Main_Museum__recess',
    'Building1_Main_Museum__wood',
    'Building1_Main_Museum__door_brass',
    'Building2_Art_Sculpture_Gallery__paving',
    'Building2_Art_Sculpture_Gallery__sandstone',
    'Building2_Art_Sculpture_Gallery__cream',
    'Building2_Art_Sculpture_Gallery__glass',
    'Building2_Art_Sculpture_Gallery__recess',
    'Building2_Art_Sculpture_Gallery__wood',
    'Building2_Art_Sculpture_Gallery__door_brass',
    'Building3_Heritage_NaturalHistory__paving',
    'Building3_Heritage_NaturalHistory__red_brick',
    'Building3_Heritage_NaturalHistory__cream',
    'Building3_Heritage_NaturalHistory__glass',
    'Building3_Heritage_NaturalHistory__recess',
    'Building3_Heritage_NaturalHistory__wood',
    'Building3_Heritage_NaturalHistory__door_brass',
  ],

  /** Non-collidable decorative, ceiling, lighting, and foliage canopy meshes */
  ignorePatterns: [
    'ceiling',
    'ceil',
    'rosette',
    'lantern',
    'cornice',
    'frieze',
    'clerestory',
    'spotlight',
    'Spot_',
    'stem_',
    'fixture',
    'lens',
    'lamp',
    'foliage',
    'palm',
    'flower_',
    'holo_beam',
    'Sign_Title',
    'Sign_Exit',
    'Sign_AI',
    'Sign_VR',
    'Sign_Learning',
    'Sign_FolkArt',
    'Sign_Music',
    'Sign_Cultural',
    'sign_',
    'Wall_Screen',
    'Wall_Monitor',
    'North_Video_Wall',
    'Welcome_Screen',
    'wallart_',
    'Painting_',
    'relief_',
    'led_',
    'strip',
    'jali',
  ],
};

/**
 * Optional manual collision boxes for areas needing explicit boundaries
 * (e.g., exterior fountain basin, outer ticket counters, or stairs side guards).
 */
export const MANUAL_COLLISION_BOXES: AABBOverride[] = [
  // Central courtyard fountain basin at [0, 0..2.2, -5]
  {
    id: 'courtyard-fountain',
    min: [-4.1, 0.0, -9.1],
    max: [4.1, 2.5, -0.9],
  },
];
