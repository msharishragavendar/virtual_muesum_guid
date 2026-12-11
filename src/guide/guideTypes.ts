/**
 * Types for the Conversational Virtual Museum Guide & Canonical Knowledge Base.
 * Mirrors public/assets/museum/museum_knowledge_base.json and backend/api/server.py.
 */
export type GuideLang = 'en' | 'ta';

export type GuideIntent =
  | 'MUSEUM_OVERVIEW'
  | 'GALLERY_DIRECTORY'
  | 'GALLERY_INFORMATION'
  | 'ARTIFACT_INFORMATION'
  | 'ARTIFACT_COMPARISON'
  | 'FACILITY_INFORMATION'
  | 'HERITAGE_INFORMATION'
  | 'EDUCATIONAL_QUESTION'
  | 'NAVIGATION_REQUEST'
  | 'CURRENT_LOCATION_QUERY'
  | 'GENERAL_CONVERSATION'
  | 'UNKNOWN_QUERY';

export type GuideCardType =
  | 'gallery_list'
  | 'artifact'
  | 'comparison'
  | 'facility'
  | 'navigation'
  | 'heritage'
  | 'text';

export interface SpatialVisitorContext {
  currentZoneLabel: string;
  currentGalleryId: string | null;
  visitorPose: { x: number; y: number; z: number; headingX?: number; headingZ?: number };
  selectedExhibitId: string | null;
  selectedDestinationId: string | null;
  isNavigating: boolean;
  remainingDistanceMeters: number | null;
  language: GuideLang;
  visitedExhibitIds?: string[];
}

export interface ConversationSessionState {
  sessionId: string;
  language: GuideLang;
  activeEntityId: string | null;
  activeEntityType: 'artifact' | 'gallery' | 'facility' | 'heritage' | 'museum_overview' | null;
  activeGalleryId: string | null;
  recentExhibitIds: string[];
  suggestedEntityIds: string[];
  lastNavDestId: string | null;
}

export interface CanonicalSourceRef {
  title?: string;
  creator?: string;
  url: string;
  licence?: string;
}

export interface CanonicalGallery {
  gallery_id: string;
  gallery_name: string;
  gallery_name_ta: string;
  description: string;
  description_ta: string;
  gallery_category: 'exhibition' | 'visitor_services' | 'exterior' | string;
  building: string;
  location_description: string;
  world_bounds?: {
    min: [number, number, number];
    max: [number, number, number];
    center: [number, number, number];
    size: [number, number, number];
  };
  navigation_destination_id: string | null;
  exhibit_ids: string[];
  available_facilities: string[];
  representative_image?: string;
  source_references: CanonicalSourceRef[] | string[];
}

export interface CanonicalExhibit {
  exhibit_id: string;
  exhibit_name: string;
  exhibit_name_ta: string;
  gallery_id: string;
  category: string;
  historical_period: string;
  date_or_date_range: string;
  origin: string;
  material: string;
  technique: string;
  description: string;
  description_ta: string;
  historical_significance: string;
  historical_significance_ta: string;
  interesting_facts: string[];
  image_reference: string | null;
  model_reference: string | null;
  world_coordinates: [number, number, number] | null;
  navigation_destination_id: string | null;
  source_references: CanonicalSourceRef[];
  licence: string;
  verification_status: string;
}

export interface CanonicalFacility {
  facility_id: string;
  facility_name: string;
  facility_name_ta: string;
  category: string;
  description: string;
  description_ta: string;
  navigable: boolean;
  availability_status: string;
  availability_status_ta: string;
  location_description: string;
  coordinates: [number, number, number] | null;
  navigation_destination_id: string | null;
  source_references: CanonicalSourceRef[];
}

export interface CanonicalLearningDoc {
  learning_id: string;
  topic_type: 'historical_timeline' | 'heritage_site' | 'educational_quiz' | string;
  gallery_id: string;
  title: string;
  title_ta: string;
  period_or_region: string;
  description: string;
  description_ta: string;
  navigation_destination_id: string | null;
  source_references: CanonicalSourceRef[];
}

export interface CanonicalMuseumOverview {
  museum_id: string;
  name: string;
  name_ta: string;
  overview: string;
  overview_ta: string;
  historical_background: string;
  general_visitor_info: string;
  source_references?: CanonicalSourceRef[];
}

export interface CanonicalNavRecord {
  destination_id: string;
  name: string;
  zone: string;
  coordinates: [number, number, number];
  description?: string;
}

export interface CanonicalKnowledgeBase {
  schema_version: string;
  museum: CanonicalMuseumOverview;
  galleries: CanonicalGallery[];
  exhibits: CanonicalExhibit[];
  facilities: CanonicalFacility[];
  digital_learning: CanonicalLearningDoc[];
  navigation: CanonicalNavRecord[];
}

export interface GuideCitation {
  entity_id: string;
  title: string;
  title_ta: string;
  gallery: string;
  creator: string;
  url: string;
  licence: string;
  verification_status: string;
}

export interface GuideNavigationPayload {
  destination_id: string;
  name: string;
  zone: string;
  coordinates: [number, number, number];
  approx_distance_m: number | null;
  already_nearby: boolean;
}

export interface GuideArtifactCard {
  exhibit_id: string;
  title: string;
  title_ta: string;
  gallery_id: string;
  gallery_name: string;
  gallery_name_ta: string;
  period: string;
  material: string;
  origin: string;
  image_reference: string | null;
  has_3d_model: boolean;
}

export interface GuideCardData {
  galleries?: Array<{
    gallery_id: string;
    name: string;
    name_ta: string;
    count: number;
    nav_dest_id: string | null;
  }>;
  items?: GuideArtifactCard[];
  artifact?: GuideArtifactCard;
  related_items?: GuideArtifactCard[];
  comparison_pair?: [GuideArtifactCard, GuideArtifactCard];
  facility_name?: string;
  navigable?: boolean;
  status?: string;
}

export interface GuideQueryResponse {
  query: string;
  session_id?: string | null;
  intent: GuideIntent;
  language: GuideLang;
  answer_en: string;
  answer_ta: string;
  card_type: GuideCardType;
  card_data: GuideCardData;
  retrieved_chunk_ids: string[];
  retrieved_entity_ids: string[];
  citations: GuideCitation[];
  navigation: GuideNavigationPayload | null;
  generation_mode: string;
  latency_ms: number;
  backend_used: 'fastapi-faiss' | 'canonical-static-hybrid';
}
