// Auto-generated bilingual 2D exhibit metadata for Archaeology & Bronze and Cultural Heritage (Phase 7)
export type ArchCult2DGalleryId = 'archaeology-bronze' | 'cultural-heritage';

export interface ArchCult2DExhibit {
  artifactId: string;
  galleryId: ArchCult2DGalleryId;
  galleryName: string;
  category: string;
  name: string;
  tamilTitle: string;
  locationWithinGallery: string;
  historicalPeriod: string;
  geographicProvenance: string;
  material: string;
  fullImagePath: string;
  thumbnailPath: string;
  fullImageBytes: number;
  thumbImageBytes: number;
  fullDimensions: [number, number];
  thumbDimensions: [number, number];
  placement: {
    position: [number, number, number];
    rotationY: number;
    panelSize: [number, number];
    facingDirection: string;
  };
  englishDescription: string;
  tamilDescription: string;
  culturalSignificance: string;
  importantFacts: string[];
  importantFactsTa: string[];
  source: {
    institution: string;
    imageTitle: string;
    creator: string;
    sourceUrl: string;
    license: string;
    licenseUrl: string;
    attribution: string;
  };
  keywords: string[];
  relatedExhibits: string[];
}

export const ARCH_CULT_2D_EXHIBITS: ArchCult2DExhibit[] = [
  {
    "artifactId": "arch_coins_2d_001",
    "galleryId": "archaeology-bronze",
    "galleryName": "Archaeology and Bronze Gallery",
    "category": "Coins & Numismatics (2D)",
    "name": "Ancient Indian Coins and Numismatics (Kushan Gold Dinar of Huvishka)",
    "tamilTitle": "பண்டைய இந்திய நாணயவியல் (குஷான மன்னர் ஹுவிஷ்கரின் தங்க தினாரா நாணயம்)",
    "locationWithinGallery": "South Wall Numismatics Bay (above Ancient Coin Showcase)",
    "historicalPeriod": "c. 106–149 CE (Kushan Empire, Mathura region)",
    "geographicProvenance": "India (Mathura, Kushan period; CMA Acc. 1999.227)",
    "material": "Struck gold coin (obverse & reverse museum plate); diameter 2.2 cm",
    "fullImagePath": "/assets/museum/archaeology-bronze/exhibits/arch_coins_huvishka.webp",
    "thumbnailPath": "/assets/museum/archaeology-bronze/exhibits/arch_coins_huvishka_thumb.webp",
    "fullImageBytes": 199050,
    "thumbImageBytes": 30660,
    "fullDimensions": [
      1400,
      702
    ],
    "thumbDimensions": [
      512,
      257
    ],
    "placement": {
      "position": [
        21.0,
        1.95,
        -50.25
      ],
      "rotationY": 3.141592653589793,
      "panelSize": [
        1.68,
        0.84
      ],
      "facingDirection": "North (-Z) into South Vitrine Aisle"
    },
    "englishDescription": "High-resolution obverse and reverse museum photograph of a struck gold dinar of Kushan ruler Huvishka from Mathura (c. 106–149 CE), illustrating how ancient Indian coinage preserves portraits, scripts, royal emblems (tamga), metallurgy, and cross-regional trade links.",
    "tamilDescription": "வட இந்தியாவின் மதுரா பகுதியில் குஷான மன்னர் ஹுவிஷ்கர் காலத்தில் (கி.பி. 106–149) வெளியிடப்பட்ட தங்க தினாரா நாணயத்தின் முன்புறம் மற்றும் பின்புறம். பண்டைய இந்திய நாணயவியல் அரச இலச்சினைகள், எழுத்து வடிவங்கள், உலோகவியல் மற்றும் வணிகத் தொடர்புகளுக்கு முக்கிய வரலாற்றுச் சான்றாக விளங்குகிறது.",
    "culturalSignificance": "Complements the glass coin vitrines below by explaining iconographic symbolism, die-striking craft, and how numismatics helps date Indian dynasties alongside punch-marked, Satavahana, Roman trade, and Chola coinage.",
    "importantFacts": [
      "Diameter: 2.2 cm (7/8 in.); struck in gold during Huvishka's reign in northern India.",
      "Obverse portrays the crowned bust of the monarch holding a sceptre surrounded by a Greek-script Bactrian legend.",
      "Reverse pairs a standing deity motif with a pearl border and dynastic royal monogram (tamga).",
      "Preserved in The Cleveland Museum of Art Open Access Collection (Anonymous Gift, 1999.227)."
    ],
    "importantFactsTa": [
      "விட்டம்: 2.2 செ.மீ.; கி.பி. 106–149 காலகட்டத்தில் மதுரா பகுதியில் வெளியிடப்பட்ட தங்க நாணயம்.",
      "முன்புறத்தில் கிரீடம் அணிந்து செங்கோல் ஏந்திய மன்னர் ஹுவிஷ்கரின் உருவம் மற்றும் சுற்றெழுத்துகள் உள்ளன.",
      "பின்புறத்தில் தெய்வ உருவம், முத்து வட்ட விளிம்பு மற்றும் குஷான அரச முத்திரை (தம்கா) பொறிக்கப்பட்டுள்ளது.",
      "கிளீவ்லேண்ட் கலை அருங்காட்சியகத்தின் CC0 திறந்த அணுகல் தொகுப்பிலிருந்து (1999.227) பெறப்பட்டது."
    ],
    "source": {
      "institution": "The Cleveland Museum of Art (Open Access)",
      "imageTitle": "Coin (Obverse & Reverse, c. 106–149 CE, Mathura, Kushan period)",
      "creator": "The Cleveland Museum of Art (Anonymous Gift)",
      "sourceUrl": "https://clevelandart.org/art/1999.227",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "attribution": "Coin, c. 106–149 CE. India, Mathura, Kushan period. The Cleveland Museum of Art, Anonymous Gift, 1999.227 (CC0 1.0). Resized to 1400x702 WebP and 512x257 thumbnail."
    },
    "keywords": [
      "coin",
      "coins",
      "numismatics",
      "gold dinar",
      "kushan",
      "huvishka",
      "mathura",
      "ancient currency",
      "archaeology"
    ],
    "relatedExhibits": [
      "arch_pottery_001",
      "arch_casting_2d_001",
      "arch_nataraja_001"
    ]
  },
  {
    "artifactId": "arch_casting_2d_001",
    "galleryId": "archaeology-bronze",
    "galleryName": "Archaeology and Bronze Gallery",
    "category": "Metalworking & Casting (2D)",
    "name": "Traditional Lost-Wax Bronze Casting (Madhuchishta Vidhana)",
    "tamilTitle": "பாரம்பரிய மெழுகு இழப்பு வெண்கல வார்ப்பு முறை (மதுசிஷ்ட விதானம்)",
    "locationWithinGallery": "North Wall Bronze Craft Panel (Frame #16)",
    "historicalPeriod": "Living Tamil Sthapati Craft Tradition (Swamimalai Lineage)",
    "geographicProvenance": "Swamimalai, Thanjavur district, Tamil Nadu, India",
    "material": "Beeswax & resin model, Kaveri alluvial clay mould, molten bronze (Panchaloha)",
    "fullImagePath": "/assets/museum/archaeology-bronze/exhibits/arch_lost_wax_swamimalai.webp",
    "thumbnailPath": "/assets/museum/archaeology-bronze/exhibits/arch_lost_wax_swamimalai_thumb.webp",
    "fullImageBytes": 166684,
    "thumbImageBytes": 26802,
    "fullDimensions": [
      1400,
      933
    ],
    "thumbDimensions": [
      512,
      341
    ],
    "placement": {
      "position": [
        22.65,
        1.48,
        -74.08
      ],
      "rotationY": 0.0,
      "panelSize": [
        1.2,
        0.8
      ],
      "facingDirection": "South (+Z) facing Bronze Promenade"
    },
    "englishDescription": "Documentary workshop photograph from Swamimalai, Tamil Nadu showing a sthapati shaping a beeswax sculpture over heated tools before clay investment. In Indian bronze craft (Madhuchishta Vidhana / cire perdue), each wax original is encased in clay, melted out, and replaced by molten alloy so every bronze statue is unique.",
    "tamilDescription": "தமிழ்நாட்டின் சுவாமிமலையில் பாரம்பரிய ஸ்தபதி ஒருவர் தேன்மெழுகு மற்றும் குங்கிலியம் கொண்டு சிலை வடிவமைக்கும் காட்சி. 'மதுசிஷ்ட விதானம்' எனப்படும் மெழுகு இழப்பு வார்ப்பு முறையில், மெழுகு உருவத்தின் மீது காவிரி களிமண் பூசி, சூடேற்றி மெழுகை வெளியேற்றியபின் உருகிய பஞ்சலோக வெண்கலம் ஊற்றப்பட்டு ஒவ்வொரு சிற்பமும் தனித்துவமாக உருவாக்கப்படுகிறது.",
    "culturalSignificance": "Explains the four metallurgical stages—wax modeling, clay moulding, dewaxing & pouring, and manual chasing—behind the Chola-style Somaskanda and Nataraja bronze sculptures exhibited in this hall.",
    "importantFacts": [
      "Stage 1 — Wax Model (Karu): Solid or core-supported figurine sculpted in blended beeswax and dammar resin using canonical proportions.",
      "Stage 2 — Clay Mould: Layered Kaveri alluvial clay coats reinforce the wax model while preserving pouring sprues and air vents.",
      "Stage 3 — Dewaxing & Casting: Baking the mould drains out the melted wax ('lost wax') and molten bronze alloy is poured into the cavity.",
      "Stage 4 — Breaking & Chasing: Cracking open the baked clay shell reveals a one-of-a-kind bronze cast refined with fine steel chisels."
    ],
    "importantFactsTa": [
      "நிலை 1 — மெழுகு மாதிரி (கரு): தேன்மெழுகு மற்றும் குங்கிலியக் கலவையால் அளவு விதிகளின்படி சிற்பம் வடிவமைக்கப்படும்.",
      "நிலை 2 — களிமண் பூச்சு: காவிரிக் களிமண் பல அடுக்குகளாகப் பூசப்பட்டு உருகிய உலோகம் ஊற்றும் துளைகள் விடப்படும்.",
      "நிலை 3 — மெழுகு நீக்கம் & வார்ப்பு: அச்சைச் சூடாக்கி மெழுகை உருக்கி வெளியேற்றியபின் உருகிய பஞ்சலோகக் கலவை ஊற்றப்படும்.",
      "நிலை 4 — செதுக்குதல் & மெருகூட்டல்: மண் அச்சு உடைக்கப்பட்டு சிற்பம் உளியால் செதுக்கி மெருகூட்டப்படும்."
    ],
    "source": {
      "institution": "Wikimedia Commons",
      "imageTitle": "Panchaloha-Lost-wax casting-Swamimalai-WUS-03162.jpg",
      "creator": "Rainer Halama",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Panchaloha-Lost-wax_casting-Swamimalai-WUS-03162.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "attribution": "\"Panchaloha-Lost-wax casting-Swamimalai-WUS-03162.jpg\" by Rainer Halama (Wikimedia Commons), licensed under CC BY-SA 4.0. Modified: resized to 1400x933 WebP and 512x341 thumbnail."
    },
    "keywords": [
      "lost wax",
      "cire perdue",
      "madhuchishta vidhana",
      "swamimalai",
      "panchaloha",
      "bronze casting",
      "metallurgy",
      "sthapati"
    ],
    "relatedExhibits": [
      "arch_nataraja_001",
      "arch_somaskanda_001",
      "arch_coins_2d_001"
    ]
  },
  {
    "artifactId": "cult_temple_arch_2d_001",
    "galleryId": "cultural-heritage",
    "galleryName": "Cultural Heritage Gallery",
    "category": "Temple Architecture (2D)",
    "name": "South Indian Dravida Temple Architecture (Madurai Meenakshi Gopuram)",
    "tamilTitle": "தென்னிந்திய திராவிடக் கோயில் கட்டிடக்கலை (மதுரை மீனாட்சியம்மன் கோபுரம்)",
    "locationWithinGallery": "East Wall Heritage Bay (South Wing Clear Span)",
    "historicalPeriod": "Dravida Architectural Tradition (Madurai Temple Complex, Pandya–Nayaka phases)",
    "geographicProvenance": "Madurai, Tamil Nadu, India",
    "material": "Carved granite basement (adhishthana) with multi-tiered brick-and-stucco gopuram",
    "fullImagePath": "/assets/museum/cultural-heritage/exhibits/cult_meenakshi_gopuram.webp",
    "thumbnailPath": "/assets/museum/cultural-heritage/exhibits/cult_meenakshi_gopuram_thumb.webp",
    "fullImageBytes": 294914,
    "thumbImageBytes": 45928,
    "fullDimensions": [
      1050,
      1400
    ],
    "thumbDimensions": [
      384,
      512
    ],
    "placement": {
      "position": [
        83.3,
        1.92,
        7.0
      ],
      "rotationY": -1.5707963267948966,
      "panelSize": [
        1.14,
        1.52
      ],
      "facingDirection": "West (-X) across Heritage Textile Aisle"
    },
    "englishDescription": "Architectural photograph of a towering polychrome gateway gopuram of the Meenakshi Amman Temple in Madurai, Tamil Nadu. Dravida temple complexes articulate sacred geometry through outer gateway gopurams, pillared mandapas, and inner sanctum vimanas.",
    "tamilDescription": "தமிழ்நாட்டின் மதுரை மீனாட்சியம்மன் கோயிலின் வண்ணமயமான பல அடுக்கு ராஜகோபுரம். தென்னிந்திய திராவிடக் கோயில் கட்டிடக்கலையில் கருவறைக்கு மேலுள்ள விமானம், தூண்கள் நிறைந்த மண்டபங்கள் மற்றும் பிரகார வாயில்களில் உயர்ந்து நிற்கும் கோபுரங்கள் ஆகியவை முக்கிய கூறுகளாகும்.",
    "culturalSignificance": "Illustrates how gateway gopurams, columned mandapas, and terraced sanctum towers structure South Indian civic-sacred architecture alongside the Mahabalipuram granite wall exhibit.",
    "importantFacts": [
      "Gopuram vs. Vimana: Towering rectangular gopurams crown temple enclosure gateways, whereas the vimana rises directly above the inner sanctum.",
      "Lower granite plinths (adhishthana) frame monumental doorways supporting tapering brick-and-lime-stucco stories (talas).",
      "Topped by a barrel-vaulted sala shikhara roof aligned with gilded kalasa finials.",
      "Polychrome tiers present sculpted narratives integrating architecture, mythology, and Tamil workshop traditions."
    ],
    "importantFactsTa": [
      "கோபுரம் மற்றும் விமானம்: கோபுரங்கள் வெளிச்சுற்று வாயில்களிலும், விமானம் கருவறையின் மீதும் அமைக்கப்படும்.",
      "கீழ்த்தளம் உறுதியான கருங்கற்களால் கட்டப்பட்டு, மேல் அடுக்குகள் செங்கல் மற்றும் சுண்ணாம்புச் சுதை சிற்பங்களால் அலங்கரிக்கப்படுகின்றன.",
      "உச்சியில் சாலா விமான வடிவக் கூரையும் வரிசையான கலசங்களும் அமைந்துள்ளன.",
      "மண்டபங்கள் வழியே பக்தர்கள் மற்றும் திருவிழா ஊர்வலங்கள் உட்சுற்றுக்குச் செல்லும் வகையில் திட்டமிடப்பட்டது."
    ],
    "source": {
      "institution": "Wikimedia Commons",
      "imageTitle": "Gopurams of the Madurai Meenakshi Temple, Madurai, Tamil Nadu, India (2010).jpg",
      "creator": "Maitreyo Bhattacharjee",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gopurams_of_the_Madurai_Meenakshi_Temple,_Madurai,_Tamil_Nadu,_India_(2010).jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "attribution": "\"Gopurams of the Madurai Meenakshi Temple, Madurai, Tamil Nadu, India (2010).jpg\" by Maitreyo Bhattacharjee (Wikimedia Commons), licensed under CC BY-SA 4.0. Modified: resized to 1050x1400 WebP and 384x512 thumbnail."
    },
    "keywords": [
      "temple architecture",
      "dravida",
      "gopuram",
      "vimana",
      "mandapa",
      "meenakshi",
      "madurai",
      "tamil nadu",
      "heritage"
    ],
    "relatedExhibits": [
      "cult_mahabalipuram_wall_001",
      "cult_craftsmanship_2d_001",
      "cult_simma_yazhi_001"
    ]
  },
  {
    "artifactId": "cult_craftsmanship_2d_001",
    "galleryId": "cultural-heritage",
    "galleryName": "Cultural Heritage Gallery",
    "category": "Stone & Temple Craft (2D)",
    "name": "Traditional South Indian Stone Craftsmanship (Airavatesvara Temple Pillar, Darasuram)",
    "tamilTitle": "பாரம்பரியத் தென்னிந்தியக் கற்சிற்பக் கலை (தாராசுரம் ஐராவதேஸ்வரர் கோயில் தூண்)",
    "locationWithinGallery": "West Wall Heritage Bay (South Wing Clear Span)",
    "historicalPeriod": "12th century CE (Later Chola period, reign of Rajaraja Chola II)",
    "geographicProvenance": "Darasuram (near Kumbakonam), Thanjavur district, Tamil Nadu, India",
    "material": "Hand-carved crystalline granite (high-relief pillar and mandapa wall)",
    "fullImagePath": "/assets/museum/cultural-heritage/exhibits/cult_airavatesvara_pillar.webp",
    "thumbnailPath": "/assets/museum/cultural-heritage/exhibits/cult_airavatesvara_pillar_thumb.webp",
    "fullImageBytes": 260192,
    "thumbImageBytes": 42462,
    "fullDimensions": [
      1400,
      933
    ],
    "thumbDimensions": [
      512,
      341
    ],
    "placement": {
      "position": [
        71.46,
        1.9,
        7.0
      ],
      "rotationY": 1.5707963267948966,
      "panelSize": [
        1.56,
        1.04
      ],
      "facingDirection": "East (+X) across Heritage Textile Aisle"
    },
    "englishDescription": "Detailed heritage photograph of a carved granite pillar and mandapa wall inside the 12th-century Chola Airavatesvara Temple at Darasuram. Recognized for jewel-like micro-carving in tough granite, artisans layered square ornamental panels, foliate scrolls, and architectural niches into structural columns.",
    "tamilDescription": "கி.பி. 12-ஆம் நூற்றாண்டைச் சேர்ந்த தாராசுரம் ஐராவதேஸ்வரர் கோயிலில் (இரண்டாம் இராஜராஜ சோழன் காலம்) கடினமான கருங்கல்லில் நுட்பமாகச் செதுக்கப்பட்ட மண்டபத் தூண் மற்றும் சுவர்ச் சிற்பங்கள். சோழர் காலக் கற்சிற்பக் கலையின் நுண்ணிய வேலைப்பாட்டிற்கு இது சிறந்த சான்றாகும்.",
    "culturalSignificance": "Complements the earlier Pallava granite Simha Yazhi and Mahabalipuram reliefs by showcasing 12th-century Chola mandapa stone-carving technique and geometric pillar ornamentation.",
    "importantFacts": [
      "Airavatesvara Temple at Darasuram is part of the UNESCO World Heritage 'Great Living Chola Temples'.",
      "Chola artisans carved hard granite without soft-stone shortcuts, achieving fine miniature reliefs using iron chisels and stone abrasives.",
      "Pillars balance load-bearing geometry with ornamental square cuboids (saduram), faceted bands (kattu), and bracket capitals.",
      "Every relief niche integrates narrative iconography, floral creepers, and classical architectural mouldings."
    ],
    "importantFactsTa": [
      "தாராசுரம் ஐராவதேஸ்வரர் கோயில் யுனெஸ்கோ உலகப் பாரம்பரியச் சின்னமான 'மாபெரும் வாழும் சோழர் கோயில்கள்' தொகுப்பில் ஒன்றாகும்.",
      "கடினமான கருங்கல்லிலும் அணிகலன்களைப் போன்று நுட்பமான புடைப்புச் சிற்பங்களைச் செதுக்கும் திறன் இங்கு வெளிப்படுகிறது.",
      "சதுரம், கட்டு மற்றும் போதிகை போன்ற பாரம்பரியத் தூண் கூறுகளில் சிற்பத் தொகுதிகள் செதுக்கப்பட்டுள்ளன.",
      "சோழர் கால மண்டபக் கட்டிடக்கலை மற்றும் கற்சிற்ப மரபின் உச்சகட்ட வளர்ச்சியை இது பிரதிபலிக்கிறது."
    ],
    "source": {
      "institution": "Wikimedia Commons",
      "imageTitle": "A Dravidian architecture Pillar in Airavatesvara Temple, Darasuram @ Thanjavur district..JPG",
      "creator": "KARTY JazZ",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_Dravidian_architecture_Pillar_in_Airavatesvara_Temple,_Darasuram_@_Thanjavur_district..JPG",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "attribution": "\"A Dravidian architecture Pillar in Airavatesvara Temple, Darasuram @ Thanjavur district..JPG\" by KARTY JazZ (Wikimedia Commons), licensed under CC BY-SA 4.0. Modified: resized to 1400x933 WebP and 512x341 thumbnail."
    },
    "keywords": [
      "stone carving",
      "craftsmanship",
      "pillar",
      "airavatesvara",
      "darasuram",
      "chola",
      "granite",
      "relief"
    ],
    "relatedExhibits": [
      "cult_temple_arch_2d_001",
      "cult_mahabalipuram_wall_001",
      "cult_simma_yazhi_001"
    ]
  }
];

export function getArchCult2DExhibitById(id: string | null): ArchCult2DExhibit | null {
  if (!id) return null;
  return ARCH_CULT_2D_EXHIBITS.find((e) => e.artifactId === id) ?? null;
}
