export type NavNodeKind =
  | 'entrance'
  | 'corridor'
  | 'intersection'
  | 'gallery'
  | 'artifact'
  | 'facility'
  | 'exit';

export type DestinationCategory =
  | 'Gallery'
  | 'Exhibition Hall'
  | 'Artifact'
  | 'Restrooms'
  | 'Ticket Counter'
  | 'Exit';

export interface NavNode {
  id: string;
  x: number;
  y: number;
  z: number;
  zone: string;
  kind: NavNodeKind;
  label?: string;
}

export interface NavEdge {
  from: string;
  to: string;
  /** Optional explicit distance weight override; defaults to 3D Euclidean distance */
  weight?: number;
}

export interface NavDestination {
  id: string;
  nodeId: string;
  name: string;
  category: DestinationCategory;
  zone: string;
  description: string;
  keywords: string[];
  /** World-space arrival threshold radius in meters */
  arrivalRadius: number;
  /** Exact highlight position in 3D (defaults to the target node's coordinates) */
  highlightPos?: [number, number, number];
}

/**
 * Walkable navigation nodes derived directly from complete_museum.glb coordinates,
 * verified against building walls, partition doorways, and exhibit pedestals.
 */
export const NAV_NODES: NavNode[] = [
  // === EXTERIOR ENTRANCE, TICKET PLAZA & COURTYARD ===
  { id: 'ext_gate_outside', x: 0, y: 0.24, z: 91.5, zone: 'Main Visitor Gate', kind: 'entrance', label: 'Main Visitor Gate' },
  { id: 'ext_gate_arch', x: 0, y: 0.24, z: 85.0, zone: 'Main Visitor Gate', kind: 'exit', label: 'Museum Main Exit Gate' },
  { id: 'ext_ticket_plaza', x: 0, y: 0.24, z: 75.5, zone: 'Ticket Plaza', kind: 'intersection', label: 'Ticket Plaza' },
  { id: 'ext_ticket_west', x: -6.0, y: 0.12, z: 76.2, zone: 'Ticket Plaza', kind: 'facility', label: 'West Ticket Counter' },
  { id: 'ext_ticket_east', x: 6.0, y: 0.12, z: 76.2, zone: 'Ticket Plaza', kind: 'facility', label: 'East Ticket Counter' },
  { id: 'ext_promenade_south', x: 0, y: 0.24, z: 62.0, zone: 'Museum Grounds & Gardens', kind: 'intersection' },
  { id: 'ext_promenade_mid', x: 0, y: 0.24, z: 31.0, zone: 'Museum Grounds & Gardens', kind: 'intersection' },
  { id: 'ext_plaza_south', x: 0, y: 0.24, z: 6.0, zone: 'Museum Grounds & Gardens', kind: 'intersection' },
  { id: 'ext_fountain_west', x: -6.5, y: 0.12, z: -5.0, zone: 'Museum Grounds & Gardens', kind: 'intersection' },
  { id: 'ext_fountain_east', x: 6.5, y: 0.12, z: -5.0, zone: 'Museum Grounds & Gardens', kind: 'intersection' },
  { id: 'ext_plaza_north', x: 0, y: 0.24, z: -15.0, zone: 'Museum Grounds & Gardens', kind: 'intersection' },
  { id: 'ext_b1_foot', x: 0, y: 0.24, z: -42.5, zone: 'Museum Grounds & Gardens', kind: 'corridor' },
  { id: 'ext_b1_steps', x: 0, y: 1.0, z: -48.5, zone: 'Main Museum Entrance', kind: 'entrance' },

  // === VISITOR FACILITIES PAVILION (mod_museum_facilities) ===
  { id: 'fac_south_approach', x: -29.0, y: 0.12, z: 62.5, zone: 'Museum Grounds & Gardens', kind: 'corridor' },
  { id: 'fac_south_door', x: -29.0, y: 0.0, z: 59.5, zone: 'Visitor Facilities', kind: 'entrance' },
  { id: 'fac_north_approach', x: -29.0, y: 0.12, z: 31.0, zone: 'Museum Grounds & Gardens', kind: 'corridor' },
  { id: 'fac_north_door', x: -29.0, y: 0.0, z: 39.2, zone: 'Visitor Facilities', kind: 'entrance' },
  { id: 'fac_lobby_north', x: -29.0, y: 0.0, z: 42.0, zone: 'Visitor Facilities', kind: 'intersection' },
  { id: 'fac_lobby_center', x: -29.0, y: 0.0, z: 46.5, zone: 'Visitor Facilities', kind: 'facility', label: 'Visitor Facilities Lobby' },
  { id: 'fac_lobby_east_ap', x: -29.0, y: 0.0, z: 44.8, zone: 'Visitor Facilities', kind: 'corridor' },
  { id: 'fac_lobby_south', x: -29.0, y: 0.0, z: 54.0, zone: 'Visitor Facilities', kind: 'corridor' },
  { id: 'fac_west_door', x: -41.2, y: 0.0, z: 46.5, zone: 'Visitor Facilities', kind: 'corridor' },
  { id: 'fac_bookshop', x: -44.5, y: 0.0, z: 46.5, zone: 'Visitor Facilities', kind: 'facility', label: 'Museum Bookshop & Restrooms West' },
  { id: 'fac_east_door', x: -16.8, y: 0.0, z: 45.8, zone: 'Visitor Facilities', kind: 'corridor' },
  { id: 'fac_cafe', x: -12.0, y: 0.0, z: 45.8, zone: 'Visitor Facilities', kind: 'facility', label: 'Museum Cafe & Restrooms East' },

  // === BUILDING 1: MAIN GALLERY HALL (mod_main_gallery) ===
  { id: 'b1_main_entrance', x: 0, y: 0.0, z: -51.5, zone: 'Main Gallery Hall', kind: 'entrance', label: 'Main Gallery Entrance' },
  { id: 'b1_main_south', x: 0, y: 0.0, z: -56.5, zone: 'Main Gallery Hall', kind: 'intersection' },
  { id: 'b1_main_e04', x: -2.6, y: 0.0, z: -56.5, zone: 'Main Gallery Hall', kind: 'artifact', label: 'Terracotta Vessel (E04)' },
  { id: 'b1_main_e05', x: 2.6, y: 0.0, z: -56.5, zone: 'Main Gallery Hall', kind: 'artifact', label: 'Painted Ceramic Jar (E05)' },
  { id: 'b1_main_west_center', x: -3.2, y: 0.0, z: -62.2, zone: 'Main Gallery Hall', kind: 'intersection' },
  { id: 'b1_main_east_center', x: 3.2, y: 0.0, z: -62.2, zone: 'Main Gallery Hall', kind: 'intersection' },
  { id: 'b1_main_e01_view', x: 0, y: 0.0, z: -59.8, zone: 'Main Gallery Hall', kind: 'artifact', label: 'Chola Bronze Deity (E01)' },
  { id: 'b1_main_north', x: 0, y: 0.0, z: -68.2, zone: 'Main Gallery Hall', kind: 'intersection' },
  { id: 'b1_main_e10', x: 0, y: 0.0, z: -69.0, zone: 'Main Gallery Hall', kind: 'artifact', label: 'Royal Manuscript & Gold Case (E10)' },
  { id: 'b1_main_e10_west', x: -2.4, y: 0.0, z: -70.8, zone: 'Main Gallery Hall', kind: 'corridor' },
  { id: 'b1_main_e10_east', x: 2.4, y: 0.0, z: -70.8, zone: 'Main Gallery Hall', kind: 'corridor' },
  { id: 'b1_main_north_exit', x: 0, y: 0.0, z: -72.8, zone: 'Main Gallery Hall', kind: 'exit', label: 'Main Gallery North Exit' },
  { id: 'b1_door_west', x: -7.0, y: 0.0, z: -62.2, zone: 'Main Gallery Hall', kind: 'corridor' },
  { id: 'b1_door_east', x: 7.0, y: 0.0, z: -62.2, zone: 'Main Gallery Hall', kind: 'corridor' },

  // === BUILDING 1: DIGITAL EXPERIENCE WING (mod_digital_experience) ===
  { id: 'dig_entry', x: -9.5, y: 0.0, z: -62.2, zone: 'Digital Experience Wing', kind: 'entrance' },
  { id: 'dig_east_hub', x: -13.0, y: 0.0, z: -62.2, zone: 'Digital Experience Wing', kind: 'intersection' },
  { id: 'dig_ai_kiosk', x: -11.5, y: 0.0, z: -59.5, zone: 'Digital Experience Wing', kind: 'facility', label: 'AI Assistant Kiosk' },
  { id: 'dig_south_aisle', x: -17.1, y: 0.0, z: -55.8, zone: 'Digital Experience Wing', kind: 'gallery', label: 'Hologram Stations' },
  { id: 'dig_vr_zone', x: -20.8, y: 0.0, z: -55.8, zone: 'Digital Experience Wing', kind: 'gallery', label: 'VR Experience Zone' },
  { id: 'dig_west_corner_s', x: -22.4, y: 0.0, z: -55.8, zone: 'Digital Experience Wing', kind: 'corridor' },
  { id: 'dig_west_hub', x: -22.2, y: 0.0, z: -62.2, zone: 'Digital Experience Wing', kind: 'intersection' },
  { id: 'dig_north_aisle', x: -17.1, y: 0.0, z: -68.4, zone: 'Digital Experience Wing', kind: 'gallery', label: 'Interactive Learning Theater' },
  { id: 'dig_north_east_ap', x: -11.5, y: 0.0, z: -68.4, zone: 'Digital Experience Wing', kind: 'corridor' },
  { id: 'dig_learning_counter', x: -12.0, y: 0.0, z: -70.5, zone: 'Digital Experience Wing', kind: 'facility', label: 'Interactive Tablets Counter' },

  // === BUILDING 1: ARCHAEOLOGY & BRONZE GALLERY (mod_archaeology_bronze_gallery) ===
  { id: 'arc_entry', x: 11.5, y: 0.0, z: -62.2, zone: 'Archaeology & Bronze Gallery', kind: 'entrance' },
  { id: 'arc_west_hub', x: 15.5, y: 0.0, z: -62.2, zone: 'Archaeology & Bronze Gallery', kind: 'intersection' },
  { id: 'arc_south_aisle', x: 21.0, y: 0.0, z: -54.5, zone: 'Archaeology & Bronze Gallery', kind: 'artifact', label: 'Ancient Pottery, Gold & Terracotta' },
  { id: 'arc_north_aisle', x: 21.0, y: 0.0, z: -69.5, zone: 'Archaeology & Bronze Gallery', kind: 'gallery', label: 'Bronze Gallery North Promenade' },
  { id: 'arc_east_hub', x: 26.2, y: 0.0, z: -62.2, zone: 'Archaeology & Bronze Gallery', kind: 'artifact', label: 'Central Bronze Sculpture' },
  { id: 'arc_east_exit', x: 29.5, y: 0.0, z: -62.2, zone: 'Archaeology & Bronze Gallery', kind: 'exit', label: 'Archaeology Gallery East Exit' },

  // === BUILDING 2: NATIONAL ART GALLERY (mod_national_art_gallery) ===
  { id: 'b2_plaza_approach', x: -42.5, y: 0.12, z: -5.0, zone: 'Museum Grounds & Gardens', kind: 'corridor' },
  { id: 'b2_entrance', x: -45.5, y: 0.0, z: -5.0, zone: 'National Art Gallery', kind: 'entrance' },
  { id: 'b2_trad_east', x: -48.2, y: 0.0, z: -5.0, zone: 'National Art Gallery', kind: 'gallery', label: 'Traditional Indian Art Hall' },
  { id: 'b2_trad_north_door_ap', x: -48.2, y: 0.0, z: 0.8, zone: 'National Art Gallery', kind: 'corridor' },
  { id: 'b2_door_z2', x: -51.35, y: 0.0, z: 2.0, zone: 'National Art Gallery', kind: 'corridor' },
  { id: 'b2_classical_south', x: -51.35, y: 0.0, z: 3.6, zone: 'National Art Gallery', kind: 'intersection' },
  { id: 'b2_classical_east', x: -48.2, y: 0.0, z: 9.3, zone: 'National Art Gallery', kind: 'gallery', label: 'Classical Indian Painting Hall' },
  { id: 'b2_classical_west', x: -54.5, y: 0.0, z: 9.3, zone: 'National Art Gallery', kind: 'artifact', label: 'Mughal & Rajput Miniatures' },
  { id: 'b2_classical_north', x: -51.35, y: 0.0, z: 14.8, zone: 'National Art Gallery', kind: 'artifact', label: 'Classical Deities & Buddha Sculptures' },
  { id: 'b2_trad_west', x: -54.5, y: 0.0, z: -5.0, zone: 'National Art Gallery', kind: 'artifact', label: 'Madhubani & Warli Folk Paintings' },
  { id: 'b2_trad_south_door_ap', x: -48.2, y: 0.0, z: -10.8, zone: 'National Art Gallery', kind: 'corridor' },
  { id: 'b2_door_z_neg12', x: -51.35, y: 0.0, z: -12.0, zone: 'National Art Gallery', kind: 'corridor' },
  { id: 'b2_contemp_north', x: -51.35, y: 0.0, z: -13.6, zone: 'National Art Gallery', kind: 'intersection' },
  { id: 'b2_contemp_east', x: -48.2, y: 0.0, z: -19.3, zone: 'National Art Gallery', kind: 'gallery', label: 'Contemporary Indian Art Hall' },
  { id: 'b2_contemp_west', x: -54.5, y: 0.0, z: -19.3, zone: 'National Art Gallery', kind: 'artifact', label: 'Contemporary Paintings & Sculptures' },
  { id: 'b2_contemp_south', x: -51.35, y: 0.0, z: -24.8, zone: 'National Art Gallery', kind: 'artifact', label: 'Contemporary Sculpture Courtyard' },

  // === BUILDING 3: NATURAL HISTORY GALLERY (mod_natural_history) ===
  { id: 'b3_plaza_approach', x: 42.5, y: 0.12, z: -5.0, zone: 'Museum Grounds & Gardens', kind: 'corridor' },
  { id: 'nh_entrance', x: 45.7, y: 0.0, z: -5.0, zone: 'Natural History Gallery', kind: 'entrance' },
  { id: 'nh_west_center', x: 48.8, y: 0.0, z: -5.0, zone: 'Natural History Gallery', kind: 'gallery', label: 'Natural History — Titanosaur View' },
  { id: 'nh_west_south', x: 48.8, y: 0.0, z: 2.4, zone: 'Natural History Gallery', kind: 'artifact', label: 'Dolphin, Gharial & Marine Life' },
  { id: 'nh_south_east', x: 56.2, y: 0.0, z: 2.4, zone: 'Natural History Gallery', kind: 'artifact', label: 'Wildlife Diorama & Reptiles' },
  { id: 'nh_east_center', x: 56.2, y: 0.0, z: -5.0, zone: 'Natural History Gallery', kind: 'intersection' },
  { id: 'nh_west_north', x: 48.8, y: 0.0, z: -12.6, zone: 'Natural History Gallery', kind: 'artifact', label: 'Fossils, Rocks & Avian Cabinet' },
  { id: 'nh_north_east', x: 56.2, y: 0.0, z: -12.6, zone: 'Natural History Gallery', kind: 'artifact', label: 'Elephant & Tiger Skeletons & Minerals' },
  { id: 'nh_east_exit', x: 60.3, y: 0.0, z: -5.0, zone: 'Natural History Gallery', kind: 'corridor' },

  // === BUILDING 3 EAST: CULTURAL HERITAGE GALLERY (mod_cultural_heritage) ===
  { id: 'ch_bridge_mid', x: 65.8, y: 0.0, z: -5.0, zone: 'Heritage Connector', kind: 'corridor' },
  { id: 'ch_entrance', x: 71.2, y: 0.0, z: -5.0, zone: 'Cultural Heritage Gallery', kind: 'entrance' },
  { id: 'ch_handicraft_west', x: 74.2, y: 0.0, z: -5.0, zone: 'Cultural Heritage Gallery', kind: 'gallery', label: 'Handicrafts, Pottery & Carved Woodwork' },
  { id: 'ch_handicraft_cross', x: 74.2, y: 0.0, z: 0.0, zone: 'Cultural Heritage Gallery', kind: 'corridor' },
  { id: 'ch_handicraft_cross_e', x: 80.6, y: 0.0, z: 0.0, zone: 'Cultural Heritage Gallery', kind: 'corridor' },
  { id: 'ch_handicraft_east', x: 80.6, y: 0.0, z: -5.0, zone: 'Cultural Heritage Gallery', kind: 'artifact', label: 'Bidriware, Brass & Jharokha Arch' },
  { id: 'ch_handicraft_n_ap', x: 74.2, y: 0.0, z: 0.8, zone: 'Cultural Heritage Gallery', kind: 'corridor' },
  { id: 'ch_door_z2', x: 77.38, y: 0.0, z: 2.0, zone: 'Cultural Heritage Gallery', kind: 'corridor' },
  { id: 'ch_textiles_south', x: 77.38, y: 0.0, z: 3.6, zone: 'Cultural Heritage Gallery', kind: 'intersection' },
  { id: 'ch_textiles_center', x: 74.2, y: 0.0, z: 9.3, zone: 'Cultural Heritage Gallery', kind: 'gallery', label: 'Textiles & Silk Weaving Hall' },
  { id: 'ch_textiles_east', x: 80.6, y: 0.0, z: 9.3, zone: 'Cultural Heritage Gallery', kind: 'artifact', label: 'Banarasi, Kanjeevaram & Ikat Textiles' },
  { id: 'ch_handicraft_s_ap', x: 74.2, y: 0.0, z: -10.8, zone: 'Cultural Heritage Gallery', kind: 'corridor' },
  { id: 'ch_door_z_neg12', x: 77.38, y: 0.0, z: -12.0, zone: 'Cultural Heritage Gallery', kind: 'corridor' },
  { id: 'ch_folk_north', x: 77.38, y: 0.0, z: -13.6, zone: 'Cultural Heritage Gallery', kind: 'intersection' },
  { id: 'ch_folk_north_e', x: 80.6, y: 0.0, z: -13.6, zone: 'Cultural Heritage Gallery', kind: 'corridor' },
  { id: 'ch_folk_west', x: 74.2, y: 0.0, z: -19.5, zone: 'Cultural Heritage Gallery', kind: 'artifact', label: 'Folk Art — Madhubani, Warli & Gond' },
  { id: 'ch_folk_east', x: 80.6, y: 0.0, z: -19.5, zone: 'Cultural Heritage Gallery', kind: 'artifact', label: 'Classical Music, Jewellery & Manuscripts' },
];

/**
 * Bidirectional walkable edges connecting nodes without passing through walls or display cases.
 */
export const NAV_EDGES: NavEdge[] = [
  // Exterior promenade & Ticket Plaza
  { from: 'ext_gate_outside', to: 'ext_gate_arch' },
  { from: 'ext_gate_arch', to: 'ext_ticket_plaza' },
  { from: 'ext_ticket_plaza', to: 'ext_ticket_west' },
  { from: 'ext_ticket_plaza', to: 'ext_ticket_east' },
  { from: 'ext_ticket_plaza', to: 'ext_promenade_south' },
  { from: 'ext_promenade_south', to: 'ext_promenade_mid' },
  { from: 'ext_promenade_mid', to: 'ext_plaza_south' },
  { from: 'ext_plaza_south', to: 'ext_fountain_west' },
  { from: 'ext_plaza_south', to: 'ext_fountain_east' },
  { from: 'ext_fountain_west', to: 'ext_plaza_north' },
  { from: 'ext_fountain_east', to: 'ext_plaza_north' },
  { from: 'ext_plaza_north', to: 'ext_b1_foot' },
  { from: 'ext_b1_foot', to: 'ext_b1_steps' },
  { from: 'ext_b1_steps', to: 'b1_main_entrance' },

  // Courtyard -> Building 2, Building 3, and Facilities
  { from: 'ext_fountain_west', to: 'b2_plaza_approach' },
  { from: 'b2_plaza_approach', to: 'b2_entrance' },
  { from: 'b2_entrance', to: 'b2_trad_east' },

  { from: 'ext_fountain_east', to: 'b3_plaza_approach' },
  { from: 'b3_plaza_approach', to: 'nh_entrance' },
  { from: 'nh_entrance', to: 'nh_west_center' },

  { from: 'ext_promenade_south', to: 'fac_south_approach' },
  { from: 'fac_south_approach', to: 'fac_south_door' },
  { from: 'fac_south_door', to: 'fac_lobby_south' },
  { from: 'ext_promenade_mid', to: 'fac_north_approach' },
  { from: 'fac_north_approach', to: 'fac_north_door' },
  { from: 'fac_north_door', to: 'fac_lobby_north' },
  { from: 'fac_lobby_north', to: 'fac_lobby_center' },
  { from: 'fac_lobby_center', to: 'fac_lobby_south' },
  { from: 'fac_lobby_center', to: 'fac_west_door' },
  { from: 'fac_west_door', to: 'fac_bookshop' },
  { from: 'fac_lobby_north', to: 'fac_lobby_east_ap' },
  { from: 'fac_lobby_center', to: 'fac_lobby_east_ap' },
  { from: 'fac_lobby_east_ap', to: 'fac_east_door' },
  { from: 'fac_east_door', to: 'fac_cafe' },

  // Main Gallery Hall
  { from: 'b1_main_entrance', to: 'b1_main_south' },
  { from: 'b1_main_south', to: 'b1_main_e04' },
  { from: 'b1_main_south', to: 'b1_main_e05' },
  { from: 'b1_main_south', to: 'b1_main_e01_view' },
  { from: 'b1_main_south', to: 'b1_main_west_center' },
  { from: 'b1_main_south', to: 'b1_main_east_center' },
  { from: 'b1_main_e01_view', to: 'b1_main_west_center' },
  { from: 'b1_main_e01_view', to: 'b1_main_east_center' },
  { from: 'b1_main_west_center', to: 'b1_main_north' },
  { from: 'b1_main_east_center', to: 'b1_main_north' },
  { from: 'b1_main_north', to: 'b1_main_e10' },
  { from: 'b1_main_north', to: 'b1_main_e10_west' },
  { from: 'b1_main_north', to: 'b1_main_e10_east' },
  { from: 'b1_main_e10_west', to: 'b1_main_north_exit' },
  { from: 'b1_main_e10_east', to: 'b1_main_north_exit' },
  { from: 'b1_main_west_center', to: 'b1_door_west' },
  { from: 'b1_main_east_center', to: 'b1_door_east' },

  // Digital Experience Wing
  { from: 'b1_door_west', to: 'dig_entry' },
  { from: 'dig_entry', to: 'dig_east_hub' },
  { from: 'dig_east_hub', to: 'dig_ai_kiosk' },
  { from: 'dig_ai_kiosk', to: 'dig_south_aisle' },
  { from: 'dig_east_hub', to: 'dig_south_aisle' },
  { from: 'dig_south_aisle', to: 'dig_vr_zone' },
  { from: 'dig_vr_zone', to: 'dig_west_corner_s' },
  { from: 'dig_west_corner_s', to: 'dig_west_hub' },
  { from: 'dig_west_hub', to: 'dig_north_aisle' },
  { from: 'dig_north_aisle', to: 'dig_north_east_ap' },
  { from: 'dig_north_east_ap', to: 'dig_learning_counter' },
  { from: 'dig_north_east_ap', to: 'dig_entry' },

  // Archaeology & Bronze Gallery
  { from: 'b1_door_east', to: 'arc_entry' },
  { from: 'arc_entry', to: 'arc_west_hub' },
  { from: 'arc_west_hub', to: 'arc_south_aisle' },
  { from: 'arc_west_hub', to: 'arc_north_aisle' },
  { from: 'arc_south_aisle', to: 'arc_east_hub' },
  { from: 'arc_north_aisle', to: 'arc_east_hub' },
  { from: 'arc_east_hub', to: 'arc_east_exit' },

  // National Art Gallery (routed through verified center partition doorways)
  { from: 'b2_trad_east', to: 'b2_trad_north_door_ap' },
  { from: 'b2_trad_east', to: 'b2_trad_south_door_ap' },
  { from: 'b2_trad_north_door_ap', to: 'b2_door_z2' },
  { from: 'b2_door_z2', to: 'b2_classical_south' },
  { from: 'b2_classical_south', to: 'b2_classical_east' },
  { from: 'b2_classical_south', to: 'b2_classical_west' },
  { from: 'b2_classical_east', to: 'b2_classical_north' },
  { from: 'b2_classical_west', to: 'b2_classical_north' },
  { from: 'b2_trad_north_door_ap', to: 'b2_trad_west' },
  { from: 'b2_trad_south_door_ap', to: 'b2_trad_west' },
  { from: 'b2_trad_south_door_ap', to: 'b2_door_z_neg12' },
  { from: 'b2_door_z_neg12', to: 'b2_contemp_north' },
  { from: 'b2_contemp_north', to: 'b2_contemp_east' },
  { from: 'b2_contemp_north', to: 'b2_contemp_west' },
  { from: 'b2_contemp_east', to: 'b2_contemp_south' },
  { from: 'b2_contemp_west', to: 'b2_contemp_south' },

  // Natural History Gallery
  { from: 'nh_west_center', to: 'nh_west_south' },
  { from: 'nh_west_center', to: 'nh_west_north' },
  { from: 'nh_west_south', to: 'nh_south_east' },
  { from: 'nh_west_north', to: 'nh_north_east' },
  { from: 'nh_south_east', to: 'nh_east_center' },
  { from: 'nh_north_east', to: 'nh_east_center' },
  { from: 'nh_east_center', to: 'nh_east_exit' },

  // Natural History -> Cultural Heritage Bridge & Cultural Heritage Gallery
  { from: 'nh_east_exit', to: 'ch_bridge_mid' },
  { from: 'ch_bridge_mid', to: 'ch_entrance' },
  { from: 'ch_entrance', to: 'ch_handicraft_west' },
  { from: 'ch_handicraft_west', to: 'ch_handicraft_cross' },
  { from: 'ch_handicraft_cross', to: 'ch_handicraft_n_ap' },
  { from: 'ch_handicraft_cross', to: 'ch_handicraft_cross_e' },
  { from: 'ch_handicraft_cross_e', to: 'ch_handicraft_east' },
  { from: 'ch_handicraft_west', to: 'ch_handicraft_s_ap' },
  { from: 'ch_handicraft_n_ap', to: 'ch_door_z2' },
  { from: 'ch_door_z2', to: 'ch_textiles_south' },
  { from: 'ch_textiles_south', to: 'ch_textiles_center' },
  { from: 'ch_textiles_south', to: 'ch_textiles_east' },
  { from: 'ch_textiles_center', to: 'ch_textiles_east' },
  { from: 'ch_handicraft_s_ap', to: 'ch_door_z_neg12' },
  { from: 'ch_door_z_neg12', to: 'ch_folk_north' },
  { from: 'ch_folk_north', to: 'ch_folk_west' },
  { from: 'ch_folk_north', to: 'ch_folk_north_e' },
  { from: 'ch_folk_north_e', to: 'ch_folk_east' },
];

/**
 * Searchable indoor and campus destinations mapped to exact GLB coordinates.
 */
export const NAV_DESTINATIONS: NavDestination[] = [
  // Galleries & Exhibition Halls
  {
    id: 'dest-main-gallery',
    nodeId: 'b1_main_south',
    name: 'Main Gallery Hall',
    category: 'Exhibition Hall',
    zone: 'Building 1 — Center',
    description: 'Central marble rotunda housing bronze, sandstone, and ceramic masterpieces.',
    keywords: ['main gallery', 'central hall', 'building 1', 'rotunda', 'entrance hall'],
    arrivalRadius: 3.0,
    highlightPos: [0, 0, -56.5],
  },
  {
    id: 'dest-digital-experience',
    nodeId: 'dig_east_hub',
    name: 'Digital Experience Wing',
    category: 'Gallery',
    zone: 'Building 1 — West Wing',
    description: 'Interactive AI guide kiosk, holographic artifacts, VR zone, and learning theater.',
    keywords: ['digital', 'hologram', 'vr', 'ai', 'kiosk', 'interactive', 'theater'],
    arrivalRadius: 2.8,
    highlightPos: [-13.0, 0, -62.2],
  },
  {
    id: 'dest-archaeology-bronze',
    nodeId: 'arc_east_hub',
    name: 'Archaeology & Bronze Gallery',
    category: 'Gallery',
    zone: 'Building 1 — East Wing',
    description: 'Bronze sculptures, ancient terracotta, gold/silver metalwork, and historical displays.',
    keywords: ['archaeology', 'bronze', 'gold', 'terracotta', 'pottery', 'building 1'],
    arrivalRadius: 3.0,
    highlightPos: [21.0, 0, -62.2],
  },
  {
    id: 'dest-national-art',
    nodeId: 'b2_trad_east',
    name: 'National Art Gallery',
    category: 'Exhibition Hall',
    zone: 'Building 2 — West Campus',
    description: 'Three interconnected halls featuring Classical, Traditional, and Contemporary Indian art.',
    keywords: ['national art', 'painting', 'building 2', 'art gallery', 'classical', 'contemporary'],
    arrivalRadius: 2.8,
    highlightPos: [-48.2, 0, -5.0],
  },
  {
    id: 'dest-natural-history',
    nodeId: 'nh_west_center',
    name: 'Natural History Gallery',
    category: 'Exhibition Hall',
    zone: 'Building 3 — East Campus',
    description: 'Titanosaur skeleton, elephant & tiger fossils, wildlife diorama, minerals, and marine life.',
    keywords: ['natural history', 'dinosaur', 'titanosaur', 'fossils', 'building 3', 'animals'],
    arrivalRadius: 2.8,
    highlightPos: [52.98, 0, -5.0],
  },
  {
    id: 'dest-cultural-heritage',
    nodeId: 'ch_handicraft_west',
    name: 'Cultural Heritage Gallery',
    category: 'Exhibition Hall',
    zone: 'Building 3 — East Wing',
    description: 'Handicrafts, royal textiles, Banarasi silks, folk art, music, and traditional jewellery.',
    keywords: ['cultural heritage', 'textiles', 'handicrafts', 'folk art', 'silk', 'jewellery'],
    arrivalRadius: 2.8,
    highlightPos: [74.2, 0, -5.0],
  },

  // Specific Historical Artifacts & Sub-Halls
  {
    id: 'dest-chola-bronze',
    nodeId: 'b1_main_e01_view',
    name: 'Chola Bronze Deity (Exhibit E01)',
    category: 'Artifact',
    zone: 'Main Gallery Hall',
    description: 'Centerpiece bronze patina sculpture at the heart of the Main Gallery floor medallion.',
    keywords: ['bronze', 'deity', 'sculpture', 'e01', 'chola', 'medallion', 'artifact'],
    arrivalRadius: 2.4,
    highlightPos: [0, 0, -62.2],
  },
  {
    id: 'dest-terracotta-jar',
    nodeId: 'b1_main_e04',
    name: 'Ancient Terracotta & Painted Jar Cases',
    category: 'Artifact',
    zone: 'Main Gallery Hall',
    description: 'Glass vitrines showcasing terracotta ceramics and painted ancient vessels (E04–E05).',
    keywords: ['terracotta', 'jar', 'ceramic', 'e04', 'e05', 'vitrine', 'artifact'],
    arrivalRadius: 2.2,
    highlightPos: [-2.6, 0, -54.8],
  },
  {
    id: 'dest-royal-manuscript',
    nodeId: 'b1_main_e10',
    name: 'Royal Manuscript & Gold Display (E10)',
    category: 'Artifact',
    zone: 'Main Gallery Hall',
    description: 'Illuminated manuscript folio, teak bookstand, and gold ceremonial artifacts.',
    keywords: ['manuscript', 'gold', 'silver', 'e10', 'royal', 'book', 'artifact'],
    arrivalRadius: 2.4,
    highlightPos: [0, 0, -70.8],
  },
  {
    id: 'dest-hologram-artifacts',
    nodeId: 'dig_south_aisle',
    name: 'Hologram Artifacts & VR Zone',
    category: 'Artifact',
    zone: 'Digital Experience Wing',
    description: '3D holographic projections of the Ancient Pot, Temple Lamp, and Stupa plus VR headsets.',
    keywords: ['hologram', 'stupa', 'lamp', 'pot', 'vr', 'virtual reality'],
    arrivalRadius: 2.6,
    highlightPos: [-16.5, 0, -52.5],
  },
  {
    id: 'dest-classical-paintings',
    nodeId: 'b2_classical_west',
    name: 'Mughal, Rajput & Classical Paintings',
    category: 'Artifact',
    zone: 'National Art Gallery',
    description: 'Classical Indian miniature paintings, Tanjore art, and stone deity/Buddha sculptures.',
    keywords: ['mughal', 'rajput', 'pahari', 'ajanta', 'tanjore', 'buddha', 'classical painting'],
    arrivalRadius: 2.6,
    highlightPos: [-54.5, 0, 9.3],
  },
  {
    id: 'dest-contemporary-art',
    nodeId: 'b2_contemp_west',
    name: 'Contemporary Paintings & Sculptures',
    category: 'Artifact',
    zone: 'National Art Gallery',
    description: 'Modernist canvases and contemporary corten, bronze, and stone sculptures.',
    keywords: ['contemporary', 'modern art', 'sculpture', 'bindu', 'portrait'],
    arrivalRadius: 2.6,
    highlightPos: [-54.5, 0, -19.3],
  },
  {
    id: 'dest-titanosaur',
    nodeId: 'nh_west_center',
    name: 'Titanosaur Skeleton Centerpiece',
    category: 'Artifact',
    zone: 'Natural History Gallery',
    description: 'Full-scale sauropod dinosaur skeleton mounted under the skylight lantern.',
    keywords: ['titanosaur', 'dinosaur', 'skeleton', 'fossil', 'giant'],
    arrivalRadius: 2.8,
    highlightPos: [52.98, 0, -5.0],
  },
  {
    id: 'dest-mammals-minerals',
    nodeId: 'nh_north_east',
    name: 'Elephant & Tiger Skeletons, Fossils & Minerals',
    category: 'Artifact',
    zone: 'Natural History Gallery',
    description: 'Prehistoric elephant and tiger skeletons, ammonites, quartz geodes, and gemstones.',
    keywords: ['elephant', 'tiger', 'skeleton', 'ammonite', 'geode', 'minerals', 'crystals'],
    arrivalRadius: 2.6,
    highlightPos: [57.8, 0, -13.0],
  },
  {
    id: 'dest-textiles-silk',
    nodeId: 'ch_textiles_center',
    name: 'Royal Textiles & Banarasi Silk Collection',
    category: 'Artifact',
    zone: 'Cultural Heritage Gallery',
    description: 'Banarasi, Kanjeevaram, Bandhani, Ikat, and Phulkari traditional handloom displays.',
    keywords: ['textiles', 'banarasi', 'silk', 'kanjeevaram', 'ikat', 'shawl', 'fabric'],
    arrivalRadius: 2.6,
    highlightPos: [77.38, 0, 9.3],
  },
  {
    id: 'dest-folk-jewellery',
    nodeId: 'ch_folk_west',
    name: 'Folk Art, Puppets & Traditional Jewellery',
    category: 'Artifact',
    zone: 'Cultural Heritage Gallery',
    description: 'Madhubani, Warli, and Gond paintings alongside traditional puppets, music, and gems.',
    keywords: ['madhubani', 'warli', 'gond', 'puppets', 'jewellery', 'manuscripts', 'folk'],
    arrivalRadius: 2.6,
    highlightPos: [74.2, 0, -19.5],
  },

  // Facilities, Restrooms, Ticket Counters & Exits
  {
    id: 'dest-restrooms-facilities',
    nodeId: 'fac_lobby_center',
    name: 'Restrooms & Visitor Facilities Pavilion',
    category: 'Restrooms',
    zone: 'Visitor Facilities',
    description: 'Visitor service hub with directional signage to washrooms, seating lounge, cafe, and bookshop.',
    keywords: ['restroom', 'restrooms', 'toilet', 'washroom', 'bathroom', 'wc', 'facilities', 'lounge'],
    arrivalRadius: 2.8,
    highlightPos: [-29.0, 0, 46.5],
  },
  {
    id: 'dest-museum-cafe',
    nodeId: 'fac_cafe',
    name: 'Museum Cafe & East Washroom Wing',
    category: 'Restrooms',
    zone: 'Visitor Facilities',
    description: 'Refreshment counter, menu board, cafe seating, and east facilities wing.',
    keywords: ['cafe', 'coffee', 'food', 'restroom', 'washroom', 'seating'],
    arrivalRadius: 2.6,
    highlightPos: [-11.5, 0, 46.5],
  },
  {
    id: 'dest-museum-bookshop',
    nodeId: 'fac_bookshop',
    name: 'Museum Bookshop & West Facilities Wing',
    category: 'Gallery',
    zone: 'Visitor Facilities',
    description: 'Curated museum publications, gift shop displays, and west facilities corridor.',
    keywords: ['bookshop', 'gift shop', 'books', 'souvenirs', 'shop'],
    arrivalRadius: 2.6,
    highlightPos: [-45.0, 0, 46.5],
  },
  {
    id: 'dest-ticket-west',
    nodeId: 'ext_ticket_west',
    name: 'Ticket Counter (West Window)',
    category: 'Ticket Counter',
    zone: 'Ticket Plaza',
    description: 'Main ticketing kiosk just inside the Main Visitor Gate.',
    keywords: ['ticket', 'tickets', 'counter', 'box office', 'entry pass', 'admission'],
    arrivalRadius: 2.6,
    highlightPos: [-6.0, 0.12, 75.0],
  },
  {
    id: 'dest-ticket-east',
    nodeId: 'ext_ticket_east',
    name: 'Ticket Counter (East Window)',
    category: 'Ticket Counter',
    zone: 'Ticket Plaza',
    description: 'East ticketing counter along the main visitor promenade.',
    keywords: ['ticket', 'tickets', 'counter', 'box office', 'pass'],
    arrivalRadius: 2.6,
    highlightPos: [6.0, 0.12, 75.0],
  },
  {
    id: 'dest-main-exit',
    nodeId: 'ext_gate_arch',
    name: 'Main Museum Exit (Visitor Gate)',
    category: 'Exit',
    zone: 'Main Visitor Gate',
    description: 'Primary exit archway leading back out to the street promenade.',
    keywords: ['exit', 'main exit', 'gate', 'leave', 'way out', 'street'],
    arrivalRadius: 3.0,
    highlightPos: [0, 0.24, 85.0],
  },
  {
    id: 'dest-arch-east-exit',
    nodeId: 'arc_east_exit',
    name: 'Archaeology Gallery East Exit',
    category: 'Exit',
    zone: 'Archaeology & Bronze Gallery',
    description: 'Marked exit portal on the east side of the Archaeology & Bronze Gallery.',
    keywords: ['exit', 'east exit', 'archaeology exit', 'bronze exit'],
    arrivalRadius: 2.4,
    highlightPos: [29.5, 0, -62.2],
  },
  {
    id: 'dest-main-north-exit',
    nodeId: 'b1_main_north_exit',
    name: 'Main Gallery North Exit',
    category: 'Exit',
    zone: 'Main Gallery Hall',
    description: 'North exit portal of the Main Gallery Hall.',
    keywords: ['exit', 'north exit', 'main gallery exit'],
    arrivalRadius: 2.4,
    highlightPos: [0, 0, -72.8],
  },
  // Phase 6 verified Visitor Facilities destinations (reusing existing fac_* & ext_* nodes)
  {
    id: 'dest-visitor-reception',
    nodeId: 'fac_lobby_north',
    name: 'Visitor Reception & Gallery Directory',
    category: 'Ticket Counter',
    zone: 'Visitor Facilities',
    description: 'Facilities Pavilion north lobby featuring the campus map board, gallery directory signage, and visitor orientation desk.',
    keywords: ['reception', 'information', 'help desk', 'directory', 'map', 'orientation', 'visitor guide'],
    arrivalRadius: 2.6,
    highlightPos: [-29.0, 0, 41.2],
  },
  {
    id: 'dest-facilities-rates',
    nodeId: 'fac_lobby_south',
    name: 'Ticketing & Visitor Guidelines Board',
    category: 'Ticket Counter',
    zone: 'Visitor Facilities',
    description: 'South lobby information panel covering admission advisories, visitor rules, and pavilion lounge seating.',
    keywords: ['ticket', 'rates', 'guidelines', 'rules', 'hours', 'visiting hours', 'lounge', 'seating'],
    arrivalRadius: 2.6,
    highlightPos: [-22.0, 0, 56.5],
  },
  {
    id: 'dest-accessible-tactile',
    nodeId: 'fac_lobby_center',
    name: 'Tactile Accessibility Route & Seating Lounge',
    category: 'Restrooms',
    zone: 'Visitor Facilities',
    description: 'Ground-level tactile walkway strip and indoor visitor lounge benches inside the Visitor Facilities Pavilion.',
    keywords: ['accessibility', 'wheelchair', 'tactile', 'step-free', 'seating', 'bench', 'rest area', 'assistance'],
    arrivalRadius: 2.8,
    highlightPos: [-32.0, 0, 46.5],
  },
  {
    id: 'dest-courtyard-seating',
    nodeId: 'ext_promenade_south',
    name: 'Courtyard Promenade Benches & Seating',
    category: 'Restrooms',
    zone: 'Museum Grounds & Gardens',
    description: 'Outdoor shaded seating benches along the central courtyard promenade between the Ticket Plaza and Galleries.',
    keywords: ['seating', 'bench', 'benches', 'rest area', 'outdoor', 'courtyard', 'garden'],
    arrivalRadius: 3.0,
    highlightPos: [0, 0.24, 62.0],
  },
  {
    id: 'dest-fac-north-exit',
    nodeId: 'fac_north_door',
    name: 'Visitor Facilities North Exit',
    category: 'Exit',
    zone: 'Visitor Facilities',
    description: 'North exit doorway of the Visitor Facilities Pavilion opening onto the courtyard gardens.',
    keywords: ['exit', 'emergency exit', 'facilities exit', 'north door', 'safety'],
    arrivalRadius: 2.4,
    highlightPos: [-29.0, 0, 39.2],
  },
  {
    id: 'dest-fac-south-exit',
    nodeId: 'fac_south_door',
    name: 'Visitor Facilities South Exit',
    category: 'Exit',
    zone: 'Visitor Facilities',
    description: 'South exit doorway of the Visitor Facilities Pavilion leading back toward the Ticket Plaza and Main Gate.',
    keywords: ['exit', 'emergency exit', 'facilities exit', 'south door', 'safety'],
    arrivalRadius: 2.4,
    highlightPos: [-29.0, 0, 59.5],
  },
];
