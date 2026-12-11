// Auto-generated from verified mod_museum_facilities inspection & bilingual visitor dataset
export type FacilityZoneId = 'reception' | 'ticketing' | 'amenities' | 'accessibility' | 'safety';
export type FacilityCategory = 'Visitor Information' | 'Ticketing' | 'Restrooms' | 'Drinking Water' | 'Seating' | 'Accessibility' | 'Safety' | 'Emergency';

export interface FacilityZoneInfo {
  id: FacilityZoneId;
  zoneNumber: number;
  title: string;
  titleTa: string;
  subtitle: string;
  subtitleTa: string;
  accentColor: string;
}

export interface FacilityQuickLink {
  label: string;
  destId: string;
}

export interface MuseumFacilityItem {
  id: string;
  zoneId: FacilityZoneId;
  category: FacilityCategory;
  icon: string;
  title: string;
  titleTa: string;
  location: string;
  locationTa: string;
  associatedGallery: string;
  physicalPresence: 'verified_in_glb' | 'unavailable_in_model';
  navigable: boolean;
  navDestinationId: string | null;
  secondaryNavDestinationId?: string;
  meshNames: string[];
  coordinates: [number, number, number] | null;
  boardImage: string | null;
  englishDescription: string;
  tamilDescription: string;
  availabilityNote: string;
  availabilityNoteTa: string;
  accessibilityInfo: string;
  accessibilityInfoTa: string;
  timeSensitiveNotice: string | null;
  timeSensitiveNoticeTa?: string;
  quickGalleryLinks: FacilityQuickLink[];
  suggestedAiPrompt: string;
  sourceUrl: string;
  keywords: string[];
}

export const FACILITY_ZONES: FacilityZoneInfo[] = [
  {
    "id": "reception",
    "zoneNumber": 1,
    "title": "Reception & Visitor Information",
    "titleTa": "வரவேற்பு மற்றும் பார்வையாளர் தகவல்",
    "subtitle": "Orientation desk, campus gallery directory, and AI curator access inside the Pavilion north lobby.",
    "subtitleTa": "வசதிக் கூடத்தின் வடக்குப் பகுதியில் உள்ள வழிகாட்டிப் பலகை, காட்சியக விவரம் மற்றும் AI வழிகாட்டி.",
    "accentColor": "#54d1c2"
  },
  {
    "id": "ticketing",
    "zoneNumber": 2,
    "title": "Ticketing & Visiting Information",
    "titleTa": "நுழைவுச் சீட்டு மற்றும் பார்வை நேரத் தகவல்",
    "subtitle": "Admission kiosks at the Main Gate and official visiting-policy notices (no invented fees or hours).",
    "subtitleTa": "பிரதான வாயில் நுழைவுச் சீட்டு மையங்கள் மற்றும் அதிகாரப்பூர்வ பார்வை நேர அறிவிப்புகள்.",
    "accentColor": "#d4af64"
  },
  {
    "id": "amenities",
    "zoneNumber": 3,
    "title": "Visitor Amenities",
    "titleTa": "பார்வையாளர் வசதிகள்",
    "subtitle": "Restrooms corridor, seating lounges, bookshop, cafe pavilion, plus honest status of unmodeled services.",
    "subtitleTa": "கழிவறை வழித்தடம், ஓய்வு இருக்கைகள், புத்தக நிலையம், சிற்றுண்டிப் பகுதி மற்றும் தகவல் நிலை.",
    "accentColor": "#7fb8e8"
  },
  {
    "id": "accessibility",
    "zoneNumber": 4,
    "title": "Accessibility & Visitor Assistance",
    "titleTa": "அணுகல்தன்மை மற்றும் பார்வையாளர் உதவி",
    "subtitle": "Verified tactile guidance path, ground-level access notes, and honest disclosure of stepped approaches.",
    "subtitleTa": "தொடு உணர்வு நடைபாதை, தரைத்தள அணுகல் மற்றும் படிக்கட்டுகள் குறித்த உண்மைத் தகவல்.",
    "accentColor": "#86d496"
  },
  {
    "id": "safety",
    "zoneNumber": 5,
    "title": "Safety & Emergency Information",
    "titleTa": "பாதுகாப்பு மற்றும் அவசரத் தகவல்",
    "subtitle": "Verified pavilion and main-gate exits, museum conduct rules, and first-aid availability notice.",
    "subtitleTa": "சரிபார்க்கப்பட்ட வெளியேறும் வழிகள், பார்வையாளர் விதிகள் மற்றும் முதலுதவி குறித்த தகவல்.",
    "accentColor": "#e5896b"
  }
];

export const MUSEUM_FACILITIES: MuseumFacilityItem[] = [
  {
    "id": "fac_reception_hub",
    "zoneId": "reception",
    "category": "Visitor Information",
    "icon": "🧭",
    "title": "Visitor Reception & Campus Orientation Desk",
    "titleTa": "பார்வையாளர் வரவேற்பு மற்றும் வளாக வழிகாட்டி மையம்",
    "location": "Visitor Facilities Pavilion — North Lobby",
    "locationTa": "பார்வையாளர் வசதிக் கூடம் — வடக்கு நுழைவுப் பகுதி",
    "associatedGallery": "museum-facilities",
    "physicalPresence": "verified_in_glb",
    "navigable": true,
    "navDestinationId": "dest-visitor-reception",
    "meshNames": [
      "mapboard",
      "screen",
      "granite"
    ],
    "coordinates": [
      -29.0,
      0.0,
      42.0
    ],
    "boardImage": "/assets/museum/museum-facilities/boards/mapboard.webp",
    "englishDescription": "Central orientation desk and large campus orientation map inside the north lobby of the Visitor Facilities Pavilion. Visitors can review connected campus galleries, inspect accessibility notes, launch indoor A* navigation to any wing, or consult the AI Museum Guide.",
    "tamilDescription": "பார்வையாளர் வசதிக் கூடத்தின் வடக்குப் பகுதியில் அமைந்துள்ள முக்கிய வழிகாட்டி மையம். இதன் மூலம் அனைத்து காட்சியகங்களின் அமைவிடத்தையும், உள் வழிசெலுத்தல் (A* Navigation) பாதைகளையும், AI அருங்காட்சியக வழிகாட்டியையும் எளிதாக அணுகலாம்.",
    "availabilityNote": "Physically modeled in mod_museum_facilities (mapboard, counter desk & lobby screen). Direct museum phone/email contacts are omitted until verified.",
    "availabilityNoteTa": "3D மாதிரியில் நேரடியாக உள்ளது (mapboard & reception counter). சரிபார்க்கப்பட்ட பிறகே அதிகாரப்பூர்வ தொடர்பு எண்கள் சேர்க்கப்படும்.",
    "accessibilityInfo": "Located on level ground (y = 0.0 m) adjacent to the lobby tactile guidance strip.",
    "accessibilityInfoTa": "தரைத்தளத்தில் (y = 0.0 மீ) தொடு உணர்வு நடைபாதைக்கு அருகில் அமைந்துள்ளது.",
    "timeSensitiveNotice": null,
    "quickGalleryLinks": [
      {
        "label": "Main Gallery Hall",
        "destId": "dest-main-gallery"
      },
      {
        "label": "Archaeology & Bronze",
        "destId": "dest-archaeology-bronze"
      },
      {
        "label": "Digital Experience",
        "destId": "dest-digital-experience"
      },
      {
        "label": "Natural History",
        "destId": "dest-natural-history"
      },
      {
        "label": "National Art Gallery",
        "destId": "dest-national-art"
      }
    ],
    "suggestedAiPrompt": "Give me a guided overview of all galleries in the virtual museum.",
    "sourceUrl": "https://govtmuseumchennai.org/",
    "keywords": [
      "reception",
      "help desk",
      "visitor center",
      "orientation",
      "map",
      "directory",
      "ai guide"
    ]
  },
  {
    "id": "fac_gallery_directory",
    "zoneId": "reception",
    "category": "Visitor Information",
    "icon": "🗺️",
    "title": "Gallery Wayfinding & Pavilion Directory Board",
    "titleTa": "காட்சியக வழிகாட்டி மற்றும் வசதிகள் பட்டியல் பலகை",
    "location": "Visitor Facilities Pavilion — North Wall",
    "locationTa": "பார்வையாளர் வசதிக் கூடம் — வடக்குச் சுவர்",
    "associatedGallery": "museum-facilities",
    "physicalPresence": "verified_in_glb",
    "navigable": true,
    "navDestinationId": "dest-visitor-reception",
    "meshNames": [
      "dirboard"
    ],
    "coordinates": [
      -22.2,
      0.0,
      42.0
    ],
    "boardImage": "/assets/museum/museum-facilities/boards/dirboard.webp",
    "englishDescription": "Wall-mounted directional panel pointing toward the West Bookshop wing, East Cafe and washroom corridor, and the North and South courtyard exits. Provides instant Indoor Navigation links across all six museum exhibition wings.",
    "tamilDescription": "மேற்குப் புத்தக நிலையம், கிழக்குச் சிற்றுண்டி மற்றும் கழிவறைப் பகுதி, மேலும் வடக்கு/தெற்கு வெளியேறும் வழிகளைச் சுட்டிக்காட்டும் சுவர்ப் பலகை.",
    "availabilityNote": "Physically modeled wall board (dirboard) near north lobby entrance.",
    "availabilityNoteTa": "வடக்கு வாயில் அருகே உள்ள சுவர்ப் பலகையாக (dirboard) 3D மாதிரியில் உள்ளது.",
    "accessibilityInfo": "Level indoor approach across tiled lobby flooring.",
    "accessibilityInfoTa": "தரைத்தள சமதள வழியில் எளிதில் அணுகலாம்.",
    "timeSensitiveNotice": null,
    "quickGalleryLinks": [
      {
        "label": "Main Gallery",
        "destId": "dest-main-gallery"
      },
      {
        "label": "National Art",
        "destId": "dest-national-art"
      },
      {
        "label": "Natural History",
        "destId": "dest-natural-history"
      }
    ],
    "suggestedAiPrompt": "Which galleries are connected inside this museum campus?",
    "sourceUrl": "https://govtmuseumchennai.org/",
    "keywords": [
      "directory",
      "galleries",
      "wayfinding",
      "directions",
      "signboard",
      "map"
    ]
  },
  {
    "id": "fac_ticket_plaza",
    "zoneId": "ticketing",
    "category": "Ticketing",
    "icon": "🎟️",
    "title": "Ticket Counters & Entry Gate Advisory",
    "titleTa": "நுழைவுச் சீட்டு மையங்கள் மற்றும் பார்வை தகவல்",
    "location": "Main Visitor Gate — Ticket Plaza (West & East Kiosks)",
    "locationTa": "பிரதான நுழைவு வாயில் — மேற்கு மற்றும் கிழக்கு சீட்டு மையங்கள்",
    "associatedGallery": "exterior-campus",
    "physicalPresence": "verified_in_glb",
    "navigable": true,
    "navDestinationId": "dest-ticket-west",
    "secondaryNavDestinationId": "dest-ticket-east",
    "meshNames": [
      "Ticket_Offices_West",
      "Ticket_Offices_East"
    ],
    "coordinates": [
      -6.0,
      0.12,
      76.2
    ],
    "boardImage": "/assets/museum/museum-facilities/boards/rates.webp",
    "englishDescription": "Twin ticket kiosks positioned immediately inside the Main Visitor Gate promenade, serving visitors arriving from the outer gate before entering the central courtyard.",
    "tamilDescription": "பிரதான நுழைவு வாயிலுக்கு உள்ளே, பார்வையாளர் நடைபாதையின் இருபுறமும் அமைந்துள்ள இரட்டை நுழைவுச் சீட்டு மையங்கள்.",
    "availabilityNote": "Physically modeled West & East ticket kiosks on the entry plaza.",
    "availabilityNoteTa": "பிரதான வளாக நுழைவுப் பகுதியில் மேற்கு மற்றும் கிழக்கு கவுண்டர்கள் 3D மாதிரியில் உள்ளன.",
    "accessibilityInfo": "Paved exterior plaza ground level (y = 0.12 m - 0.24 m).",
    "accessibilityInfoTa": "சமதள வெளிப்புற நடைபாதை (y = 0.12 மீ).",
    "timeSensitiveNotice": "Please check the official Government Museum, Chennai website (https://govtmuseumchennai.org) for current ticket prices, camera fees, holiday closures, and visiting hours.",
    "timeSensitiveNoticeTa": "தற்போதைய நுழைவுக் கட்டணங்கள், விடுமுறை நாட்கள் மற்றும் பார்வை நேரங்களுக்கு அரசினர் அருங்காட்சியகம், சென்னை அதிகாரப்பூர்வ இணையதளத்தை (https://govtmuseumchennai.org) பார்க்கவும்.",
    "quickGalleryLinks": [],
    "suggestedAiPrompt": "What visitor facilities are near the main gate and entrance plaza?",
    "sourceUrl": "https://govtmuseumchennai.org/",
    "keywords": [
      "ticket",
      "tickets",
      "admission",
      "visiting hours",
      "timings",
      "rates",
      "fees",
      "holidays",
      "plaza"
    ]
  },
  {
    "id": "fac_rates_advisory",
    "zoneId": "ticketing",
    "category": "Ticketing",
    "icon": "📋",
    "title": "Admission Guidelines & Visiting Policy Board",
    "titleTa": "நுழைவு வழிகாட்டுதல்கள் மற்றும் கொள்கைப் பலகை",
    "location": "Visitor Facilities Pavilion — South Lobby Wall",
    "locationTa": "பார்வையாளர் வசதிக் கூடம் — தெற்குச் சுவர்",
    "associatedGallery": "museum-facilities",
    "physicalPresence": "verified_in_glb",
    "navigable": true,
    "navDestinationId": "dest-facilities-rates",
    "meshNames": [
      "rates"
    ],
    "coordinates": [
      -22.0,
      0.0,
      54.0
    ],
    "boardImage": "/assets/museum/museum-facilities/boards/rates.webp",
    "englishDescription": "Indoor advisory board presenting visitor entry rules, respectful conduct around sculptures and natural history specimens, and an explicit notice directing visitors to the official museum website for live fee schedules and opening hours.",
    "tamilDescription": "பார்வையாளர் நடத்தை விதிகள், சிலைகள் மற்றும் கண்காட்சிப் பொருட்களைப் பாதுகாக்கும் நெறிமுறைகள் மற்றும் அதிகாரப்பூர்வ கட்டணத் தகவல் அறிவிப்பு.",
    "availabilityNote": "Physically modeled wall board (rates) in south lobby. Fee figures intentionally omitted so stale prices are never shown.",
    "availabilityNoteTa": "தெற்குப் பகுதியில் rates பலகையாக உள்ளது. தவறான தகவல்களைத் தவிர்க்க கட்டணத் தொகைகள் இதில் சேர்க்கப்படவில்லை.",
    "accessibilityInfo": "Located on level ground inside the south pavilion lobby.",
    "accessibilityInfoTa": "தெற்குப் பகுதி சமதளத்தில் அமைந்துள்ளது.",
    "timeSensitiveNotice": "Please check the official museum website for current ticket prices and visiting hours.",
    "timeSensitiveNoticeTa": "தற்போதைய நுழைவுக் கட்டணம் மற்றும் பார்வை நேரத்திற்கு அருங்காட்சியக அதிகாரப்பூர்வ இணையதளத்தைப் பார்க்கவும்.",
    "quickGalleryLinks": [],
    "suggestedAiPrompt": "What rules should visitors follow inside the galleries?",
    "sourceUrl": "https://govtmuseumchennai.org/",
    "keywords": [
      "rates",
      "policy",
      "rules",
      "guidelines",
      "hours",
      "entry procedure",
      "ticketing"
    ]
  },
  {
    "id": "fac_restrooms_pavilion",
    "zoneId": "amenities",
    "category": "Restrooms",
    "icon": "🚻",
    "title": "Restrooms & Central Facilities Corridor",
    "titleTa": "கழிவறைகள் மற்றும் மத்திய வசதிப் பகுதி",
    "location": "Visitor Facilities Pavilion — Central Lobby",
    "locationTa": "பார்வையாளர் வசதிக் கூடம் — மத்தியக் கூடம்",
    "associatedGallery": "museum-facilities",
    "physicalPresence": "verified_in_glb",
    "navigable": true,
    "navDestinationId": "dest-restrooms-facilities",
    "meshNames": [
      "floorA",
      "floorB",
      "signs"
    ],
    "coordinates": [
      -29.0,
      0.0,
      46.5
    ],
    "boardImage": "/assets/museum/museum-facilities/boards/dirboard.webp",
    "englishDescription": "Central service hub inside the Visitor Facilities Pavilion with directional signs leading toward the East and West washroom wings, indoor rest seating, cafe counter, and museum bookshop.",
    "tamilDescription": "பார்வையாளர் வசதிக் கூடத்தின் மத்தியப் பகுதியில் உள்ள கழிவறை வழிகாட்டி, ஓய்விடம் மற்றும் துணை வசதி மையம்.",
    "availabilityNote": "Central pavilion corridor and directional signage exist in 3D; individual interior toilet stalls are behind closed architectural partitions.",
    "availabilityNoteTa": "மத்தியக் கூடம் மற்றும் வழிகாட்டிப் பலகைகள் 3D மாதிரியில் உள்ளன; உள்ளறை கழிவறைப் பகுதிகள் சுவர்களுக்குப் பின்னால் உள்ளன.",
    "accessibilityInfo": "Ground-floor corridor (y = 0.0 m); specific accessible-stall interior fixtures are not separately modeled.",
    "accessibilityInfoTa": "தரைத்தள நடைபாதை (y = 0.0 மீ); மாற்றுத்திறனாளி சிறப்பு கழிவறை உள்ளமைப்பு தனியாக வடிவமைக்கப்படவில்லை.",
    "timeSensitiveNotice": null,
    "quickGalleryLinks": [],
    "suggestedAiPrompt": "Where are the restrooms located in the virtual museum?",
    "sourceUrl": "https://govtmuseumchennai.org/",
    "keywords": [
      "restroom",
      "restrooms",
      "washroom",
      "toilet",
      "wc",
      "bathroom",
      "facilities"
    ]
  },
  {
    "id": "fac_cafe_refreshments",
    "zoneId": "amenities",
    "category": "Seating",
    "icon": "☕",
    "title": "Museum Cafe & Refreshment Wing",
    "titleTa": "அருங்காட்சியக சிற்றுண்டி மற்றும் ஓய்விடம்",
    "location": "Visitor Facilities Pavilion — East Wing",
    "locationTa": "பார்வையாளர் வசதிக் கூடம் — கிழக்குப் பகுதி",
    "associatedGallery": "museum-facilities",
    "physicalPresence": "verified_in_glb",
    "navigable": true,
    "navDestinationId": "dest-museum-cafe",
    "meshNames": [
      "menuboard",
      "fabric",
      "fabric2",
      "wood"
    ],
    "coordinates": [
      -12.0,
      0.0,
      45.8
    ],
    "boardImage": "/assets/museum/museum-facilities/boards/menuboard.webp",
    "englishDescription": "Indoor refreshment wing on the east side of the Visitor Facilities Pavilion featuring seating tables, a service counter, and the East Wall refreshment information board.",
    "tamilDescription": "வசதிக் கூடத்தின் கிழக்குப் பகுதியில் இருக்கை மேசைகள் மற்றும் தகவல் பலகையுடன் அமைந்துள்ள சிற்றுண்டி மற்றும் ஓய்வுப் பகுதி.",
    "availabilityNote": "Cafe wing, seating, and menuboard exist in 3D; live menu pricing and daily operating hours are omitted.",
    "availabilityNoteTa": "சிற்றுண்டிப் பகுதி மற்றும் இருக்கைகள் 3D மாதிரியில் உள்ளன; உணவுப் பட்டியல் விலைகள் வெளியிடப்படவில்லை.",
    "accessibilityInfo": "Level tiled ground floor accessible from Central Lobby via East Doorway.",
    "accessibilityInfoTa": "மத்தியக் கூடத்திலிருந்து கிழக்கு வாயில் வழியே சமதளத்தில் அணுகலாம்.",
    "timeSensitiveNotice": "Please check on-site notices or the official museum website for active refreshment services.",
    "timeSensitiveNoticeTa": "சிற்றுண்டி சேவை நேரங்களுக்கு அருங்காட்சியக வளாக அறிவிப்புகளைப் பார்க்கவும்.",
    "quickGalleryLinks": [],
    "suggestedAiPrompt": "Where can visitors sit or visit the museum cafe?",
    "sourceUrl": "https://govtmuseumchennai.org/",
    "keywords": [
      "cafe",
      "coffee",
      "refreshments",
      "seating",
      "menuboard",
      "east wing"
    ]
  },
  {
    "id": "fac_bookshop_wing",
    "zoneId": "amenities",
    "category": "Visitor Information",
    "icon": "📚",
    "title": "Museum Bookshop & Publications Counter",
    "titleTa": "அருங்காட்சியக புத்தக மற்றும் வெளியீடுகள் நிலையம்",
    "location": "Visitor Facilities Pavilion — West Wing",
    "locationTa": "பார்வையாளர் வசதிக் கூடம் — மேற்குப் பகுதி",
    "associatedGallery": "museum-facilities",
    "physicalPresence": "verified_in_glb",
    "navigable": true,
    "navDestinationId": "dest-museum-bookshop",
    "meshNames": [
      "bk0",
      "bk1",
      "bk2",
      "bk3",
      "bk4",
      "cloth0",
      "cloth1",
      "cloth2",
      "cloth3"
    ],
    "coordinates": [
      -44.5,
      0.0,
      46.5
    ],
    "boardImage": "/assets/museum/museum-facilities/boards/dirboard.webp",
    "englishDescription": "West Pavilion publications room stocked with display bookshelves and textile/craft display tables.",
    "tamilDescription": "வசதிக் கூடத்தின் மேற்குப் பகுதியில் புத்தக அலமாரிகள் மற்றும் கண்காட்சி மேசைகளுடன் அமைந்துள்ள வெளியீடுகள் நிலையம்.",
    "availabilityNote": "Physically modeled West Wing room with bookcases (bk0–bk4) and display counters.",
    "availabilityNoteTa": "புத்தக அலமாரிகளுடன் மேற்குப் பகுதியில் 3D மாதிரியாக உள்ளது.",
    "accessibilityInfo": "Level indoor floor reachable via West Doorway from Central Lobby.",
    "accessibilityInfoTa": "மத்தியக் கூடத்திலிருந்து மேற்கு வாயில் வழியாக சமதளத்தில் செல்லலாம்.",
    "timeSensitiveNotice": null,
    "quickGalleryLinks": [],
    "suggestedAiPrompt": "Is there a bookshop inside the museum pavilion?",
    "sourceUrl": "https://govtmuseumchennai.org/",
    "keywords": [
      "bookshop",
      "books",
      "publications",
      "souvenirs",
      "west wing"
    ]
  },
  {
    "id": "fac_lounge_seating",
    "zoneId": "amenities",
    "category": "Seating",
    "icon": "🛋️",
    "title": "Indoor Pavilion Rest Lounge & Benches",
    "titleTa": "உட்புற ஓய்வு இருக்கைகள்",
    "location": "Visitor Facilities Pavilion — Central & Cafe Wings",
    "locationTa": "பார்வையாளர் வசதிக் கூடம் — மத்திய மற்றும் கிழக்குப் பகுதிகள்",
    "associatedGallery": "museum-facilities",
    "physicalPresence": "verified_in_glb",
    "navigable": true,
    "navDestinationId": "dest-accessible-tactile",
    "meshNames": [
      "leather",
      "fabric",
      "fabric2"
    ],
    "coordinates": [
      -29.0,
      0.0,
      46.5
    ],
    "boardImage": null,
    "englishDescription": "Padded indoor benches and seating groups inside the Visitor Facilities Pavilion providing quiet rest stops between gallery tours.",
    "tamilDescription": "காட்சியகப் பார்வைக்கு இடையே ஓய்வெடுக்க வசதிக் கூடத்திற்குள் அமைக்கப்பட்டுள்ள உட்புற இருக்கைகள்.",
    "availabilityNote": "Physically modeled indoor leather and fabric seating across central pavilion and cafe.",
    "availabilityNoteTa": "வசதிக் கூடத்திற்குள் இருக்கைகள் 3D மாதிரியில் உள்ளன.",
    "accessibilityInfo": "Positioned along level ground-floor corridors (y = 0.0 m).",
    "accessibilityInfoTa": "தரைத்தள சமதளப் பகுதியில் அமைந்துள்ளன.",
    "timeSensitiveNotice": null,
    "quickGalleryLinks": [],
    "suggestedAiPrompt": "Where are indoor resting benches available?",
    "sourceUrl": "https://govtmuseumchennai.org/",
    "keywords": [
      "seating",
      "lounge",
      "bench",
      "rest area",
      "chairs",
      "indoor"
    ]
  },
  {
    "id": "fac_courtyard_benches",
    "zoneId": "amenities",
    "category": "Seating",
    "icon": "🌳",
    "title": "Courtyard Promenade Seating & Shade Benches",
    "titleTa": "வளாகத் தோட்ட நடைபாதை இருக்கைகள்",
    "location": "Central Campus Promenade — Between Ticket Plaza & Fountain",
    "locationTa": "மத்திய வளாக நடைபாதை — சீட்டு வளாகத்திற்கும் நீரூற்றுக்கும் இடையில்",
    "associatedGallery": "exterior-campus",
    "physicalPresence": "verified_in_glb",
    "navigable": true,
    "navDestinationId": "dest-courtyard-seating",
    "meshNames": [
      "Benches_Lighting_Benches"
    ],
    "coordinates": [
      0.0,
      0.24,
      62.0
    ],
    "boardImage": null,
    "englishDescription": "Outdoor garden benches lining the central stone promenade along the route connecting the Ticket Plaza, Visitor Facilities Pavilion, and the exhibition buildings.",
    "tamilDescription": "சீட்டு வளாகம், வசதிக் கூடம் மற்றும் காட்சியகங்களை இணைக்கும் மத்திய நடைபாதையில் உள்ள தோட்ட இருக்கைகள்.",
    "availabilityNote": "Physically modeled exterior promenade benches along the central courtyard walk.",
    "availabilityNoteTa": "மத்திய வெளிப்புற நடைபாதையில் இருக்கைகள் 3D மாதிரியில் உள்ளன.",
    "accessibilityInfo": "Open paved courtyard promenade (y = 0.24 m).",
    "accessibilityInfoTa": "சமதள கற்கள் பதிக்கப்பட்ட வெளிப்புற நடைபாதை.",
    "timeSensitiveNotice": null,
    "quickGalleryLinks": [],
    "suggestedAiPrompt": "Are there outdoor benches along the museum garden promenade?",
    "sourceUrl": "https://govtmuseumchennai.org/",
    "keywords": [
      "seating",
      "benches",
      "courtyard",
      "garden",
      "outdoor",
      "rest"
    ]
  },
  {
    "id": "fac_drinking_water",
    "zoneId": "amenities",
    "category": "Drinking Water",
    "icon": "💧",
    "title": "Drinking Water Stations (Information-Only)",
    "titleTa": "குடிநீர் வசதி (தகவல் மட்டும் — 3D மாதிரியில் இல்லை)",
    "location": "Unavailable in 3D Model — Ask On-Site Reception",
    "locationTa": "3D மாதிரியில் இல்லை — நேரில் வரவேற்பு மையத்தில் விசாரிக்கவும்",
    "associatedGallery": "museum-facilities",
    "physicalPresence": "unavailable_in_model",
    "navigable": false,
    "navDestinationId": null,
    "meshNames": [],
    "coordinates": null,
    "boardImage": null,
    "englishDescription": "Informational visitor notice regarding drinking water availability. No dedicated drinking water cooler or fountain mesh is modeled inside complete_museum.glb, so no 3D navigation coordinate is assigned.",
    "tamilDescription": "குடிநீர் வசதி குறித்த தகவல் அறிவிப்பு. complete_museum.glb 3D மாதிரியில் குடிநீர் குழாய் அல்லது நிலையம் தனியாக வடிவமைக்கப்படவில்லை.",
    "availabilityNote": "UNAVAILABLE IN 3D MODEL (Information-Only): Do not navigate to an unverified location. Check on-site staff or official visitor guide during physical visits.",
    "availabilityNoteTa": "3D மாதிரியில் இல்லை (தகவல் மட்டும்): நேரடி வருகையின்போது வளாகப் பணியாளர்களிடம் குடிநீர் இடத்தைக் கேட்டறியவும்.",
    "accessibilityInfo": "Information entry only.",
    "accessibilityInfoTa": "தகவல் பதிவு மட்டும்.",
    "timeSensitiveNotice": "Check on-site museum signage upon arrival.",
    "timeSensitiveNoticeTa": "நேரில் வருகையின்போது வளாக வழிகாட்டிப் பலகைகளைப் பார்க்கவும்.",
    "quickGalleryLinks": [],
    "suggestedAiPrompt": "Is drinking water modeled inside the 3D museum?",
    "sourceUrl": "https://govtmuseumchennai.org/",
    "keywords": [
      "drinking water",
      "water",
      "fountain",
      "refill",
      "hydration",
      "unavailable"
    ]
  },
  {
    "id": "fac_cloakroom_parking",
    "zoneId": "amenities",
    "category": "Visitor Information",
    "icon": "🎒",
    "title": "Cloakroom, Luggage Storage & Parking (Information-Only)",
    "titleTa": "பொருள் பாதுகாப்பு அறை மற்றும் வாகன நிறுத்தம் (தகவல் மட்டும்)",
    "location": "Unavailable in 3D Model — Check Official Museum Website",
    "locationTa": "3D மாதிரியில் இல்லை — அதிகாரப்பூர்வ இணையதளத்தைப் பார்க்கவும்",
    "associatedGallery": "exterior-campus",
    "physicalPresence": "unavailable_in_model",
    "navigable": false,
    "navDestinationId": null,
    "meshNames": [],
    "coordinates": null,
    "boardImage": null,
    "englishDescription": "Informational advisory for visitors planning bag storage or vehicle parking. Neither a cloakroom locker facility nor a vehicle parking zone is included inside complete_museum.glb.",
    "tamilDescription": "பொருள் பாதுகாப்பு அறை மற்றும் வாகன நிறுத்துமிடம் குறித்த தகவல். complete_museum.glb 3D மாதிரியில் இவை தனியாக வடிவமைக்கப்படவில்லை.",
    "availabilityNote": "UNAVAILABLE IN 3D MODEL (Information-Only): Listed for planning awareness only; no physical locker or parking coordinate exists in this virtual campus.",
    "availabilityNoteTa": "3D மாதிரியில் இல்லை (தகவல் மட்டும்): மெய்நிகர் வளாகத்தில் இவற்றுக்கான 3D பகுதி இல்லை.",
    "accessibilityInfo": "Information entry only.",
    "accessibilityInfoTa": "தகவல் பதிவு மட்டும்.",
    "timeSensitiveNotice": "Please check the official Government Museum, Chennai website for baggage rules and parking policies.",
    "timeSensitiveNoticeTa": "பொருள் பாதுகாப்பு மற்றும் வாகன நிறுத்த விதிகளுக்கு அதிகாரப்பூர்வ இணையதளத்தைப் பார்க்கவும்.",
    "quickGalleryLinks": [],
    "suggestedAiPrompt": "Are cloakroom or parking areas present in the 3D campus?",
    "sourceUrl": "https://govtmuseumchennai.org/",
    "keywords": [
      "cloakroom",
      "luggage",
      "baggage",
      "lockers",
      "parking",
      "unavailable"
    ]
  },
  {
    "id": "fac_tactile_route",
    "zoneId": "accessibility",
    "category": "Accessibility",
    "icon": "♿",
    "title": "Tactile Guidance Strip & Ground-Level Pavilion Access",
    "titleTa": "தொடு உணர்வு நடைபாதை மற்றும் தரைத்தள அணுகல்",
    "location": "Visitor Facilities Pavilion — Lobby Walkway (y = 0.0 m)",
    "locationTa": "பார்வையாளர் வசதிக் கூடம் — மத்திய நடைபாதை (y = 0.0 மீ)",
    "associatedGallery": "museum-facilities",
    "physicalPresence": "verified_in_glb",
    "navigable": true,
    "navDestinationId": "dest-accessible-tactile",
    "meshNames": [
      "tactile"
    ],
    "coordinates": [
      -29.0,
      0.0,
      46.5
    ],
    "boardImage": "/assets/museum/museum-facilities/boards/mapboard.webp",
    "englishDescription": "Verified tactile guidance flooring running north–south and east–west inside the Visitor Facilities Pavilion lobby (y = 0.0 m). Ground-level courtyard walkways also reach National Art Gallery and Natural History Gallery without stairs. Important limitation: Main Gallery entrance (ext_b1_steps) uses steps rather than a ramp.",
    "tamilDescription": "வசதிக் கூடத்திற்குள் உள்ள தொடு உணர்வு நடைபாதை (y = 0.0 மீ). தேசிய கலைக் காட்சியகம் மற்றும் இயற்கை வரலாற்றுக் காட்சியகத்தை படிக்கட்டு இன்றி அடையலாம். முக்கிய குறிப்பு: பிரதான காட்சியக நுழைவாயிலில் படிக்கட்டுகள் உள்ளன.",
    "availabilityNote": "Tactile floor strip is physically modeled in mod_museum_facilities; step-free campus access applies ONLY to ground-level halls (Facilities, National Art, Natural History), NOT Main Gallery stairs.",
    "availabilityNoteTa": "தொடு உணர்வுப் பாதை 3D மாதிரியில் உள்ளது; ஆனால் பிரதான காட்சியகத்திற்குச் செல்ல படிக்கட்டுகள் உள்ளன என்பதைக் கவனிக்கவும்.",
    "accessibilityInfo": "Verified Ground-Level Wings: Visitor Facilities (y=0.0 m), National Art Gallery (y=0.0 m), Natural History Gallery (y=0.0 m). Main Gallery Entrance has steps (y=0.24 m -> 1.0 m -> 0.0 m).",
    "accessibilityInfoTa": "தரைத்தள அணுகல்: வசதிக் கூடம், தேசிய கலை மற்றும் இயற்கை வரலாற்றுக் காட்சியகங்கள். பிரதான காட்சியகத்தில் படிக்கட்டு உள்ளது.",
    "timeSensitiveNotice": null,
    "quickGalleryLinks": [
      {
        "label": "National Art (Ground-Level)",
        "destId": "dest-national-art"
      },
      {
        "label": "Natural History (Ground-Level)",
        "destId": "dest-natural-history"
      }
    ],
    "suggestedAiPrompt": "Which museum buildings have ground-level step-free entrances in this 3D campus?",
    "sourceUrl": "https://govtmuseumchennai.org/",
    "keywords": [
      "accessibility",
      "wheelchair",
      "tactile",
      "step-free",
      "ramp",
      "assistance"
    ]
  },
  {
    "id": "fac_lifts_accessible_wc",
    "zoneId": "accessibility",
    "category": "Accessibility",
    "icon": "🛗",
    "title": "Elevator / Lift & Dedicated Accessible Restroom (Information-Only)",
    "titleTa": "மின்தூக்கி (Lift) மற்றும் சிறப்புக் கழிவறை (தகவல் மட்டும்)",
    "location": "Unavailable in 3D Model — Single-Storey Ground Campus",
    "locationTa": "3D மாதிரியில் இல்லை — தரைத்தள வளாக அமைப்பு",
    "associatedGallery": "museum-facilities",
    "physicalPresence": "unavailable_in_model",
    "navigable": false,
    "navDestinationId": null,
    "meshNames": [],
    "coordinates": null,
    "boardImage": null,
    "englishDescription": "No passenger lift, mechanical platform, or dedicated accessible restroom interior stall is modeled inside complete_museum.glb. All galleries sit on a single main floor level with stepped exterior podiums only at Building 1 (Main Gallery).",
    "tamilDescription": "complete_museum.glb 3D மாதிரியில் மின்தூக்கி (Lift) அல்லது தனி அணுகல் கழிவறை உள்ளமைப்பு வடிவமைக்கப்படவில்லை.",
    "availabilityNote": "UNAVAILABLE IN 3D MODEL (Information-Only): Visitors seeking wheelchair assistance or ramp/lift support for the physical museum should check official site guidance beforehand.",
    "availabilityNoteTa": "3D மாதிரியில் இல்லை (தகவல் மட்டும்): நேரடி வருகையின்போது அதிகாரப்பூர்வ அணுகல்தன்மை உதவிகளை இணையதளத்தில் சரிபார்க்கவும்.",
    "accessibilityInfo": "Do not assume ramp access to Building 1 steps; contact official museum helpdesk before physical visits.",
    "accessibilityInfoTa": "பிரதான கட்டிடப் படிக்கட்டுகளில் சாய்தளம் உள்ளதாகக் கருத வேண்டாம்.",
    "timeSensitiveNotice": "Please check https://govtmuseumchennai.org for verified visitor accessibility arrangements.",
    "timeSensitiveNoticeTa": "சரிபார்க்கப்பட்ட அணுகல்தன்மை தகவல்களுக்கு https://govtmuseumchennai.org ஐப் பார்க்கவும்.",
    "quickGalleryLinks": [],
    "suggestedAiPrompt": "Are elevators or wheelchair ramps modeled inside the museum?",
    "sourceUrl": "https://govtmuseumchennai.org/",
    "keywords": [
      "lift",
      "elevator",
      "ramp",
      "accessible restroom",
      "wheelchair",
      "unavailable"
    ]
  },
  {
    "id": "fac_pavilion_exits",
    "zoneId": "safety",
    "category": "Safety",
    "icon": "🚪",
    "title": "Marked Pavilion Exits & Directional Exit Signs",
    "titleTa": "வசதிக் கூடத்தின் வெளியேறும் வழிகள் மற்றும் அறிவிப்புப் பலகைகள்",
    "location": "Visitor Facilities Pavilion — North Door & South Door",
    "locationTa": "பார்வையாளர் வசதிக் கூடம் — வடக்கு மற்றும் தெற்கு வாயில்கள்",
    "associatedGallery": "museum-facilities",
    "physicalPresence": "verified_in_glb",
    "navigable": true,
    "navDestinationId": "dest-fac-north-exit",
    "secondaryNavDestinationId": "dest-fac-south-exit",
    "meshNames": [
      "signs",
      "bezel"
    ],
    "coordinates": [
      -29.0,
      0.0,
      39.2
    ],
    "boardImage": "/assets/museum/museum-facilities/boards/dirboard.webp",
    "englishDescription": "Marked North and South Pavilion exits fitted with ceiling/doorway directional exit signage leading safely out into the open central courtyard promenade.",
    "tamilDescription": "பார்வையாளர் வசதிக் கூடத்திலிருந்து திறந்தவெளி வளாகத்திற்குப் பாதுகாப்பாக வெளியேறும் வடக்கு மற்றும் தெற்கு வாயில்கள்.",
    "availabilityNote": "Physically modeled doorway exits (fac_north_door & fac_south_door) and illuminated signs mesh.",
    "availabilityNoteTa": "வடக்கு மற்றும் தெற்கு வாயில்களும் வெளியேறும் குறியீட்டுப் பலகைகளும் 3D மாதிரியில் உள்ளன.",
    "accessibilityInfo": "Wide unobstructed courtyard exits on ground level (y = 0.0 m).",
    "accessibilityInfoTa": "தரைத்தளத்தில் தடையற்ற அகலமான வெளியேறும் வழிகள்.",
    "timeSensitiveNotice": null,
    "quickGalleryLinks": [
      {
        "label": "Navigate to South Door",
        "destId": "dest-fac-south-exit"
      },
      {
        "label": "Main Museum Gate Exit",
        "destId": "dest-main-exit"
      }
    ],
    "suggestedAiPrompt": "Where are the nearest exits from the Visitor Facilities Pavilion?",
    "sourceUrl": "https://govtmuseumchennai.org/",
    "keywords": [
      "exit",
      "exits",
      "emergency exit",
      "safety",
      "doorway",
      "egress"
    ]
  },
  {
    "id": "fac_main_gate_exit",
    "zoneId": "safety",
    "category": "Emergency",
    "icon": "🚨",
    "title": "Main Campus Gate Egress & Open Assembly Courtyard",
    "titleTa": "பிரதான வளாக வெளியேறும் வாயில் மற்றும் திறந்தவெளி முற்றம்",
    "location": "Main Visitor Gate & South Promenade Courtyard",
    "locationTa": "பிரதான நுழைவு வாயில் மற்றும் தெற்குத் திறந்தவெளி முற்றம்",
    "associatedGallery": "exterior-campus",
    "physicalPresence": "verified_in_glb",
    "navigable": true,
    "navDestinationId": "dest-main-exit",
    "meshNames": [
      "Main_Visitor_Gate"
    ],
    "coordinates": [
      0.0,
      0.24,
      85.0
    ],
    "boardImage": null,
    "englishDescription": "Primary campus exit archway leading out from the open garden promenade past the Ticket Plaza to the public street edge.",
    "tamilDescription": "திறந்தவெளித் தோட்ட நடைபாதை மற்றும் சீட்டு வளாகத்தைக் கடந்து வெளியே செல்லும் பிரதான வளாக வாயில்.",
    "availabilityNote": "Physically modeled Main Visitor Gate archway (ext_gate_arch). Official emergency assembly signs are not placed in the 3D scene.",
    "availabilityNoteTa": "பிரதான வாயில் வளைவு 3D மாதிரியில் உள்ளது; அவசரக் கூடுதல் இடப் பலகைகள் தனியாக இல்லை.",
    "accessibilityInfo": "Open paved promenade leading cleanly to Main Gate.",
    "accessibilityInfoTa": "பிரதான வாயில் வரை சமதள கற்கள் நடைபாதை.",
    "timeSensitiveNotice": null,
    "quickGalleryLinks": [],
    "suggestedAiPrompt": "How do I reach the main exit gate of the museum campus?",
    "sourceUrl": "https://govtmuseumchennai.org/",
    "keywords": [
      "emergency",
      "main exit",
      "gate",
      "evacuation",
      "courtyard",
      "safety"
    ]
  },
  {
    "id": "fac_first_aid_safety_rules",
    "zoneId": "safety",
    "category": "Emergency",
    "icon": "⛑️",
    "title": "First-Aid Advisory, Prohibited Items & Visitor Conduct",
    "titleTa": "முதலுதவி வழிகாட்டல் மற்றும் பாதுகாப்பு விதிகள் (தகவல் மட்டும்)",
    "location": "Information-Only Entry — No Medical Room Modeled in 3D Scene",
    "locationTa": "தகவல் பதிவு மட்டும் — 3D மாதிரியில் முதலுதவி அறை இல்லை",
    "associatedGallery": "museum-facilities",
    "physicalPresence": "unavailable_in_model",
    "navigable": false,
    "navDestinationId": null,
    "meshNames": [],
    "coordinates": null,
    "boardImage": null,
    "englishDescription": "Essential safety and preservation rules: (1) Do not touch bronze sculptures, stone reliefs, frames, or display glass; (2) Keep corridors, tactile strips, and exits clear; (3) No food, drink, or flash photography inside exhibition galleries. No dedicated First-Aid room or verified emergency helpline phone number is modeled inside the 3D campus.",
    "tamilDescription": "முக்கிய பாதுகாப்பு மற்றும் அருங்காட்சியக விதிகள்: (1) சிலைகள், கல்வெட்டுகள் மற்றும் காட்சிப் பெட்டிகளைத் தொடக் கூடாது; (2) நடைபாதைகள் மற்றும் வெளியேறும் வழிகளைத் தடையின்றி வைத்திருக்கவும்; (3) காட்சியகங்களுக்குள் உணவு, பானம் மற்றும் ஃபிளாஷ் புகைப்படம் தவிர்க்கவும். 3D மாதிரியில் தனி முதலுதவி அறை இல்லை.",
    "availabilityNote": "UNAVAILABLE IN 3D MODEL (Information-Only): Emergency phone numbers and First-Aid room locations are intentionally not invented. Follow official on-site museum staff in physical emergencies.",
    "availabilityNoteTa": "3D மாதிரியில் இல்லை (தகவல் மட்டும்): அவசரத் தொலைபேசி எண்கள் கற்பனையாகச் சேர்க்கப்படவில்லை.",
    "accessibilityInfo": "High-contrast readability notice.",
    "accessibilityInfoTa": "தெளிவான வாசிப்பு வடிவமைப்பு.",
    "timeSensitiveNotice": "Please verify official emergency & medical assistance contacts via https://govtmuseumchennai.org or gallery security desks on-site.",
    "timeSensitiveNoticeTa": "அதிகாரப்பூர்வ அவசரத் தொடர்பு எண்களுக்கு https://govtmuseumchennai.org இணையதளத்தைப் பார்க்கவும்.",
    "quickGalleryLinks": [],
    "suggestedAiPrompt": "What are the visitor safety rules and photography guidelines?",
    "sourceUrl": "https://govtmuseumchennai.org/",
    "keywords": [
      "first aid",
      "medical",
      "emergency",
      "safety rules",
      "prohibited",
      "conduct",
      "unavailable"
    ]
  }
];

export function getFacilityById(id: string | null): MuseumFacilityItem | null {
  if (!id) return null;
  return MUSEUM_FACILITIES.find((f) => f.id === id) ?? null;
}
