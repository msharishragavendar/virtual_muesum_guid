// Auto-generated typed catalog for National Art Gallery (Phase 4)
export type NationalArtZoneId =
  | 'traditional-painting'
  | 'miniature-painting'
  | 'indian-artists'
  | 'modern-contemporary'
  | 'sculpture-heritage';

export interface NationalArtExhibit {
  exhibitId: string;
  galleryId: 'national-art-gallery';
  galleryName: string;
  zoneId: NationalArtZoneId;
  zoneName: string;
  title: string;
  tamilTitle: string;
  artistOrTradition: string;
  period: string;
  regionOfOrigin: string;
  technique: string;
  culturalSignificance: string;
  englishDescription: string;
  tamilDescription: string;
  interestingFacts: string[];
  imagePath: string;
  thumbnailPath: string;
  plaqueImagePath: string;
  imageDimensions: number[];
  thumbnailDimensions: number[];
  meshName: string;
  frameDimensionsMeters: [number, number];
  plaquePlacement: {
    position: [number, number, number];
    rotationY: number;
  };
  source: {
    collection: string;
    originalTitle: string;
    attribution: string;
    sourceUrl: string;
    license: string;
    licenseUrl: string;
  };
  relatedExhibits: string[];
  keywords: string[];
  optimizationStats: {
    rawBytes: number;
    fullBytes: number;
    thumbBytes: number;
  };
}

export const NATIONAL_ART_ZONES: Array<{ id: NationalArtZoneId; label: string; tamilLabel: string }> = [
  { id: 'traditional-painting', label: 'Zone 1: Traditional Painting', tamilLabel: 'பாரம்பரிய ஓவியம்' },
  { id: 'miniature-painting', label: 'Zone 2: Miniature Painting', tamilLabel: 'நுண்ணோவியக் கலை' },
  { id: 'indian-artists', label: 'Zone 3: Famous Indian Artists', tamilLabel: 'புகழ்பெற்ற இந்திய ஓவியர்கள்' },
  { id: 'modern-contemporary', label: 'Zone 4: Modern & Contemporary', tamilLabel: 'நவீன & சமகால ஓவியம்' },
  { id: 'sculpture-heritage', label: 'Zone 5: Sculpture & Heritage', tamilLabel: 'சிற்பம் & கலை மரபு' },
];

export const NATIONAL_ART_EXHIBITS: NationalArtExhibit[] = [
  {
    "exhibitId": "nag_tanjore_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "traditional-painting",
    "zoneName": "Zone 1: Traditional Indian Painting",
    "title": "Thanjavur (Tanjore) Painting — Krishna",
    "tamilTitle": "தஞ்சாவூர் ஓவியம் — கிருஷ்ணர்",
    "artistOrTradition": "Thanjavur Traditional School (Tamil Nadu)",
    "period": "Contemporary / Traditional Heritage Revival",
    "regionOfOrigin": "Thanjavur, Tamil Nadu",
    "technique": "Wood panel, cotton cloth, limestone chalk-gesso (*sukkān*) relief, 22k gold foil overlay, and mineral pigments",
    "culturalSignificance": "Living iconographic painting heritage of Tamil Nadu blending Chola bronze compositions, Maratha court ornamentation, and devotional Vaishnava imagery.",
    "englishDescription": "Originating under the Nayak and Maratha courts of Thanjavur (16th–19th centuries), Tanjore paintings are revered for richly gilded sacred icons set inside ornamental arches. Painters build raised gesso relief beads (*māvu*) with powdered limestone and gum arabic, burnish 22-karat gold leaf atop the relief, and inset shimmering glass/gem embellishments.",
    "tamilDescription": "தஞ்சாவூர் நாயக்கர் மற்றும் மராட்டிய அரசவையில் வளர்ந்த பாரம்பரிய ஓவியக் கலை. மரப்பலகையில் சுண்ணாம்புப் பசைக் கலவையால் புடைப்பு வேலைப்பாடுகள் செய்து, அதன் மீது தங்கத் தகடு ஒட்டி கிருஷ்ணர் உள்ளிட்ட தெய்வ உருவங்கள் வண்ணமிடப்படுகின்றன.",
    "interestingFacts": [
      "Jackfruit or teak wood planks seasoned to prevent warping serve as the structural support.",
      "Gold foil illumination allows sacred lamps to catch subtle warm highlights inside dim shrine interiors."
    ],
    "imagePath": "/assets/museum/national-art-gallery/traditional-painting/nag_tanjore_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/traditional-painting/nag_tanjore_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_tanjore_001_plaque.webp",
    "imageDimensions": [
      806,
      1024
    ],
    "thumbnailDimensions": [
      512,
      512
    ],
    "meshName": "Painting_Traditional_06_KolamRangoliMandala",
    "frameDimensionsMeters": [
      1.5,
      1.5
    ],
    "plaquePlacement": {
      "position": [
        -51.469,
        1.35,
        -3.85
      ],
      "rotationY": -1.5708
    },
    "source": {
      "collection": "Wikimedia Commons",
      "originalTitle": "File:Thanjavur Painting.jpg",
      "attribution": "Dr. M. Muthukrishnan, (Traditional thanjavurpainting artist)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AThanjavur_Painting.jpg",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/"
    },
    "relatedExhibits": [
      "nag_mysore_001",
      "nag_heritage_materials_001",
      "nag_sculpture_bronze_001"
    ],
    "keywords": [
      "what is tanjore painting",
      "tanjore",
      "thanjavur",
      "gold leaf",
      "tamil nadu",
      "traditional painting"
    ],
    "optimizationStats": {
      "rawBytes": 1353083,
      "rawDims": [
        1260,
        1600
      ],
      "fullBytes": 146756,
      "fullDims": [
        806,
        1024
      ],
      "thumbBytes": 41678,
      "thumbDims": [
        512,
        512
      ]
    }
  },
  {
    "exhibitId": "nag_mysore_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "traditional-painting",
    "zoneName": "Zone 1: Traditional Indian Painting",
    "title": "Mysore Traditional Painting (Palace Pavilion)",
    "tamilTitle": "மைசூர் பாரம்பரிய ஓவியம்",
    "artistOrTradition": "Mysore Classical School (Karnataka)",
    "period": "Traditional / Heritage Collection (Mysore Palace)",
    "regionOfOrigin": "Mysore, Karnataka",
    "technique": "Paper pasted on seasoned wood, fine delicate *gesso* relief work (kaolin/chalk paste), thin genuine gold leaf, and water-soluble vegetable/mineral pigments",
    "culturalSignificance": "Distinct South Indian classical guild tradition preserving Vijayanagara drawing discipline and intricate botanical borders.",
    "englishDescription": "Tracing roots to Vijayanagara murals before flourishing under Wodeyar patronage (especially Maharaja Krishnaraja Wodeyar III), Mysore painting shares Southern devotional elegance with Tanjore art but uses flatter, exceedingly delicate low-relief *gesso* filigree and restrained muted earth-and-jewel tones without glass bead insets.",
    "tamilDescription": "விஜயநகர சுவரோவிய மரபிலிருந்து தோன்றி மைசூர் உடையார் மன்னர்களின் ஆதரவில் வளர்ந்த நுணுக்கமான ஓவியப் பாணி. மெல்லிய ஜிப்சம் புடைப்புக் கோடுகளும் அடக்கமான தங்க இழை வேலைப்பாடுகளும் இதன் சிறப்பாகும்.",
    "interestingFacts": [
      "Unlike Tanjore painting's bold high-relief arches, Mysore artists sculpt razor-thin gesso halos, jewellery, and drapery folds.",
      "Burnt tamarind sticks were traditionally used to sketch charcoal underdrawings on paper."
    ],
    "imagePath": "/assets/museum/national-art-gallery/traditional-painting/nag_mysore_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/traditional-painting/nag_mysore_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_mysore_001_plaque.webp",
    "imageDimensions": [
      768,
      1024
    ],
    "thumbnailDimensions": [
      392,
      512
    ],
    "meshName": "Painting_Traditional_03_PattachitraDeity",
    "frameDimensionsMeters": [
      1.3,
      1.7
    ],
    "plaquePlacement": {
      "position": [
        -45.368,
        1.35,
        0.95
      ],
      "rotationY": -1.5708
    },
    "source": {
      "collection": "Wikimedia Commons",
      "originalTitle": "File:Religious Painting from Mysore Palace.jpg",
      "attribution": "Sanjana Krishnamoorthy",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AReligious_Painting_from_Mysore_Palace.jpg",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
    },
    "relatedExhibits": [
      "nag_tanjore_001",
      "nag_heritage_materials_001",
      "nag_kalamkari_001"
    ],
    "keywords": [
      "mysore painting",
      "traditional painting",
      "karnataka",
      "gesso",
      "wodeyar"
    ],
    "optimizationStats": {
      "rawBytes": 132307,
      "rawDims": [
        960,
        1280
      ],
      "fullBytes": 85020,
      "fullDims": [
        768,
        1024
      ],
      "thumbBytes": 25008,
      "thumbDims": [
        392,
        512
      ]
    }
  },
  {
    "exhibitId": "nag_madhubani_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "traditional-painting",
    "zoneName": "Zone 1: Traditional Indian Painting",
    "title": "Madhubani (Mithila) Painting — Ornate Elephant",
    "tamilTitle": "மதுபனி (மிதிலா) நாட்டுப்புற ஓவியம் — யானை",
    "artistOrTradition": "Mithila Folk Tradition (Bihar)",
    "period": "Contemporary Mithila Folk Work (verified CC0)",
    "regionOfOrigin": "Mithila / Madhubani region, Bihar",
    "technique": "Natural pigments and black/vermilion mineral outlines drawn with bamboo nibs and cloth twigs on handmade paper/canvas",
    "culturalSignificance": "One of India's most prominent Geographical Indication (GI)-protected community-transmitted women's folk painting traditions.",
    "englishDescription": "Historically painted by women on freshly plastered mud walls (*bhitti chitra*) and courtyards (*aripan*) for festivals and weddings across the Mithila region of Bihar, Madhubani art is celebrated for geometric horror vacui—filling every millimeter around motifs like elephants, peacocks, fish, and sacred trees with double-line borders and floral hatchings (*katchni* and *bharni*).",
    "tamilDescription": "பீகார் மாநிலத்தின் மிதிலா பகுதியில் பெண்களால் மண் சுவர்களிலும் காகிதத்திலும் வரையப்படும் பாரம்பரிய ஓவியம். இரட்டைக் கோடுகளும் இயற்கை வண்ணங்களுடன் கூடிய மலர், யானை வடிவங்களும் இதன் அடையாளம்.",
    "interestingFacts": [
      "No blank empty space is left unpainted; negative background gaps are braided with vines, petals, and cross-hatching.",
      "Artists historically prepared pigments from lamp soot, turmeric, indigo, flower extracts, and sandalwood paste."
    ],
    "imagePath": "/assets/museum/national-art-gallery/traditional-painting/nag_madhubani_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/traditional-painting/nag_madhubani_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_madhubani_001_plaque.webp",
    "imageDimensions": [
      1024,
      1024
    ],
    "thumbnailDimensions": [
      512,
      377
    ],
    "meshName": "Painting_Traditional_01_MadhubaniFish",
    "frameDimensionsMeters": [
      1.9,
      1.4
    ],
    "plaquePlacement": {
      "position": [
        -57.332,
        1.35,
        -1.45
      ],
      "rotationY": 1.5708
    },
    "source": {
      "collection": "Wikimedia Commons",
      "originalTitle": "File:Mithila-Madhubani Painting.jpg",
      "attribution": "Unknown authorUnknown author",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AMithila-Madhubani_Painting.jpg",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
    },
    "relatedExhibits": [
      "nag_pattachitra_001",
      "nag_artist_jamini_roy_001",
      "nag_kalamkari_001"
    ],
    "keywords": [
      "madhubani",
      "mithila",
      "traditional painting",
      "bihar",
      "folk art"
    ],
    "optimizationStats": {
      "rawBytes": 494548,
      "rawDims": [
        1127,
        1127
      ],
      "fullBytes": 272268,
      "fullDims": [
        1024,
        1024
      ],
      "thumbBytes": 50518,
      "thumbDims": [
        512,
        377
      ]
    }
  },
  {
    "exhibitId": "nag_pattachitra_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "traditional-painting",
    "zoneName": "Zone 1: Traditional Indian Painting",
    "title": "Odisha Pattachitra Narrative Scroll",
    "tamilTitle": "ஒடிசா பட்டசித்ரா துணிச் சுருள் ஓவியம்",
    "artistOrTradition": "Raghurajpur Chitrakar Tradition (Odisha)",
    "period": "Traditional Living Tradition",
    "regionOfOrigin": "Raghurajpur & Puri, Odisha",
    "technique": "Twin cotton cloths glued with tamarind-seed paste (*patta*), burnished with chalk powder (*khadi*), painted with conch-shell white & stone pigments",
    "culturalSignificance": "Continuous temple-linked scroll and palm-leaf (*talapatra*) visual storytelling lineage closely tied to Puri Jagannath culture.",
    "englishDescription": "*Pattachitra* literally derives from Sanskrit *patta* (cloth) and *chitra* (picture). Artisans in Raghurajpur hand-prepare multi-layered tamarind-starched cotton canvases coated with chalk plaster and polish them with pebbles before narrating Jagannath, Krishna, and Ramayana episodes inside floral borders framed in conch white, lampblack, and vermilion.",
    "tamilDescription": "சமஸ்கிருதத்தில் 'பட்டா' (துணி) மற்றும் 'சித்ரா' (ஓவியம்) என்ற பொருள் கொண்ட ஒடிசாவின் ரகுராஜ்பூர் பாரம்பரிய ஓவியக் கலை. புளியங்கொட்டைப் பசையால் பதப்படுத்தப்பட்ட துணியில் கதைக் காட்சிகள் வரையப்படுகின்றன.",
    "interestingFacts": [
      "Painters complete the outer floral frame (*dhadhi*) before painting central figures.",
      "Finished cloth paintings are glazed over gentle charcoal embers with natural wood lacquer (*jausala*) for water resistance."
    ],
    "imagePath": "/assets/museum/national-art-gallery/traditional-painting/nag_pattachitra_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/traditional-painting/nag_pattachitra_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_pattachitra_001_plaque.webp",
    "imageDimensions": [
      1024,
      610
    ],
    "thumbnailDimensions": [
      512,
      377
    ],
    "meshName": "Painting_Traditional_02_WarliHarvestDance",
    "frameDimensionsMeters": [
      1.9,
      1.4
    ],
    "plaquePlacement": {
      "position": [
        -57.332,
        1.35,
        -10.45
      ],
      "rotationY": 1.5708
    },
    "source": {
      "collection": "Wikimedia Commons",
      "originalTitle": "File:Odisha Pattachitra DSCN1052 04.jpg",
      "attribution": "Sumita Roy Dutta",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AOdisha_Pattachitra_DSCN1052_04.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
    },
    "relatedExhibits": [
      "nag_madhubani_001",
      "nag_kalamkari_001",
      "nag_heritage_materials_001"
    ],
    "keywords": [
      "pattachitra",
      "odisha",
      "traditional painting",
      "jagannath",
      "raghurajpur"
    ],
    "optimizationStats": {
      "rawBytes": 547443,
      "rawDims": [
        1280,
        763
      ],
      "fullBytes": 297202,
      "fullDims": [
        1024,
        610
      ],
      "thumbBytes": 61448,
      "thumbDims": [
        512,
        377
      ]
    }
  },
  {
    "exhibitId": "nag_kalamkari_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "traditional-painting",
    "zoneName": "Zone 1: Traditional Indian Painting",
    "title": "Kalamkari / Palampore Tree of Life Hanging",
    "tamilTitle": "கலம்காரி வாழ்வியல் மரம் துணி ஓவியம்",
    "artistOrTradition": "Coromandel / Srikalahasti–Machilipatnam Kalamkari Tradition",
    "period": "Late 18th Century (Public Domain Textile)",
    "regionOfOrigin": "Andhra Pradesh & Coastal Tamil Nadu (Coromandel Coast)",
    "technique": "Hand-spun cotton cloth treated with myrobalan tannin & buffalo milk, drawn with fermented iron jaggery via bamboo *kalam*, mordant-dyed with madder & indigo",
    "culturalSignificance": "Demonstrates extraordinary South Indian textile chemistry—uniting aluminum/iron mordant fixing, indigo vat dyeing, and botanical floral design.",
    "englishDescription": "Named from Persian *qalam* (pen) and *kari* (craft), Kalamkari transforms unbleached cotton into wash-fast polychrome textiles using up to twenty-three sequential botanical and mineral dyeing baths. The iconic Tree of Life (*vrksha*) hanging blooms from rocky mounds with birds, lotuses, and flowering branches sought globally along historic Coromandel trade routes.",
    "tamilDescription": "மூங்கில் எழுதுகோல் ('கலம்') கொண்டு பருத்தித் துணியில் இயற்கைச் சாயங்கள் மற்றும் இரும்புக் கசடு கொண்டு 23 படிநிலைகளில் வரையப்படும் தென்னிந்திய ஆடை ஓவியக் கலை.",
    "interestingFacts": [
      "Milk fat mixed with myrobalan stops black iron-jaggery ink from feathering on woven cotton threads.",
      "Tamil Nadu's Sickinaickenpet and Kalahasti both preserve freehand temple-narrative Kalamkari traditions."
    ],
    "imagePath": "/assets/museum/national-art-gallery/traditional-painting/nag_kalamkari_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/traditional-painting/nag_kalamkari_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_kalamkari_001_plaque.webp",
    "imageDimensions": [
      736,
      1024
    ],
    "thumbnailDimensions": [
      512,
      377
    ],
    "meshName": "Painting_Traditional_04_KalamkariTreeofLife",
    "frameDimensionsMeters": [
      1.9,
      1.4
    ],
    "plaquePlacement": {
      "position": [
        -45.368,
        1.35,
        -7.75
      ],
      "rotationY": -1.5708
    },
    "source": {
      "collection": "Wikimedia Commons",
      "originalTitle": "File:印度 生命之樹紋繪染掛飾.png",
      "attribution": "Unknown authorUnknown author",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3A%E5%8D%B0%E5%BA%A6_%E7%94%9F%E5%91%BD%E4%B9%8B%E6%A8%B9%E7%B4%8B%E7%B9%AA%E6%9F%93%E6%8E%9B%E9%A3%BE.png",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "relatedExhibits": [
      "nag_pattachitra_001",
      "nag_tanjore_001",
      "nag_heritage_materials_001"
    ],
    "keywords": [
      "kalamkari",
      "tree of life",
      "textile",
      "traditional painting",
      "mordant dye"
    ],
    "optimizationStats": {
      "rawBytes": 4464281,
      "rawDims": [
        1280,
        1780
      ],
      "fullBytes": 278396,
      "fullDims": [
        736,
        1024
      ],
      "thumbBytes": 24916,
      "thumbDims": [
        512,
        377
      ]
    }
  },
  {
    "exhibitId": "nag_miniature_mughal_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "miniature-painting",
    "zoneName": "Zone 2: Indian Miniature Painting",
    "title": "A Feast for Babur Hosted by Jahangir Mirza in Ghazni",
    "tamilTitle": "முகலாய நுண்ணோவியம் — கஸ்னியில் பாபருக்கு விருந்து",
    "artistOrTradition": "Basavana (Imperial Mughal Atelier, reign of Akbar)",
    "period": "c. 1589 (CMA 2013.300, CC0 Open Access)",
    "regionOfOrigin": "Imperial Mughal Court (Lahore / Agra / Fatehpur Sikri)",
    "technique": "Opaque watercolour and gold on burnished paper (*Baburnama* manuscript folio)",
    "culturalSignificance": "Landmark synthesis of Persian Timurid manuscript illustration and indigenous Indian expressive realism that transformed North Indian court painting.",
    "englishDescription": "Painted by master artist Basavana for Emperor Akbar's illustrated *Baburnama*, this Mughal miniature merges Persian architectural tiling and fine calligraphy with unprecedented Indian naturalism—three-dimensional drapery modeling, receding tiled pavilions, individualized portraits of courtiers, and lively narrative choreography.",
    "tamilDescription": "பேரரசர் அக்பரின் அரசவை ஓவியர் பசாவனா வரைந்த 'பாபர்நாமா' முகலாய நுண்ணோவியம். பாரசீக அலங்கார அமைப்பும் இந்திய இயல்புநிலை முகபாவனைகளும் தங்க வண்ணத்துடன் இணைகின்றன.",
    "interestingFacts": [
      "What makes Mughal miniature painting different? Unlike flat schematic court murals, Akbar's studio introduced European shading hints, individualized faces, atmospheric depth, and naturalistic animals.",
      "Master artists like Basavana often composed the layout while studio collaborators filled mineral pigments."
    ],
    "imagePath": "/assets/museum/national-art-gallery/miniature-painting/nag_miniature_mughal_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/miniature-painting/nag_miniature_mughal_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_miniature_mughal_001_plaque.webp",
    "imageDimensions": [
      515,
      900
    ],
    "thumbnailDimensions": [
      512,
      370
    ],
    "meshName": "Painting_Classical_01_MughalGardenPavilion",
    "frameDimensionsMeters": [
      1.8,
      1.3
    ],
    "plaquePlacement": {
      "position": [
        -57.332,
        1.35,
        12.35
      ],
      "rotationY": 1.5708
    },
    "source": {
      "collection": "CMA Open Access",
      "originalTitle": "A feast for Babur hosted by his half-brother Jahangir Mirza in Ghazni in May 1505, from a Babur-nama (Memoirs of Babur)",
      "attribution": "Basavana (Indian, active c. 1560–1600), Madhav Khurd (Indian, active late 1500s)",
      "sourceUrl": "https://clevelandart.org/art/2013.300",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    "relatedExhibits": [
      "nag_miniature_rajput_001",
      "nag_miniature_deccan_001",
      "nag_miniature_pahari_001"
    ],
    "keywords": [
      "what makes mughal miniature painting different",
      "mughal miniature",
      "baburnama",
      "basavana",
      "miniature"
    ],
    "optimizationStats": {
      "rawBytes": 233372,
      "rawDims": [
        515,
        900
      ],
      "fullBytes": 136818,
      "fullDims": [
        515,
        900
      ],
      "thumbBytes": 17608,
      "thumbDims": [
        512,
        370
      ]
    }
  },
  {
    "exhibitId": "nag_miniature_rajput_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "miniature-painting",
    "zoneName": "Zone 2: Indian Miniature Painting",
    "title": "Maharana Jagat Singh II Hunting at Nahar Magra",
    "tamilTitle": "ராஜபுத்திர நுண்ணோவியம் — மகாராணா ஜகத் சிங் வேட்டை",
    "artistOrTradition": "Jugarsi, son of Jiva (Mewar Rajput School)",
    "period": "1747 CE (CMA 1998.102, CC0 Open Access)",
    "regionOfOrigin": "Udaipur, Mewar (Rajasthan)",
    "technique": "Opaque watercolour and gold on paper with bold crimson border",
    "culturalSignificance": "Illustrates distinctive Rajput narrative space, bold expressive crimson frames, and Udaipur court chronicle portraiture.",
    "englishDescription": "Whereas imperial Mughal miniatures emphasize single-moment atmospheric realism, Rajput miniatures from Mewar employ simultaneous multi-moment storytelling inside sweeping bird's-eye landscapes framed in strong scarlet borders—tracing the ruler multiple times across green hills and royal hunting pavilions.",
    "tamilDescription": "உதய்பூர் மேவார் அரசவையில் ஓவியர் ஜுகர்சி வரைந்த ராஜபுத்திர நுண்ணோவியம். பறவைப் பார்வை நிலக்காட்சியும் செந்நிற எல்லையும் ஒரே ஓவியத்தில் தொடர் நிகழ்வுகளையும் காட்டுகின்றன.",
    "interestingFacts": [
      "A single Rajput miniature often paints the same monarch several times in one landscape to show a full afternoon's journey.",
      "Vibrant red, saffron, and leaf-green planes contrast sharply against softer Mughal grey-browns."
    ],
    "imagePath": "/assets/museum/national-art-gallery/miniature-painting/nag_miniature_rajput_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/miniature-painting/nag_miniature_rajput_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_miniature_rajput_001_plaque.webp",
    "imageDimensions": [
      900,
      807
    ],
    "thumbnailDimensions": [
      512,
      320
    ],
    "meshName": "Painting_Classical_02_RajputRoyalProcession",
    "frameDimensionsMeters": [
      2.4,
      1.5
    ],
    "plaquePlacement": {
      "position": [
        -57.332,
        1.35,
        7.65
      ],
      "rotationY": 1.5708
    },
    "source": {
      "collection": "CMA Open Access",
      "originalTitle": "Maharana Jagat Singh II Hunting",
      "attribution": "Jugarsi, son of Jiva (Indian, active mid-1700s)",
      "sourceUrl": "https://clevelandart.org/art/1998.102",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    "relatedExhibits": [
      "nag_miniature_rajasthani_001",
      "nag_miniature_mughal_001",
      "nag_miniature_pahari_001"
    ],
    "keywords": [
      "rajput miniature",
      "mewar",
      "udaipur",
      "miniature painting",
      "hunting"
    ],
    "optimizationStats": {
      "rawBytes": 282939,
      "rawDims": [
        900,
        807
      ],
      "fullBytes": 154066,
      "fullDims": [
        900,
        807
      ],
      "thumbBytes": 17530,
      "thumbDims": [
        512,
        320
      ]
    }
  },
  {
    "exhibitId": "nag_miniature_pahari_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "miniature-painting",
    "zoneName": "Zone 2: Indian Miniature Painting",
    "title": "Krishna Awaiting Radha",
    "tamilTitle": "பஹாரி நுண்ணோவியம் — ராதைக்காகக் காத்திருக்கும் கிருஷ்ணர்",
    "artistOrTradition": "Northern India, Pahari Kingdoms (Kangra / Guler style)",
    "period": "c. 1750–1760 (CMA 1936.685, CC0 Open Access)",
    "regionOfOrigin": "Himalayan Foothills (Himachal Pradesh / Punjab Hills)",
    "technique": "Opaque watercolour and gold on paper",
    "culturalSignificance": "Highlights the pinnacle of poetic lyricism and delicate natural line harmony in North Indian hill-state painting.",
    "englishDescription": "Created in the western Himalayan hill states (*Pahar*), Pahari miniatures replace stiff court formality with lyrical fluid contours, tender pastel greens and whites, blossoming forest bowers, and deeply poetic *Bhakti* depictions of Radha and Krishna.",
    "tamilDescription": "இமயமலை அடிவார பஹாரி அரசுகளில் உருவான காங்க்ரா-குலேர் நுண்ணோவியம். மென்மையான பச்சை இயற்கைச் சூழலும் ராதா-கிருஷ்ண பக்தி உணர்வும் மென் கோடுகளில் வெளிப்படுகின்றன.",
    "interestingFacts": [
      "Guler and Kangra artists often traced ancestry to Mughal-trained families (Pandit Seu, Nainsukh) migrating into the tranquil Himalayan foothills.",
      "Blossoming creepers, river meanders, and evening clouds symbolically mirror inner human emotion."
    ],
    "imagePath": "/assets/museum/national-art-gallery/miniature-painting/nag_miniature_pahari_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/miniature-painting/nag_miniature_pahari_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_miniature_pahari_001_plaque.webp",
    "imageDimensions": [
      663,
      900
    ],
    "thumbnailDimensions": [
      392,
      512
    ],
    "meshName": "Painting_Classical_03_PahariKrishnaandRadha",
    "frameDimensionsMeters": [
      1.3,
      1.7
    ],
    "plaquePlacement": {
      "position": [
        -57.332,
        1.35,
        3.8
      ],
      "rotationY": 1.5708
    },
    "source": {
      "collection": "CMA Open Access",
      "originalTitle": "Krishna Awaiting Radha",
      "attribution": "Northern India, Pahari kingdoms",
      "sourceUrl": "https://clevelandart.org/art/1936.685",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    "relatedExhibits": [
      "nag_miniature_rajasthani_001",
      "nag_miniature_rajput_001",
      "nag_artist_abanindranath_001"
    ],
    "keywords": [
      "pahari miniature",
      "kangra",
      "krishna",
      "radha",
      "miniature painting"
    ],
    "optimizationStats": {
      "rawBytes": 229906,
      "rawDims": [
        663,
        900
      ],
      "fullBytes": 120162,
      "fullDims": [
        663,
        900
      ],
      "thumbBytes": 28468,
      "thumbDims": [
        392,
        512
      ]
    }
  },
  {
    "exhibitId": "nag_miniature_deccan_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "miniature-painting",
    "zoneName": "Zone 2: Indian Miniature Painting",
    "title": "A Prince Riding a Composite Elephant",
    "tamilTitle": "தக்காண நுண்ணோவியம் — கூட்டு உருவ யானை மீது இளவரசர்",
    "artistOrTradition": "Golconda School, Deccan Sultanates",
    "period": "c. 1590 (CMA 2013.282, CC0 Open Access)",
    "regionOfOrigin": "Golconda, Deccan Plateau (Telangana / Maharashtra / Karnataka)",
    "technique": "Ink, gold, and light opaque wash on paper",
    "culturalSignificance": "Showcases the imaginative Sufi-Persian and South Indian fusion distinctive to early Deccan Sultanate ateliers.",
    "englishDescription": "Deccan miniatures from Golconda and Bijapur stand apart from northern Mughal art through fantasy, poetic geometry, and luminous mauve-and-gold palettes. Here an entire elephant is ingeniously composed of intertwined mythical beasts, deer, birds, and human acrobats carrying a princely rider.",
    "tamilDescription": "கோல்கொண்டா தக்காண அரசவையில் வரையப்பட்ட கற்பனை வளம் மிக்க நுண்ணோவியம். பல விலங்குகள், பறவைகள் மற்றும் மனித உருவங்கள் பின்னிப் பிணைந்து ஒரு யானையாக அமைக்கப்பட்டுள்ளன.",
    "interestingFacts": [
      "Deccan painting frequently blends Persian Safavid elegance, Vijayanagara textile splendor, and surreal fantasy motifs.",
      "Composite animals (*nagad* / *buraq* motifs) appear often as meditative metaphors of unity across living beings."
    ],
    "imagePath": "/assets/museum/national-art-gallery/miniature-painting/nag_miniature_deccan_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/miniature-painting/nag_miniature_deccan_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_miniature_deccan_001_plaque.webp",
    "imageDimensions": [
      502,
      900
    ],
    "thumbnailDimensions": [
      410,
      512
    ],
    "meshName": "Painting_Classical_07_RagamalaEveningGarden",
    "frameDimensionsMeters": [
      1.2,
      1.5
    ],
    "plaquePlacement": {
      "position": [
        -51.231,
        1.35,
        8.25
      ],
      "rotationY": 1.5708
    },
    "source": {
      "collection": "CMA Open Access",
      "originalTitle": "A prince riding a composite elephant",
      "attribution": "India, Golconda, Deccan, 16th century",
      "sourceUrl": "https://clevelandart.org/art/2013.282",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    "relatedExhibits": [
      "nag_miniature_mughal_001",
      "nag_miniature_rajasthani_001",
      "nag_kalamkari_001"
    ],
    "keywords": [
      "deccan miniature",
      "golconda",
      "bijapur",
      "composite elephant",
      "miniature painting"
    ],
    "optimizationStats": {
      "rawBytes": 210448,
      "rawDims": [
        502,
        900
      ],
      "fullBytes": 118276,
      "fullDims": [
        502,
        900
      ],
      "thumbBytes": 26476,
      "thumbDims": [
        410,
        512
      ]
    }
  },
  {
    "exhibitId": "nag_miniature_rajasthani_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "miniature-painting",
    "zoneName": "Zone 2: Indian Miniature Painting",
    "title": "Shri Raga, from a Ragamala (Garland of Melodies)",
    "tamilTitle": "ராஜஸ்தானி ராகமாலா நுண்ணோவியம் — ஸ்ரீ ராகம்",
    "artistOrTradition": "Rajasthani Court Atelier (Northwestern India)",
    "period": "c. 1695 (CMA 1931.451, CC0 Open Access)",
    "regionOfOrigin": "Rajasthan (Malwa / Bundi / Amber tradition)",
    "technique": "Opaque watercolour, saffron yellow margin border, and gold on paper",
    "culturalSignificance": "Unique Indian synesthetic art tradition translating acoustic melody, season (*rasa*), and poetry into luminous miniature geometry.",
    "englishDescription": "*Ragamala* ('Garland of Melodies') paintings visualize classical Hindustani musical modes (*ragas*) as royal garden scenes with musicians, architecture, season, and time of day. Bright lapis blues, saffron yellow frames, and crisp geometric pavilions exemplify classic Rajasthani colour intensity.",
    "tamilDescription": "இந்துஸ்தானி இசை ராகங்களை காட்சி ஓவியமாகப் படைக்கும் 'ராகமாலா' மரபின் ராஜஸ்தானி நுண்ணோவியம். ஆழ்ந்த நீலம் மற்றும் மஞ்சள் வண்ணங்களுடன் இசைக்கலைஞர்கள் சித்தரிக்கப்பட்டுள்ளனர்.",
    "interestingFacts": [
      "Inscribed Sanskrit or Braj Bhasha verse at the top links the painting directly to the evening winter *Shri Raga* melody.",
      "Vivid yellow frames were traditionally dyed with turmeric or mineral orpiment (*hartal*)."
    ],
    "imagePath": "/assets/museum/national-art-gallery/miniature-painting/nag_miniature_rajasthani_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/miniature-painting/nag_miniature_rajasthani_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_miniature_rajasthani_001_plaque.webp",
    "imageDimensions": [
      593,
      900
    ],
    "thumbnailDimensions": [
      512,
      410
    ],
    "meshName": "Painting_Classical_08_RajputPalaceatDusk",
    "frameDimensionsMeters": [
      1.5,
      1.2
    ],
    "plaquePlacement": {
      "position": [
        -51.469,
        1.35,
        10.5
      ],
      "rotationY": -1.5708
    },
    "source": {
      "collection": "CMA Open Access",
      "originalTitle": "Shri Raga, from a Ragamala",
      "attribution": "Northwestern India, Rajasthan, Rajput Kingdom of Mewar",
      "sourceUrl": "https://clevelandart.org/art/1931.451",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    "relatedExhibits": [
      "nag_miniature_rajput_001",
      "nag_miniature_pahari_001",
      "nag_heritage_materials_001"
    ],
    "keywords": [
      "rajasthani miniature",
      "ragamala",
      "shri raga",
      "rajasthan",
      "miniature painting"
    ],
    "optimizationStats": {
      "rawBytes": 354694,
      "rawDims": [
        593,
        900
      ],
      "fullBytes": 127098,
      "fullDims": [
        593,
        900
      ],
      "thumbBytes": 19310,
      "thumbDims": [
        512,
        410
      ]
    }
  },
  {
    "exhibitId": "nag_artist_ravi_varma_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "indian-artists",
    "zoneName": "Zone 3: Famous Indian Artists",
    "title": "Damayanti Vanavasa (Damayanti in Exile)",
    "tamilTitle": "ராஜா ரவி வர்மா — தமயந்தி வனவாசம் (1894)",
    "artistOrTradition": "Raja Ravi Varma (1848–1906)",
    "period": "1894 (Public Domain Oil Painting)",
    "regionOfOrigin": "Kilimanoor, Travancore (Kerala)",
    "technique": "Oil on canvas combining European academic chiaroscuro & perspective with Indian literary epics",
    "culturalSignificance": "Bridged classical Sanskrit epic narrative with academic oil technique and democratized visual art through popular color oleographs.",
    "englishDescription": "Pioneer of modern Indian figurative art, Raja Ravi Varma mastered European academic oil painting and adapted it to Indian epics, literature, and regional attire. *Damayanti Vanavasa* (1894) portrays the Mahabharata heroine in luminous woodland light; through his Bombay lithographic press (founded 1894), Ravi Varma brought Indian fine art prints into everyday homes nationwide.",
    "tamilDescription": "நவீன இந்திய ஓவியத்தின் முன்னோடியான ராஜா ரவி வர்மா (1848–1906) ஐரோப்பிய எண்ணெய் வண்ண நுட்பத்தில் இந்திய இதிகாசங்களையும் பாரம்பரிய உடைகளையும் உயிரோட்டமாக வடித்தார்.",
    "interestingFacts": [
      "Who was Raja Ravi Varma? Born into the Travancore royal family of Kilimanoor, he taught himself oil techniques alongside court and European painters, winning awards in Vienna (1873) and Chicago (1893).",
      "Several original Raja Ravi Varma canvases are prized holdings of South Indian state museums, including Thiruvananthapuram and Chennai."
    ],
    "imagePath": "/assets/museum/national-art-gallery/indian-artists/nag_artist_ravi_varma_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/indian-artists/nag_artist_ravi_varma_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_artist_ravi_varma_001_plaque.webp",
    "imageDimensions": [
      710,
      1024
    ],
    "thumbnailDimensions": [
      512,
      512
    ],
    "meshName": "Painting_Contemporary_01_BinduinRed",
    "frameDimensionsMeters": [
      1.6,
      1.6
    ],
    "plaquePlacement": {
      "position": [
        -57.332,
        1.35,
        -16.01
      ],
      "rotationY": 1.5708
    },
    "source": {
      "collection": "Wikimedia Commons",
      "originalTitle": "File:Raja Ravi Varma, Damayanti Vanavasa.jpg",
      "attribution": "Raja Ravi Varma",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ARaja_Ravi_Varma%2C_Damayanti_Vanavasa.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "relatedExhibits": [
      "nag_artist_amrita_shergil_001",
      "nag_artist_abanindranath_001",
      "nag_modern_pag_001"
    ],
    "keywords": [
      "who was raja ravi varma",
      "raja ravi varma",
      "damayanti",
      "famous indian artists",
      "oil painting"
    ],
    "optimizationStats": {
      "rawBytes": 621270,
      "rawDims": [
        1280,
        1845
      ],
      "fullBytes": 137604,
      "fullDims": [
        710,
        1024
      ],
      "thumbBytes": 21002,
      "thumbDims": [
        512,
        512
      ]
    }
  },
  {
    "exhibitId": "nag_artist_amrita_shergil_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "indian-artists",
    "zoneName": "Zone 3: Famous Indian Artists",
    "title": "Amrita Sher-Gil with 'South Indian Villagers Going to Market' (1937)",
    "tamilTitle": "அம்ரிதா ஷெர்-கில் — தென்னிந்திய கிராம மக்கள் (1937 ஆவணப் படம்)",
    "artistOrTradition": "Amrita Sher-Gil (1913–1941)",
    "period": "1937 Archival Studio Photograph (Public Domain)",
    "regionOfOrigin": "Budapest / Shimla / Lahore & South India travels",
    "technique": "Archival studio documentation showing Sher-Gil before her bold Post-Impressionist / Ajanta-inspired oil canvas",
    "culturalSignificance": "Heralded by modern Indian art historians as the pivotal bridge between European Post-Impressionism, Ajanta monumentality, and Indian modernism.",
    "englishDescription": "Trained at the École des Beaux-Arts in Paris before traveling across South India (including Cochin, Cape Comorin, and Madurai) in 1936–37, Amrita Sher-Gil forged an austere, deeply empathetic modernist visual language—fusing Gauguin-esque color planes and Cezannesque form with Ajanta stillness and everyday rural Indian dignity.",
    "tamilDescription": "பாரிஸில் கலை பயின்று 1936–37-இல் தென்னிந்தியா முழுவதும் பயணம் செய்த அம்ரிதா ஷெர்-கில் (1913–1941), இந்தியக் கிராம மக்களின் வாழ்வியலை நவீன எண்ணெய் ஓவியங்களில் அழுத்தமாகப் பதிவு செய்தார்.",
    "interestingFacts": [
      "Amrita Sher-Gil completed major works before her untimely death at age 28 in Lahore (1941).",
      "The Government of India declared her original paintings National Art Treasures."
    ],
    "imagePath": "/assets/museum/national-art-gallery/indian-artists/nag_artist_amrita_shergil_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/indian-artists/nag_artist_amrita_shergil_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_artist_amrita_shergil_001_plaque.webp",
    "imageDimensions": [
      1024,
      886
    ],
    "thumbnailDimensions": [
      512,
      320
    ],
    "meshName": "Painting_Contemporary_02_FacetedPortrait",
    "frameDimensionsMeters": [
      2.4,
      1.5
    ],
    "plaquePlacement": {
      "position": [
        -57.332,
        1.35,
        -20.81
      ],
      "rotationY": 1.5708
    },
    "source": {
      "collection": "Wikimedia Commons",
      "originalTitle": "File:Amrita Sher-Gil painting South Indian Villagers Going to Market 1937 Simla.jpg",
      "attribution": "Unknown authorUnknown author",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AAmrita_Sher-Gil_painting_South_Indian_Villagers_Going_to_Market_1937_Simla.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "relatedExhibits": [
      "nag_artist_ravi_varma_001",
      "nag_heritage_ajanta_001",
      "nag_modern_pag_001"
    ],
    "keywords": [
      "amrita shergil",
      "famous indian artists",
      "south indian villagers",
      "modern indian painting"
    ],
    "optimizationStats": {
      "rawBytes": 400420,
      "rawDims": [
        1280,
        1108
      ],
      "fullBytes": 212980,
      "fullDims": [
        1024,
        886
      ],
      "thumbBytes": 13614,
      "thumbDims": [
        512,
        320
      ]
    }
  },
  {
    "exhibitId": "nag_artist_abanindranath_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "indian-artists",
    "zoneName": "Zone 3: Famous Indian Artists",
    "title": "The Victory of Buddha (1914)",
    "tamilTitle": "அபநீந்திரநாத் தாகூர் — புத்தரின் வெற்றி (1914)",
    "artistOrTradition": "Abanindranath Tagore (1871–1951)",
    "period": "1914 (Public Domain Wash Watercolour)",
    "regionOfOrigin": "Jorasanko, Kolkata (Bengal School Founder)",
    "technique": "Japanese *morotai* / Bengal wash watercolour and tempera on paper",
    "culturalSignificance": "Catalyzed the Bengal School revival across Santiniketan, Madras, Lucknow, and Lahore art institutions.",
    "englishDescription": "Principal founder of the Bengal School of Art and visionary of India's cultural renaissance (*Swadeshi* art movement), Abanindranath Tagore rejected heavy academic Victorian oil modelling. Combining Mughal/Pahari delicacy with luminous wet-wash layers learned partly from Japanese artist Yokoyama Taikan, he created contemplative silhouettes bathed in poetic twilight.",
    "tamilDescription": "வங்காளக் கலைப்பள்ளியின் (Bengal School) நிறுவனரான அபநீந்திரநாத் தாகூர் (1871–1951), ஜப்பானிய நீர்வண்ணக் கழுவல் நுட்பத்தையும் இந்திய மரபுக் கோடுகளையும் இணைத்து புதிய தேசிய ஓவியப் பாணியை உருவாக்கினார்.",
    "interestingFacts": [
      "In wash technique, artists repeatedly dip the painted paper gently in water and reapply delicate glazes to soften harsh outlines.",
      "He mentored a generation of pioneers including Nandalal Bose, K. Venkatappa, and Asit Kumar Haldar."
    ],
    "imagePath": "/assets/museum/national-art-gallery/indian-artists/nag_artist_abanindranath_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/indian-artists/nag_artist_abanindranath_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_artist_abanindranath_001_plaque.webp",
    "imageDimensions": [
      703,
      1024
    ],
    "thumbnailDimensions": [
      392,
      512
    ],
    "meshName": "Painting_Contemporary_03_RiverMist",
    "frameDimensionsMeters": [
      1.3,
      1.7
    ],
    "plaquePlacement": {
      "position": [
        -57.332,
        1.35,
        -24.66
      ],
      "rotationY": 1.5708
    },
    "source": {
      "collection": "Wikimedia Commons",
      "originalTitle": "File:Abanindranath Tagore - The Victory of Buddha, 1914.jpg",
      "attribution": "Abanindranath Tagore",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AAbanindranath_Tagore_-_The_Victory_of_Buddha%2C_1914.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "relatedExhibits": [
      "nag_artist_nandalal_bose_001",
      "nag_modern_bengal_001",
      "nag_modern_venkatappa_001"
    ],
    "keywords": [
      "abanindranath tagore",
      "bengal school",
      "wash technique",
      "famous indian artists",
      "buddha"
    ],
    "optimizationStats": {
      "rawBytes": 1197206,
      "rawDims": [
        1280,
        1864
      ],
      "fullBytes": 267814,
      "fullDims": [
        703,
        1024
      ],
      "thumbBytes": 32170,
      "thumbDims": [
        392,
        512
      ]
    }
  },
  {
    "exhibitId": "nag_artist_jamini_roy_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "indian-artists",
    "zoneName": "Zone 3: Famous Indian Artists",
    "title": "Untitled (Seated Cat)",
    "tamilTitle": "ஜாமினி ராய் — பூனை (காளிகட் நாட்டுப்புற நவீனத்துவம்)",
    "artistOrTradition": "Jamini Roy (1887–1972)",
    "period": "Mid-20th Century Work (Wikimedia CC BY-SA 2.0)",
    "regionOfOrigin": "Beliatore & Kolkata, West Bengal",
    "technique": "Tempera with handmade mineral/earth pigments, bold continuous black contours, flat decorative fills",
    "culturalSignificance": "Transformed regional Bengali folk idioms into bold geometric modernism; honored with the Padma Bhushan (1954).",
    "englishDescription": "Although trained in Western academic portraiture, Jamini Roy turned away from oil paints around 1925 to study Kalighat *pat* scroll painters and Bankura folk terracotta. Using sweeping calligraphic black brush outlines, simplified almond eyes, and earthy local pigments bound with tamarind glue, he invented an immediately recognizable modern Indian vernacular.",
    "tamilDescription": "காளிகட் பட ஓவியங்கள் மற்றும் வங்காள நாட்டுப்புறச் சிற்பங்களால் ஈர்க்கப்பட்ட ஜாமினி ராய் (1887–1972), தடித்த கருப்புக் கோடுகளும் இயற்கை மண் வண்ணங்களும் கொண்ட தனித்துவ நவீன ஓவியப் பாணியை உருவாக்கினார்.",
    "interestingFacts": [
      "Jamini Roy often used crushed rock dust, lampblack, vermilion, and chalk mixed with gum or egg white on woven mats and cardboard.",
      "His simplified bold lines bear visual affinity to European modernism while staying rooted in rural *patua* craft."
    ],
    "imagePath": "/assets/museum/national-art-gallery/indian-artists/nag_artist_jamini_roy_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/indian-artists/nag_artist_jamini_roy_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_artist_jamini_roy_001_plaque.webp",
    "imageDimensions": [
      1024,
      730
    ],
    "thumbnailDimensions": [
      512,
      512
    ],
    "meshName": "Painting_Contemporary_04_MarigoldGrid",
    "frameDimensionsMeters": [
      1.6,
      1.6
    ],
    "plaquePlacement": {
      "position": [
        -45.368,
        1.35,
        -13.79
      ],
      "rotationY": -1.5708
    },
    "source": {
      "collection": "Wikimedia Commons",
      "originalTitle": "File:Untitled (Cat) by Jamini Roy.jpg",
      "attribution": "THL India",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AUntitled_%28Cat%29_by_Jamini_Roy.jpg",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
    },
    "relatedExhibits": [
      "nag_madhubani_001",
      "nag_pattachitra_001",
      "nag_artist_nandalal_bose_001"
    ],
    "keywords": [
      "jamini roy",
      "famous indian artists",
      "kalighat",
      "folk modernism",
      "tempera"
    ],
    "optimizationStats": {
      "rawBytes": 385315,
      "rawDims": [
        1280,
        913
      ],
      "fullBytes": 205780,
      "fullDims": [
        1024,
        730
      ],
      "thumbBytes": 24118,
      "thumbDims": [
        512,
        512
      ]
    }
  },
  {
    "exhibitId": "nag_artist_nandalal_bose_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "indian-artists",
    "zoneName": "Zone 3: Famous Indian Artists",
    "title": "Untitled Brush Study ('To M. Patel')",
    "tamilTitle": "நந்தலால் போஸ் — மை மற்றும் வண்ணக் கோட்டு ஓவியம்",
    "artistOrTradition": "Nandalal Bose (1882–1966)",
    "period": "20th Century Work (Wikimedia CC BY-SA 2.0)",
    "regionOfOrigin": "Santiniketan (Kala Bhavana), West Bengal",
    "technique": "Sumi ink & gouache calligraphic brush study on tinted paper",
    "culturalSignificance": "Architect of Indian modern art education at Santiniketan and chief illustrator of the original calligraphic Constitution of India.",
    "englishDescription": "Principal of Kala Bhavana at Rabindranath Tagore's Visva-Bharati (Santiniketan), Nandalal Bose was Abanindranath Tagore's foremost disciple. Bridging Ajanta linework, Japanese *sumi* brushwork, and rural Indian life—such as his celebrated Haripura Congress posters (1937–38) and original illuminated artwork for the Constitution of India (1950)—Bose shaped modern Indian art pedagogy.",
    "tamilDescription": "சாந்திநிகேதன் கலாபவனின் முதல்வராகப் பணியாற்றிய நந்தலால் போஸ் (1882–1966), அஜந்தா கோட்டோவிய மரபையும் எளிமையான கிராமியத் தூரிகை ஓவியத்தையும் வளர்த்தெடுத்தார்; இந்திய அரசியலமைப்பு நூலின் ஓவியங்களை வடிவமைத்தார்.",
    "interestingFacts": [
      "Bose walked through villages with tiny handmade postcard-sized paper cards, capturing birds, clouds, peasants, and daily tools in seconds of effortless brushwork.",
      "This study exemplifies his intimate small-card calligraphic exchanges with colleagues and friends."
    ],
    "imagePath": "/assets/museum/national-art-gallery/indian-artists/nag_artist_nandalal_bose_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/indian-artists/nag_artist_nandalal_bose_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_artist_nandalal_bose_001_plaque.webp",
    "imageDimensions": [
      1024,
      809
    ],
    "thumbnailDimensions": [
      512,
      299
    ],
    "meshName": "Painting_Contemporary_05_GestureStudy",
    "frameDimensionsMeters": [
      2.4,
      1.4
    ],
    "plaquePlacement": {
      "position": [
        -45.368,
        1.35,
        -17.79
      ],
      "rotationY": -1.5708
    },
    "source": {
      "collection": "Wikimedia Commons",
      "originalTitle": "File:Untitled by Nandalal Bose.jpg",
      "attribution": "THL India",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AUntitled_by_Nandalal_Bose.jpg",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
    },
    "relatedExhibits": [
      "nag_artist_abanindranath_001",
      "nag_modern_rabindranath_001",
      "nag_heritage_ajanta_001"
    ],
    "keywords": [
      "nandalal bose",
      "santiniketan",
      "famous indian artists",
      "bengal school",
      "constitution"
    ],
    "optimizationStats": {
      "rawBytes": 412647,
      "rawDims": [
        1280,
        1011
      ],
      "fullBytes": 214426,
      "fullDims": [
        1024,
        809
      ],
      "thumbBytes": 5606,
      "thumbDims": [
        512,
        299
      ]
    }
  },
  {
    "exhibitId": "nag_modern_bengal_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "modern-contemporary",
    "zoneName": "Zone 4: Modern & Contemporary Indian Art",
    "title": "Meeting at the Staircase (Bengal School Modernism)",
    "tamilTitle": "ககனேந்திரநாத் தாகூர் — படிக்கட்டில் சந்திப்பு (1920–25)",
    "artistOrTradition": "Gaganendranath Tagore (1867–1938) — Bengal School Pioneer",
    "period": "c. 1920–1925 (Public Domain, Victoria Memorial Hall)",
    "regionOfOrigin": "Kolkata, West Bengal (co-founder, Indian Society of Oriental Art)",
    "technique": "Watercolour & ink on paper exploring geometric Cubist light refraction",
    "culturalSignificance": "Marks the pivotal moment in early 20th-century Calcutta when Bengal School aestheticism opened toward international avant-garde abstraction.",
    "englishDescription": "Elder brother of Abanindranath Tagore and co-founder of the Indian Society of Oriental Art (1907), Gaganendranath Tagore moved beyond nostalgic wash revivalism in the 1920s to invent India's earliest Cubist-inspired spatial abstractions—fracturing staircases, shadows, and nocturnal interiors with poetic chiaroscuro.",
    "tamilDescription": "அபநீந்திரநாத் தாகூரின் மூத்த சகோதரரான ககனேந்திரநாத் தாகூர் (1867–1938), வங்காளக் கலைப்பள்ளியின் எல்லைகளை விரிவுபடுத்தி இந்தியாவின் தொடக்ககால கியூபிச (Cubist) ஒளி-நிழல் வடிவியல் ஓவியங்களைப் படைத்தார்.",
    "interestingFacts": [
      "What are the characteristics of the Bengal School? Wash watercolour glazes, delicate calligraphic outlines derived from Ajanta/Mughal traditions, rejection of harsh oil realism, and—in later experimental masters like Gaganendranath—Cubist spatial mystery.",
      "Art critic Stella Kramrisch praised Gaganendranath's fractured light as deeply philosophical rather than purely geometric."
    ],
    "imagePath": "/assets/museum/national-art-gallery/modern-contemporary/nag_modern_bengal_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/modern-contemporary/nag_modern_bengal_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_modern_bengal_001_plaque.webp",
    "imageDimensions": [
      758,
      1024
    ],
    "thumbnailDimensions": [
      392,
      512
    ],
    "meshName": "Painting_Contemporary_06_MonsoonHillsatDusk",
    "frameDimensionsMeters": [
      1.3,
      1.7
    ],
    "plaquePlacement": {
      "position": [
        -45.368,
        1.35,
        -22.74
      ],
      "rotationY": -1.5708
    },
    "source": {
      "collection": "Wikimedia Commons",
      "originalTitle": "File:Gaganendranath Tagore - Meeting at the Staircase - Google Art Project.jpg",
      "attribution": "Gaganendranath Tagore (1867 - 1938)  (Indian) Details on Google Art Project",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AGaganendranath_Tagore_-_Meeting_at_the_Staircase_-_Google_Art_Project.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "relatedExhibits": [
      "nag_artist_abanindranath_001",
      "nag_modern_rabindranath_001",
      "nag_modern_pag_001"
    ],
    "keywords": [
      "what are the characteristics of the bengal school",
      "bengal school",
      "gaganendranath tagore",
      "cubism",
      "modern indian art"
    ],
    "optimizationStats": {
      "rawBytes": 762583,
      "rawDims": [
        1280,
        1729
      ],
      "fullBytes": 222872,
      "fullDims": [
        758,
        1024
      ],
      "thumbBytes": 20788,
      "thumbDims": [
        392,
        512
      ]
    }
  },
  {
    "exhibitId": "nag_modern_rabindranath_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "modern-contemporary",
    "zoneName": "Zone 4: Modern & Contemporary Indian Art",
    "title": "A Human Face (Modern Indian Expressionism)",
    "tamilTitle": "ரவீந்திரநாத் தாகூர் — மனித முகம் (நவீன வெளிப்பாட்டு ஓவியம்)",
    "artistOrTradition": "Rabindranath Tagore (1861–1941)",
    "period": "c. 1930s (Public Domain, Indian Museum Kolkata)",
    "regionOfOrigin": "Santiniketan & Kolkata, West Bengal",
    "technique": "Coloured inks, crayon/pastel & uninhibited calligraphic linework on paper",
    "culturalSignificance": "Credited by Indian art historians as the true liberation of personal expressionist modernism in India.",
    "englishDescription": "Taking up visual art systematically in his late sixties after crossing out Bengali poetry lines into rhythmic creatures, Nobel laureate Rabindranath Tagore created over 2,000 raw, unacademic modernist paintings. Exhibited in Paris, Berlin, London, and Moscow (1930), his brooding faces broke entirely from conventional mythological illustration.",
    "tamilDescription": "நோபல் பரிசு பெற்ற கவிஞர் ரவீந்திரநாத் தாகூர் (1861–1941) தமது அறுபதுகளில் வரையத் தொடங்கிய வெளிப்பாட்டு நவீன ஓவியம். மரபான விதிகளை உடைத்த நேரடி உணர்ச்சி முகபாவனைகள் இதன் சிறப்பு.",
    "interestingFacts": [
      "Nine Tagore works and his Santiniketan circle laid the institutional foundations for experimental Modern Indian Art.",
      "Tagore used fountain pen nibs, fingertips, and rags dipped in colored German Pelican inks."
    ],
    "imagePath": "/assets/museum/national-art-gallery/modern-contemporary/nag_modern_rabindranath_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/modern-contemporary/nag_modern_rabindranath_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_modern_rabindranath_001_plaque.webp",
    "imageDimensions": [
      683,
      1024
    ],
    "thumbnailDimensions": [
      512,
      512
    ],
    "meshName": "Painting_Contemporary_07_PopGeometryII",
    "frameDimensionsMeters": [
      1.5,
      1.5
    ],
    "plaquePlacement": {
      "position": [
        -51.231,
        1.35,
        -20.36
      ],
      "rotationY": 1.5708
    },
    "source": {
      "collection": "Wikimedia Commons",
      "originalTitle": "File:A human face, painting by Rabindranath Tagore, Indian Museum, Kolkata.jpg",
      "attribution": "Rabindranath Tagore",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AA_human_face%2C_painting_by_Rabindranath_Tagore%2C_Indian_Museum%2C_Kolkata.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "relatedExhibits": [
      "nag_modern_bengal_001",
      "nag_artist_nandalal_bose_001",
      "nag_modern_pag_001"
    ],
    "keywords": [
      "rabindranath tagore",
      "modern indian painting",
      "expressionism",
      "santiniketan"
    ],
    "optimizationStats": {
      "rawBytes": 407519,
      "rawDims": [
        1280,
        1920
      ],
      "fullBytes": 72502,
      "fullDims": [
        683,
        1024
      ],
      "thumbBytes": 12700,
      "thumbDims": [
        512,
        512
      ]
    }
  },
  {
    "exhibitId": "nag_modern_venkatappa_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "modern-contemporary",
    "zoneName": "Zone 4: Modern & Contemporary Indian Art",
    "title": "Burning of Lanka (South Indian–Bengal School Synthesis)",
    "tamilTitle": "கே. வெங்கடப்பா — இலங்கா தகனம் (1914)",
    "artistOrTradition": "K. Venkatappa (1886–1965) — Madras–Mysore–Bengal School",
    "period": "1914 (Public Domain, Mysore/Bengal Movement)",
    "regionOfOrigin": "Mysore (Karnataka) & Kolkata (Shantiniketan/Calcutta)",
    "technique": "Watercolour and gold-accented fine miniature brushwork on paper",
    "culturalSignificance": "Connects South Indian Mysore miniature discipline directly to early 20th-century Pan-Indian modernism.",
    "englishDescription": "Descended from a hereditary family of Mysore court painters and sent to study under Abanindranath Tagore in Calcutta, K. Venkatappa fused hereditary South Indian jewel-like miniature precision with Bengal School dramatic atmosphere—seen vividly as Hanuman leaps above blazing golden battlements in *Burning of Lanka* (1914).",
    "tamilDescription": "மைசூர் அரசவை ஓவியக் குடும்பத்தைச் சேர்ந்த கே. வெங்கடப்பா (1886–1965), அபநீந்திரநாத் தாகூரிடம் பயின்று தென்னிந்திய நுண்ணோவியத் துல்லியத்தையும் வங்காளப் பாணி ஒளி உணர்வையும் இணைத்தார்.",
    "interestingFacts": [
      "Bengaluru's Government Art Museum is named the Venkatappa Art Gallery in his honor.",
      "He accompanied Nandalal Bose in early 1909–11 expeditions copying historic Ajanta Cave murals for preservation."
    ],
    "imagePath": "/assets/museum/national-art-gallery/modern-contemporary/nag_modern_venkatappa_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/modern-contemporary/nag_modern_venkatappa_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_modern_venkatappa_001_plaque.webp",
    "imageDimensions": [
      701,
      1024
    ],
    "thumbnailDimensions": [
      392,
      512
    ],
    "meshName": "Painting_Classical_06_TanjoreCourtDeity",
    "frameDimensionsMeters": [
      1.3,
      1.7
    ],
    "plaquePlacement": {
      "position": [
        -45.368,
        1.35,
        6
      ],
      "rotationY": -1.5708
    },
    "source": {
      "collection": "Wikimedia Commons",
      "originalTitle": "File:Burning of Lanka.jpg",
      "attribution": "K. Venkatappa",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ABurning_of_Lanka.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "relatedExhibits": [
      "nag_mysore_001",
      "nag_artist_abanindranath_001",
      "nag_heritage_ajanta_001"
    ],
    "keywords": [
      "venkatappa",
      "bengal school",
      "mysore",
      "modern indian painting",
      "ramayana"
    ],
    "optimizationStats": {
      "rawBytes": 593115,
      "rawDims": [
        1280,
        1870
      ],
      "fullBytes": 165452,
      "fullDims": [
        701,
        1024
      ],
      "thumbBytes": 28954,
      "thumbDims": [
        392,
        512
      ]
    }
  },
  {
    "exhibitId": "nag_modern_pag_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "modern-contemporary",
    "zoneName": "Zone 4: Modern & Contemporary Indian Art",
    "title": "Progressive Artists' Group & Contemporary Indian Visual Art",
    "tamilTitle": "முற்போக்குக் கலைஞர்கள் குழு மற்றும் சமகால இந்தியக் கலை",
    "artistOrTradition": "Indian Modern & Contemporary Historiography (1947–Present)",
    "period": "1947–Present (Curatorial Synthesis Panel)",
    "regionOfOrigin": "Bombay (PAG 1947), Baroda & Chennai (Cholamandal 1966)",
    "technique": "Curatorial comparative historiography panel (Oil abstraction, mixed-media, indigenous calligraphy & installation)",
    "culturalSignificance": "Documents how Indian visual art evolved across colonial academicism, Bengal nationalism, post-Independence Progressive Modernism, and Chennai's Cholamandal movement.",
    "englishDescription": "Founded in Bombay in 1947 just after Independence by F. N. Souza, S. H. Raza, M. F. Husain, K. H. Ara, H. A. Gade, and S. K. Bakre, the Progressive Artists' Group rejected revivalist nostalgia to fuse international post-war modernism with Indian colour, *bindu* geometry, and social realism. From 1966 onward, K. C. S. Paniker and Chennai's Cholamandal Artists' Village pioneered southern abstract calligraphy, sculptural metal relief, and global contemporary art.",
    "tamilDescription": "1947-இல் மும்பையில் உருவான முற்போக்குக் கலைஞர்கள் குழுவும் (PAG), 1966-இல் சென்னையில் கே.சி.எஸ். பணிக்கர் தொடங்கிய சோழமண்டலம் கலைஞர்கள் கிராமமும் நவீன மற்றும் சமகால இந்திய ஓவிய-சிற்பப் போக்குகளுக்கு அடித்தளமிட்டன.",
    "interestingFacts": [
      "Cholamandal Artists' Village (founded 1966 on Chennai's East Coast Road) remains India's largest self-supporting artists' commune.",
      "Modern post-1947 works still under artist-estate copyright are curated here via an archival historiography panel rather than unauthorized reproductions."
    ],
    "imagePath": "/assets/museum/national-art-gallery/modern-contemporary/nag_modern_pag_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/modern-contemporary/nag_modern_pag_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_modern_pag_001_plaque.webp",
    "imageDimensions": [
      1024,
      820
    ],
    "thumbnailDimensions": [
      512,
      410
    ],
    "meshName": "Painting_Contemporary_08_FacetedPortraitII",
    "frameDimensionsMeters": [
      1.5,
      1.2
    ],
    "plaquePlacement": {
      "position": [
        -51.469,
        1.35,
        -18.24
      ],
      "rotationY": -1.5708
    },
    "source": {
      "collection": "Virtual Museum Curatorial Chart",
      "originalTitle": "Progressive Artists' Group & Contemporary Indian Art (1947–Present)",
      "attribution": "Virtual Museum Curatorial Team",
      "sourceUrl": "https://govtmuseumchennai.org",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
    },
    "relatedExhibits": [
      "nag_modern_bengal_001",
      "nag_modern_rabindranath_001",
      "nag_artist_amrita_shergil_001"
    ],
    "keywords": [
      "progressive artists group",
      "modern indian art",
      "contemporary indian art",
      "cholamandal",
      "bengal school",
      "pag"
    ],
    "optimizationStats": {
      "rawBytes": 180244,
      "rawDims": [
        1024,
        820
      ],
      "fullBytes": 83910,
      "fullDims": [
        1024,
        820
      ],
      "thumbBytes": 21052,
      "thumbDims": [
        512,
        410
      ]
    }
  },
  {
    "exhibitId": "nag_sculpture_bronze_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "sculpture-heritage",
    "zoneName": "Zone 5: Indian Sculpture & Artistic Heritage",
    "title": "Chola Bronze Tradition: Shiva and Parvati",
    "tamilTitle": "சோழர் கால வெண்கலச் சிற்பம் — சிவன் மற்றும் பார்வதி",
    "artistOrTradition": "South India, Tamil Nadu, Chola Period Bronze Guild",
    "period": "c. 1020–1040 CE (CMA 1961.94, CC0 Open Access)",
    "regionOfOrigin": "Viracholan / Thanjavur region, Tamil Nadu",
    "technique": "Solid lost-wax casting (*madhuchishtha vidhana* / *cire-perdue*) in sacred five-metal bronze (*panchaloha* / copper alloy)",
    "culturalSignificance": "Demonstrates why South Indian Chola bronzes represent a pinnacle of world metallurgy and sacred processional sculpture.",
    "englishDescription": "Complementing the 3D Nataraja and Somaskanda exhibits inside the Main and Archaeology galleries, this 11th-century Chola bronze pair illustrates the masterworks of Tamil Nadu's temple processional bronzes (*utsava murtis*). Sculpted first in beeswax, encased in Kaveri river clay, and cast in molten bronze, figures balance weightless grace, braided crownwork (*jatamakuta*), and quiet spiritual intimacy.",
    "tamilDescription": "கி.பி. 1020–1040 காலப்பகுதியைச் சேர்ந்த தமிழ்நாடு சோழர் கால 'மதுச்சிஷ்ட விதானம்' (மெழுகு இழப்பு முறை) வெண்கலச் சிற்பம். சிவனும் பார்வதியும் அழகிய அணிகலன்களுடனும் சமநிலைப் பொலிவுடனும் வடிக்கப்பட்டுள்ளனர்.",
    "interestingFacts": [
      "What is the historical importance of Indian bronze sculpture? Chola lost-wax bronzes are unique solid-cast one-of-a-kind works—the clay mold is broken after pouring, making every icon unrepeatable.",
      "Base pedestal rings (*prabhavali* sockets) allowed devotees to carry bronzes on wooden poles during temple festivals."
    ],
    "imagePath": "/assets/museum/national-art-gallery/sculpture-heritage/nag_sculpture_bronze_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/sculpture-heritage/nag_sculpture_bronze_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_sculpture_bronze_001_plaque.webp",
    "imageDimensions": [
      809,
      893
    ],
    "thumbnailDimensions": [
      512,
      402
    ],
    "meshName": "Painting_Traditional_07_MadhubaniFishII",
    "frameDimensionsMeters": [
      1.4,
      1.1
    ],
    "plaquePlacement": {
      "position": [
        -55.95,
        1.35,
        1.982
      ],
      "rotationY": 3.1416
    },
    "source": {
      "collection": "CMA Open Access",
      "originalTitle": "Shiva and Parvati",
      "attribution": "South India, Tamil Nadu, Viracholapuram",
      "sourceUrl": "https://clevelandart.org/art/1961.94",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    "relatedExhibits": [
      "nag_heritage_temple_001",
      "nag_sculpture_stone_001",
      "nag_tanjore_001"
    ],
    "keywords": [
      "historical importance of indian bronze sculpture",
      "chola bronze",
      "bronze sculpture",
      "panchaloha",
      "lost wax"
    ],
    "optimizationStats": {
      "rawBytes": 344920,
      "rawDims": [
        809,
        893
      ],
      "fullBytes": 43574,
      "fullDims": [
        809,
        893
      ],
      "thumbBytes": 9520,
      "thumbDims": [
        512,
        402
      ]
    }
  },
  {
    "exhibitId": "nag_sculpture_stone_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "sculpture-heritage",
    "zoneName": "Zone 5: Indian Sculpture & Artistic Heritage",
    "title": "Indian Stone Sculpture Tradition: Bodhisattva Lokeshvara",
    "tamilTitle": "இந்தியக் கற்சிற்ப மரபு — போதிசத்துவர் லோகேஸ்வரர்",
    "artistOrTradition": "Eastern India, Bihar, Pala Dynasty Stone Guild",
    "period": "Late 11th Century CE (CMA 1991.155, CC0 Open Access)",
    "regionOfOrigin": "Bihar / Eastern India (Pala School)",
    "technique": "Deeply undercut fine dark phyllite/schist stone carving with crisp architectural stele",
    "culturalSignificance": "Illustrates classical Indian iconographic proportion systems (*talamana*), lotus symbolism, and precision stone-chisel mastery.",
    "englishDescription": "Stone sculpture in India evolved across sandstone railings of Bharhut and Sanchi, limestone reliefs of Amaravati, granitic monoliths of Pallava Mahabalipuram, and deeply undercut black phyllite steles of the Pala dynasty. This compassionate Lokeshvara balances polished muscular volumes against intricately carved lotuses, miniature worshippers, and flame arches.",
    "tamilDescription": "கிழக்கு இந்தியாவின் பால வம்சக் காலக் கற்சிற்பம். நுண்ணிய கருங்கல்லில் போதிசத்துவர் லோகேஸ்வரர் மலர்ந்த தாமரைப் பீடத்தின் மீது மெருகேற்றப்பட்ட வடிவ நேர்த்தியுடன் செதுக்கப்பட்டுள்ளார்.",
    "interestingFacts": [
      "Micro-crystalline Pala stone held sharp edges nearly like cast metal, letting sculptors pierce open spaces behind the figure.",
      "Traditional Indian canons (*Shilpa Shastras*) encode ideal harmonious body ratios and mudra hand gestures."
    ],
    "imagePath": "/assets/museum/national-art-gallery/sculpture-heritage/nag_sculpture_stone_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/sculpture-heritage/nag_sculpture_stone_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_sculpture_stone_001_plaque.webp",
    "imageDimensions": [
      875,
      893
    ],
    "thumbnailDimensions": [
      512,
      402
    ],
    "meshName": "Painting_Traditional_08_WarliVillageLife",
    "frameDimensionsMeters": [
      1.4,
      1.1
    ],
    "plaquePlacement": {
      "position": [
        -48.95,
        1.35,
        1.982
      ],
      "rotationY": 3.1416
    },
    "source": {
      "collection": "CMA Open Access",
      "originalTitle": "Bodhisattva of Compassion as Lokeshvara the Sky Flyer (Khasarpana)",
      "attribution": "Eastern India, Bihar, Pala dynasty, reign of Ramapala (reign 1078/79–at least 1130)",
      "sourceUrl": "https://clevelandart.org/art/1991.155",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    "relatedExhibits": [
      "nag_heritage_ajanta_001",
      "nag_sculpture_bronze_001",
      "nag_heritage_temple_001"
    ],
    "keywords": [
      "stone sculpture",
      "indian sculpture",
      "bodhisattva",
      "shilpa shastra",
      "pala"
    ],
    "optimizationStats": {
      "rawBytes": 101298,
      "rawDims": [
        875,
        893
      ],
      "fullBytes": 67876,
      "fullDims": [
        875,
        893
      ],
      "thumbBytes": 13564,
      "thumbDims": [
        512,
        402
      ]
    }
  },
  {
    "exhibitId": "nag_heritage_ajanta_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "sculpture-heritage",
    "zoneName": "Zone 5: Indian Sculpture & Artistic Heritage",
    "title": "Ajanta Cave 1 Mural: Bodhisattva Padmapani",
    "tamilTitle": "அஜந்தா குகை-1 சுவரோவியம் — பத்மபாணி போதிசத்துவர்",
    "artistOrTradition": "Vakataka Court–Monastic Muralists (Ajanta Cave 1)",
    "period": "c. 450–490 CE (Public Domain Heritage Photograph)",
    "regionOfOrigin": "Ajanta Caves, Aurangabad district, Maharashtra",
    "technique": "Dry-plaster *tempera* on clay, cow-dung, rice-husk & lime-washed basalt wall plaster with mineral pigments",
    "culturalSignificance": "UNESCO World Heritage classical Indian mural painting archetype defining lotus symbolism, meditative posture (*tribhanga*), and natural-earth tempera longevity.",
    "englishDescription": "Hailed as the supreme fountainhead of South and East Asian classical painting, the 5th-century *Bodhisattva Padmapani* holding a blue lotus (*padma*) in Ajanta Cave 1 models volume not through harsh cast shadows, but through tender colour gradations and curving contour lines (*vartana*). Its quiet grace directly inspired the 20th-century Bengal School revival.",
    "tamilDescription": "கி.பி. 450–490 காலத்திய அஜந்தா குகை-1 சுவரோவியம். நீலத் தாமரையை ஏந்திய பத்மபாணி போதிசத்துவரின் கருணை முகபாவனையும் மென் வண்ணச் சாயல்களும் இந்தியச் செவ்வியல் ஓவியத்தின் உச்சமாகப் போற்றப்படுகின்றன.",
    "interestingFacts": [
      "Unlike wet European *buon fresco*, Ajanta painters worked on dry lime-smoothed mud-chaff plaster using natural earth ochres, lapis lazuli, lampblack, and kaolin.",
      "Both Abanindranath Tagore and Nandalal Bose cited Ajanta Cave 1 as their spiritual artistic compass."
    ],
    "imagePath": "/assets/museum/national-art-gallery/sculpture-heritage/nag_heritage_ajanta_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/sculpture-heritage/nag_heritage_ajanta_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_heritage_ajanta_001_plaque.webp",
    "imageDimensions": [
      874,
      1024
    ],
    "thumbnailDimensions": [
      512,
      416
    ],
    "meshName": "Painting_Classical_04_AjantaStyleBodhisattva",
    "frameDimensionsMeters": [
      1.6,
      1.3
    ],
    "plaquePlacement": {
      "position": [
        -45.368,
        1.35,
        14.95
      ],
      "rotationY": -1.5708
    },
    "source": {
      "collection": "Wikimedia Commons",
      "originalTitle": "File:Bodhisattva Padmapani, cave 1, Ajanta, India.jpg",
      "attribution": "Unknown authorUnknown author",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ABodhisattva_Padmapani%2C_cave_1%2C_Ajanta%2C_India.jpg",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    },
    "relatedExhibits": [
      "nag_heritage_materials_001",
      "nag_artist_abanindranath_001",
      "nag_artist_nandalal_bose_001"
    ],
    "keywords": [
      "ajanta",
      "padmapani",
      "mural",
      "lotus symbolism",
      "bengal school",
      "materials"
    ],
    "optimizationStats": {
      "rawBytes": 665620,
      "rawDims": [
        1280,
        1499
      ],
      "fullBytes": 252718,
      "fullDims": [
        874,
        1024
      ],
      "thumbBytes": 25618,
      "thumbDims": [
        512,
        416
      ]
    }
  },
  {
    "exhibitId": "nag_heritage_temple_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "sculpture-heritage",
    "zoneName": "Zone 5: Indian Sculpture & Artistic Heritage",
    "title": "Brihadishvara Temple Vimana Walls (Thanjavur Architecture)",
    "tamilTitle": "தஞ்சை பெரிய கோயில் (பிரகதீஸ்வரர் ஆலயம்) சிற்பக் கட்டமைப்பு (1858)",
    "artistOrTradition": "Rajaraja Chola I Guild / Photographed by Capt. Linnaeus Tripe (1858)",
    "period": "Temple c. 1010 CE · Archival Plate 1858 (CMA 2020.210, CC0)",
    "regionOfOrigin": "Thanjavur, Tamil Nadu",
    "technique": "Monumental carved granite sanctuary tower (*vimana*) documented via historic 1858 waxed-paper negative",
    "culturalSignificance": "Illustrates how Indian temple architecture integrates sculpture, decorative friezes (*makara*, *yali*, lotus moldings), and structural engineering into one unified sacred canvas.",
    "englishDescription": "Commissioned by Chola Emperor Rajaraja I around 1010 CE, the Brihadishvara temple rises over 60 metres in interlocking granite sculpted with rhythmic pilasters, niches (*devakoshthas*) of Shiva forms, *kudu* horseshoe dormer arches, and mythical *yali* guardian friezes. Captain Linnaeus Tripe's 1858 archival photograph preserves the monumental temple facade in pristine detail.",
    "tamilDescription": "கி.பி. 1010-இல் இராஜராஜ சோழனால் கட்டப்பட்ட தஞ்சாவூர் பிரகதீஸ்வரர் கோயிலின் கருங்கல் விமானச் சுவர்கள் மற்றும் சிற்ப மாடங்கள். 1858-இல் கேப்டன் லினேயஸ் ட்ரைப் எடுத்த வரலாற்றுப் புகைப்படப் பதிவு.",
    "interestingFacts": [
      "Brihadishvara also hides Chola-period inner sanctum fresco murals dating back to the 11th century inside its dark circumambulatory corridor.",
      "Linnaeus Tripe photographed Thanjavur temples in 1858 while serving as official Madras Presidency Photographer."
    ],
    "imagePath": "/assets/museum/national-art-gallery/sculpture-heritage/nag_heritage_temple_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/sculpture-heritage/nag_heritage_temple_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_heritage_temple_001_plaque.webp",
    "imageDimensions": [
      900,
      694
    ],
    "thumbnailDimensions": [
      512,
      279
    ],
    "meshName": "Painting_Classical_05_DashavataraofVishnu",
    "frameDimensionsMeters": [
      2.2,
      1.2
    ],
    "plaquePlacement": {
      "position": [
        -45.368,
        1.35,
        10.85
      ],
      "rotationY": -1.5708
    },
    "source": {
      "collection": "CMA Open Access",
      "originalTitle": "West and South Sides of the Vimana Walls, Great Temple (Brihadeshvara) at Tanjore (Thanjavur)",
      "attribution": "Captain Linnaeus Tripe (British, 1822–1902)",
      "sourceUrl": "https://clevelandart.org/art/2020.210",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    "relatedExhibits": [
      "nag_sculpture_bronze_001",
      "nag_tanjore_001",
      "nag_sculpture_stone_001"
    ],
    "keywords": [
      "brihadishvara",
      "thanjavur",
      "temple art",
      "chola architecture",
      "decorative traditions"
    ],
    "optimizationStats": {
      "rawBytes": 332990,
      "rawDims": [
        900,
        694
      ],
      "fullBytes": 147064,
      "fullDims": [
        900,
        694
      ],
      "thumbBytes": 18102,
      "thumbDims": [
        512,
        279
      ]
    }
  },
  {
    "exhibitId": "nag_heritage_materials_001",
    "galleryId": "national-art-gallery",
    "galleryName": "National Art Gallery",
    "zoneId": "sculpture-heritage",
    "zoneName": "Zone 5: Indian Sculpture & Artistic Heritage",
    "title": "Traditional Indian Painting Materials, Pigments & Techniques",
    "tamilTitle": "பாரம்பரிய இந்திய ஓவியப் பொருட்கள் மற்றும் இயற்கை வண்ணங்கள்",
    "artistOrTradition": "Indian Shilpa & Atelier Material Heritage",
    "period": "Classical to Contemporary Craft Continuum",
    "regionOfOrigin": "Pan-Indian Manuscript & Panel Ateliers",
    "technique": "Natural mineral pigments, plant dyes, burnished layered *wasli* papers, *sukkān* lime-gesso, and squirrel-hair brushes",
    "culturalSignificance": "Explains the shared material science uniting Ajanta murals, Mughal/Rajput miniatures, Pattachitra scrolls, Kalamkari textiles, and Tanjore/Mysore panels.",
    "englishDescription": "Traditional Indian painters acted as chemists as well as draughtsmen. Supports included laminated handmade *wasli* paper burnished with smooth agate stone, tamarind-starched cotton (*patta*), and seasoned wood planks coated with cloth and limestone-gum paste (*sukkān*). Mineral lapis lazuli, cinnabar vermilion, red ochre (*geru*), indigo, conch white, and acacia gum binders kept colours radiant for centuries.",
    "tamilDescription": "பாரம்பரிய இந்திய ஓவியர்கள் இயற்கை தாதுக்களான லாபிஸ் நீலம், செங்காவி (*கெரு*), சங்கு வெள்ளை, இண்டிகோ மற்றும் தங்கத் தகடுகளைப் பயன்படுத்தி, பல அடுக்கு காகிதத்திலும் (*வாஸ்லி*) சுண்ணாம்புப் பூச்சிலும் நூற்றாண்டுகள் நிலைக்கும் வண்ணங்களை உருவாக்கினர்.",
    "interestingFacts": [
      "What materials are used in traditional Indian painting? Ground mineral earths (*geru*, orpiment, lapis), plant indigo, conch-shell lime white, lamp soot, acacia/tamarind binders, agate burnishing stones, and gold leaf.",
      "Single squirrel-tail hair brushes (*ek-bal kalam*) let miniature masters paint individual eyelashes smaller than a grain of sand."
    ],
    "imagePath": "/assets/museum/national-art-gallery/sculpture-heritage/nag_heritage_materials_001.webp",
    "thumbnailPath": "/assets/museum/national-art-gallery/sculpture-heritage/nag_heritage_materials_001_thumb.webp",
    "plaqueImagePath": "/assets/museum/national-art-gallery/plaques/nag_heritage_materials_001_plaque.webp",
    "imageDimensions": [
      1024,
      740
    ],
    "thumbnailDimensions": [
      512,
      370
    ],
    "meshName": "Painting_Traditional_05_GondSpottedDeer",
    "frameDimensionsMeters": [
      1.8,
      1.3
    ],
    "plaquePlacement": {
      "position": [
        -51.231,
        1.35,
        -6.3
      ],
      "rotationY": 1.5708
    },
    "source": {
      "collection": "Virtual Museum Curatorial Chart",
      "originalTitle": "Traditional Indian Painting Materials, Pigments & Techniques",
      "attribution": "Virtual Museum Curatorial Team",
      "sourceUrl": "https://govtmuseumchennai.org",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
    },
    "relatedExhibits": [
      "nag_tanjore_001",
      "nag_miniature_mughal_001",
      "nag_kalamkari_001"
    ],
    "keywords": [
      "what materials are used in traditional indian painting",
      "pigments",
      "wasli",
      "gold leaf",
      "natural dyes",
      "techniques"
    ],
    "optimizationStats": {
      "rawBytes": 160969,
      "rawDims": [
        1024,
        740
      ],
      "fullBytes": 59308,
      "fullDims": [
        1024,
        740
      ],
      "thumbBytes": 14546,
      "thumbDims": [
        512,
        370
      ]
    }
  }
];
