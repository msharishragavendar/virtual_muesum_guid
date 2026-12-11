// Auto-generated from verified Natural History specimen manifest & metadata
export type NaturalHistoryZoneId =
  | 'prehistoric-fossils'
  | 'minerals-geology'
  | 'wildlife-biodiversity'
  | 'evolution-diversity'
  | 'earth-processes';

export interface NaturalHistoryExhibit {
  exhibitId: string;
  galleryId: 'natural-history';
  galleryName: string;
  zoneId: NaturalHistoryZoneId;
  zoneName: string;
  category: string;
  title: string;
  tamilTitle: string;
  shortDescription: string;
  detailedDescription: string;
  englishContent: string;
  tamilContent: string;
  scientificFacts: string[];
  interestingFacts: string[];
  imagePath: string;
  thumbnailPath: string;
  imageDimensions: number[];
  thumbnailDimensions: number[];
  mount:
    | {
        type: 'wall-frame';
        position: [number, number, number];
        rotationY: number;
        width: number;
        height: number;
      }
    | {
        type: 'existing-panel';
        existingMeshName: string;
      };
  linkedInfoBoards: string[];
  relatedExhibits: string[];
  keywords: string[];
  source: {
    sourceName: string;
    creator: string;
    license: string;
    licenseUrl: string;
    sourceUrl: string;
  };
  optimizationStats: {
    originalBytes: number;
    fullWebPBytes: number;
    thumbnailWebPBytes: number;
  };
}

export const NATURAL_HISTORY_ZONES: Array<{ id: NaturalHistoryZoneId; label: string; tamilLabel: string }> = [
  { id: 'prehistoric-fossils', label: 'Zone 1: Prehistoric Life & Fossils', tamilLabel: 'தொல்லுயிர் & புதைபடிவங்கள்' },
  { id: 'minerals-geology', label: 'Zone 2: Minerals & Geology', tamilLabel: 'கனிமங்கள் & பாறையியல்' },
  { id: 'wildlife-biodiversity', label: 'Zone 3: Wildlife & Biodiversity', tamilLabel: 'வனவிலங்கு & பல்லுயிர்' },
  { id: 'evolution-diversity', label: 'Zone 4: Evolution & Diversity', tamilLabel: 'பரிணாமம் & உயிர் வகைப்பாடு' },
  { id: 'earth-processes', label: 'Zone 5: Earth & Natural Processes', tamilLabel: 'புவி செயல்முறைகள்' },
];

export const NATURAL_HISTORY_EXHIBITS: NaturalHistoryExhibit[] = [
  {
    "exhibitId": "nh_fossil_dinosaur",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "prehistoric-fossils",
    "zoneName": "Zone 1: Prehistoric Life & Fossils",
    "category": "Fossil Specimen",
    "title": "Dinosaur Fossil Skeleton (Giraffatitan brancai)",
    "tamilTitle": "டைனோசர் புதைபடிவ எலும்புக்கூடு (ஜிராஃபடைட்டன்)",
    "shortDescription": "Mounted sauropod dinosaur skeleton illustrating giant Jurassic herbivore anatomy.",
    "detailedDescription": "Giraffatitan brancai (formerly assigned to Brachiosaurus) was an Upper Jurassic sauropod dinosaur standing over 13 metres tall. Fossilized limb bones and elongated cervical vertebrae reveal how massive land vertebrates supported their weight with columnar limbs and air-sac-lightened neck vertebrae.",
    "englishContent": "Giraffatitan brancai (formerly assigned to Brachiosaurus) was an Upper Jurassic sauropod dinosaur standing over 13 metres tall. Fossilized limb bones and elongated cervical vertebrae reveal how massive land vertebrates supported their weight with columnar limbs and air-sac-lightened neck vertebrae.",
    "tamilContent": "ஜிராஃபடைட்டன் பிரான்கை என்பது சுமார் 150 மில்லியன் ஆண்டுகளுக்கு முன் ஜுராசிக் காலத்தில் வாழ்ந்த மாபெரும் தாவர உண்ணி டைனோசர் ஆகும். இதன் நீண்ட கழுத்து எலும்புகளும் தூண் போன்ற கால்களும் பழங்கால முதுகெலும்பி உடற்கூறியலை விளக்குகின்றன.",
    "scientificFacts": [
      "Geological Age: Late Jurassic (~150–145 million years ago).",
      "Clade: Sauropoda (Macronaria); excavated from Tendaguru Beds, Tanzania.",
      "Estimated stature: ~13.27 m tall as mounted; pneumatic (air-filled) vertebrae reduced neck mass."
    ],
    "interestingFacts": [
      "Its elongated forelimbs were longer than its hindlimbs, giving a sloping giraffe-like posture.",
      "Mounted Giraffatitan skeleton in Berlin is one of the tallest mounted dinosaur skeletons on display."
    ],
    "imagePath": "/assets/museum/natural-history/fossils/nh_fossil_dinosaur.webp",
    "thumbnailPath": "/assets/museum/natural-history/fossils/nh_fossil_dinosaur_thumb.webp",
    "imageDimensions": [
      1024,
      1024
    ],
    "thumbnailDimensions": [
      512,
      512
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        46.02,
        3.55,
        -15.42
      ],
      "rotationY": 1.5707963267948966,
      "width": 0.92,
      "height": 0.92
    },
    "linkedInfoBoards": [
      "info_board_titanosaur:2#1"
    ],
    "relatedExhibits": [
      "nh_chart_geotime_01",
      "nh_chart_fossil_formation_01",
      "nh_fossil_ammonite"
    ],
    "keywords": [
      "dinosaur",
      "fossil",
      "sauropod",
      "jurassic",
      "skeleton",
      "prehistoric"
    ],
    "source": {
      "sourceName": "File:Brachiosaurus brancai Berlin 1.jpg",
      "creator": "H. Raab (User:Vesta)",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ABrachiosaurus_brancai_Berlin_1.jpg"
    },
    "optimizationStats": {
      "originalBytes": 722700,
      "fullWebPBytes": 376514,
      "thumbnailWebPBytes": 85830
    }
  },
  {
    "exhibitId": "nh_fossil_ammonite",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "prehistoric-fossils",
    "zoneName": "Zone 1: Prehistoric Life & Fossils",
    "category": "Marine Fossil",
    "title": "Ammonite Fossil Shell (Placenticeras / Ammolite)",
    "tamilTitle": "அமோனைட் கடல் புதைபடிவம்",
    "shortDescription": "Chambered marine cephalopod fossil showing iridescent mineralized shell layers.",
    "detailedDescription": "Ammonites were extinct marine mollusks related to modern squids and nautiluses. Their coiled aragonite shells contained gas-filled chambers used for buoyancy. In exceptional Late Cretaceous marine shales, fossilized Placenticeras shells preserve shimmering nacreous aragonite known as ammolite.",
    "englishContent": "Ammonites were extinct marine mollusks related to modern squids and nautiluses. Their coiled aragonite shells contained gas-filled chambers used for buoyancy. In exceptional Late Cretaceous marine shales, fossilized Placenticeras shells preserve shimmering nacreous aragonite known as ammolite.",
    "tamilContent": "அமோனைட்டுகள் கடலில் வாழ்ந்த பண்டைய மெல்லுடலிகள் ஆகும். இவற்றின் சுருள் ஓடுகள் மிதக்கும் தன்மைக்கான காற்று அறைகளைக் கொண்டிருந்தன. தாதுப்பொருள் மாற்றத்தால் இவை ஒளிரும் புதைபடிவங்களாகப் பாதுகாக்கப்படுகின்றன.",
    "scientificFacts": [
      "Class Cephalopoda, Subclass Ammonoidea (extinct at Cretaceous–Paleogene boundary ~66 Ma).",
      "Rapid evolutionary turnover makes ammonites premier index fossils for dating marine strata.",
      "Shell mineralogy: Biogenic aragonite (CaCO3) altered during diagenesis."
    ],
    "interestingFacts": [
      "Cretaceous marine limestones around Ariyalur in Tamil Nadu preserve rich Indian ammonite beds.",
      "Iridescent colors arise from optical interference inside microscopic stacked aragonite platelets."
    ],
    "imagePath": "/assets/museum/natural-history/fossils/nh_fossil_ammonite.webp",
    "thumbnailPath": "/assets/museum/natural-history/fossils/nh_fossil_ammonite_thumb.webp",
    "imageDimensions": [
      1024,
      754
    ],
    "thumbnailDimensions": [
      512,
      377
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        46.02,
        3.55,
        -14.3
      ],
      "rotationY": 1.5707963267948966,
      "width": 0.92,
      "height": 0.677
    },
    "linkedInfoBoards": [
      "info_board_ammonite:2#1"
    ],
    "relatedExhibits": [
      "nh_fossil_trilobite",
      "nh_chart_fossil_formation_01",
      "nh_fossil_dinosaur"
    ],
    "keywords": [
      "fossil",
      "ammonite",
      "marine",
      "cretaceous",
      "index fossil",
      "cephalopod"
    ],
    "source": {
      "sourceName": "File:Ammolite from Placenticeras fossil ammonite, Alberta.jpg",
      "creator": "James St. John",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AAmmolite_from_Placenticeras_fossil_ammonite%2C_Alberta.jpg"
    },
    "optimizationStats": {
      "originalBytes": 362998,
      "fullWebPBytes": 180286,
      "thumbnailWebPBytes": 30650
    }
  },
  {
    "exhibitId": "nh_fossil_trilobite",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "prehistoric-fossils",
    "zoneName": "Zone 1: Prehistoric Life & Fossils",
    "category": "Paleozoic Fossil",
    "title": "Devonian Trilobite Fossil (Phacops sp.)",
    "tamilTitle": "டெவோனியன் ட்ரைலோபைட் புதைபடிவம்",
    "shortDescription": "Three-lobed Paleozoic marine arthropod preserved with compound eye lenses.",
    "detailedDescription": "Trilobites dominated Paleozoic oceans for nearly 270 million years before vanishing in the end-Permian extinction (~251.9 Ma). Their calcified chitinous exoskeleton divided longitudinally into axial and pleural lobes and frequently curled defensively like modern pillbugs.",
    "englishContent": "Trilobites dominated Paleozoic oceans for nearly 270 million years before vanishing in the end-Permian extinction (~251.9 Ma). Their calcified chitinous exoskeleton divided longitudinally into axial and pleural lobes and frequently curled defensively like modern pillbugs.",
    "tamilContent": "ட்ரைலோபைட்டுகள் சுமார் 270 மில்லியன் ஆண்டுகள் பழங்கடல் சூழலில் வாழ்ந்த மூன்று பிரிவு உடலமைப்பு கொண்ட கணுக்காலிகள் ஆகும். இவற்றின் கால்சைட் கலந்த புற ஓடு புதைபடிவமாகத் தெளிவாகப் பதிந்துள்ளது.",
    "scientificFacts": [
      "Phylum Arthropoda, Class Trilobita (Lower Cambrian to End-Permian, 521–251.9 Ma).",
      "Phacopid trilobites possessed schizochroal compound eyes built from calcite crystal lenses.",
      "Calcite-reinforced dorsal carapaces fossilized readily after periodic molting (ecdysis)."
    ],
    "interestingFacts": [
      "Trilobite lenses were made of transparent crystalline calcite — true mineral optics in ancient animals.",
      "Visitors often mistake molted trilobite shells for whole deceased animals."
    ],
    "imagePath": "/assets/museum/natural-history/fossils/nh_fossil_trilobite.webp",
    "thumbnailPath": "/assets/museum/natural-history/fossils/nh_fossil_trilobite_thumb.webp",
    "imageDimensions": [
      1022,
      1024
    ],
    "thumbnailDimensions": [
      511,
      512
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        46.02,
        3.55,
        -13.18
      ],
      "rotationY": 1.5707963267948966,
      "width": 0.92,
      "height": 0.922
    },
    "linkedInfoBoards": [
      "info_board_eggs:2#1"
    ],
    "relatedExhibits": [
      "nh_fossil_ammonite",
      "nh_chart_geotime_01",
      "nh_evo_butterflies"
    ],
    "keywords": [
      "trilobite",
      "fossil",
      "paleozoic",
      "devonian",
      "arthropod",
      "cambrian"
    ],
    "source": {
      "sourceName": "File:Museo storia naturale Gagliole - Trilobite phacops Devoniano.jpg",
      "creator": "Natural History Museum of Gagliole",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AMuseo_storia_naturale_Gagliole_-_Trilobite_phacops_Devoniano.jpg"
    },
    "optimizationStats": {
      "originalBytes": 404479,
      "fullWebPBytes": 213304,
      "thumbnailWebPBytes": 52062
    }
  },
  {
    "exhibitId": "nh_chart_geotime_01",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "prehistoric-fossils",
    "zoneName": "Zone 1: Prehistoric Life & Fossils",
    "category": "Geological Timeline",
    "title": "Geological Time Scale & Earth's Eras",
    "tamilTitle": "புவியியல் கால அளவு & உயிரினப் பரிணாமம்",
    "shortDescription": "International chronostratigraphic scale spanning 4.54 billion years of Earth history.",
    "detailedDescription": "Geologists divide Earth's 4.54-billion-year history into Eons (Hadean, Archean, Proterozoic, Phanerozoic) and Eras (Paleozoic, Mesozoic, Cenozoic) calibrated by radiometric dating and index fossils embedded in sedimentary rock layers.",
    "englishContent": "Geologists divide Earth's 4.54-billion-year history into Eons (Hadean, Archean, Proterozoic, Phanerozoic) and Eras (Paleozoic, Mesozoic, Cenozoic) calibrated by radiometric dating and index fossils embedded in sedimentary rock layers.",
    "tamilContent": "பூமியின் 4.54 பில்லியன் ஆண்டு கால வரலாறு ஹேடியன், ஆர்க்கியன், புரோட்டரோசோயிக் மற்றும் பேனரோசோயிக் ஆகிய பெரும் காலங்களாகப் பிரிக்கப்பட்டுள்ளது.",
    "scientificFacts": [
      "Earth accretion age: ~4.54 billion years (from meteorite & zircon radiometric dating).",
      "Cambrian Explosion (~538.8 Ma): Rapid emergence of mineralized animal phyla.",
      "Five major Phanerozoic mass extinctions reshaped terrestrial and marine ecosystems."
    ],
    "interestingFacts": [
      "Human history represents less than 0.01% of Earth's total geological timeline.",
      "Sedimentary rock strata obey Steno's Law of Superposition: oldest layers sit at the base."
    ],
    "imagePath": "/assets/museum/natural-history/fossils/nh_chart_geotime_01.webp",
    "thumbnailPath": "/assets/museum/natural-history/fossils/nh_chart_geotime_01_thumb.webp",
    "imageDimensions": [
      512,
      1024
    ],
    "thumbnailDimensions": [
      256,
      512
    ],
    "mount": {
      "type": "existing-panel",
      "existingMeshName": "wq_panel_geotime_W_2.6_3.0#1"
    },
    "linkedInfoBoards": [],
    "relatedExhibits": [
      "nh_chart_fossil_formation_01",
      "nh_fossil_dinosaur",
      "nh_fossil_trilobite"
    ],
    "keywords": [
      "geological time",
      "timeline",
      "eras",
      "hadean",
      "mesozoic",
      "paleozoic",
      "cenozoic"
    ],
    "source": {
      "sourceName": "Original educational infographic (ICS chronostratigraphic chart & SVG strata)",
      "creator": "Virtual Museum Curatorial & Visualization Team (ICS Standard Reference)",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "sourceUrl": "https://stratigraphy.org/chart"
    },
    "optimizationStats": {
      "originalBytes": 123414,
      "fullWebPBytes": 41138,
      "thumbnailWebPBytes": 10518
    }
  },
  {
    "exhibitId": "nh_chart_fossil_formation_01",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "prehistoric-fossils",
    "zoneName": "Zone 1: Prehistoric Life & Fossils",
    "category": "Educational Diagram",
    "title": "How Fossils Form (Taphonomy & Permineralization)",
    "tamilTitle": "புதைபடிவங்கள் உருவாகும் விதம்",
    "shortDescription": "Four-stage sediment burial, mineral replacement, and tectonic uplift diagram.",
    "detailedDescription": "Most organisms decay rapidly after death. Fossilization happens when rapid burial in mud, silt, or volcanic ash shields remains from oxygen and scavengers, allowing mineral-rich groundwater to fill cellular pores (permineralization) or create rock molds.",
    "englishContent": "Most organisms decay rapidly after death. Fossilization happens when rapid burial in mud, silt, or volcanic ash shields remains from oxygen and scavengers, allowing mineral-rich groundwater to fill cellular pores (permineralization) or create rock molds.",
    "tamilContent": "உயிரினங்கள் இறந்தவுடன் மண் அல்லது வண்டலில் விரைவாகப் புதைக்கப்படும்போது ஆக்சிஜன் சிதைவு தடுக்கப்பட்டு, நிலத்தடி நீரின் தாதுக்கள் எலும்பு மற்றும் ஓடுகளைக் கல் போன்ற புதைபடிவங்களாக மாற்றுகின்றன.",
    "scientificFacts": [
      "What is a fossil? Any preserved trace, impression, or mineralized remain older than ~10,000 years.",
      "Common replacing minerals: silica (SiO2), calcite (CaCO3), and pyrite (FeS2).",
      "Trace fossils (ichnofossils) preserve behavior: tracks, burrows, and coprolites."
    ],
    "interestingFacts": [
      "Less than 1% of all species that ever lived are estimated to enter the fossil record.",
      "Ariyalur and Tiruchirappalli in Tamil Nadu preserve rich Late Cretaceous marine fossil beds."
    ],
    "imagePath": "/assets/museum/natural-history/fossils/nh_chart_fossil_formation_01.webp",
    "thumbnailPath": "/assets/museum/natural-history/fossils/nh_chart_fossil_formation_01_thumb.webp",
    "imageDimensions": [
      512,
      1024
    ],
    "thumbnailDimensions": [
      256,
      512
    ],
    "mount": {
      "type": "existing-panel",
      "existingMeshName": "wq_panel_geotime_W_-2.6_3.0#1"
    },
    "linkedInfoBoards": [],
    "relatedExhibits": [
      "nh_chart_geotime_01",
      "nh_fossil_ammonite",
      "nh_fossil_trilobite"
    ],
    "keywords": [
      "what is a fossil",
      "fossil formation",
      "permineralization",
      "taphonomy",
      "sedimentary"
    ],
    "source": {
      "sourceName": "Original educational taphonomy & stratigraphic diagram",
      "creator": "Virtual Museum Curatorial & Visualization Team",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "sourceUrl": "https://govtmuseumchennai.org"
    },
    "optimizationStats": {
      "originalBytes": 134772,
      "fullWebPBytes": 44924,
      "thumbnailWebPBytes": 11388
    }
  },
  {
    "exhibitId": "nh_mineral_quartz",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "minerals-geology",
    "zoneName": "Zone 2: Mineral & Geological Collection",
    "category": "Silicate Mineral",
    "title": "Quartz Crystal Cluster (SiO₂)",
    "tamilTitle": "குவார்ட்ஸ் படிகத் தொகுப்பு",
    "shortDescription": "Six-sided hexagonal silicon dioxide crystals formed in hydrothermal veins.",
    "detailedDescription": "Quartz (SiO2) is Earth's second-most abundant continental crust mineral. Crystallizing in the trigonal system as six-sided prisms terminated by pyramids, pure rock crystal is colorless while trace impurities create varieties such as amethyst and citrine.",
    "englishContent": "Quartz (SiO2) is Earth's second-most abundant continental crust mineral. Crystallizing in the trigonal system as six-sided prisms terminated by pyramids, pure rock crystal is colorless while trace impurities create varieties such as amethyst and citrine.",
    "tamilContent": "குவார்ட்ஸ் என்பது சிலிக்கான் டை ஆக்சைடு (SiO2) வேதியியல் அமைப்பைக் கொண்ட கனிமம் ஆகும். இது அறுகோண வடிவப் படிகங்களாகப் புவியின் வெப்ப நீர் இடுக்குகளில் உருவாகிறது.",
    "scientificFacts": [
      "Chemical Formula: Silicon dioxide (SiO2) — tectosilicate framework.",
      "Mohs Hardness: 7.0 (scratches ordinary glass; lacks cleavage, shows conchoidal fracture).",
      "Piezoelectric property: Generates electric voltage under mechanical pressure."
    ],
    "interestingFacts": [
      "Synthetic quartz oscillators regulate clocks, radios, and computers worldwide.",
      "Clear quartz was historically carved into optical lenses and ritual vessels."
    ],
    "imagePath": "/assets/museum/natural-history/minerals/nh_mineral_quartz.webp",
    "thumbnailPath": "/assets/museum/natural-history/minerals/nh_mineral_quartz_thumb.webp",
    "imageDimensions": [
      800,
      745
    ],
    "thumbnailDimensions": [
      512,
      477
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        57.4,
        4.18,
        -16.95
      ],
      "rotationY": 0,
      "width": 0.72,
      "height": 0.671
    },
    "linkedInfoBoards": [
      "info_board_minerals:2#1"
    ],
    "relatedExhibits": [
      "nh_mineral_amethyst",
      "nh_rock_granite",
      "nh_chart_rock_cycle_01"
    ],
    "keywords": [
      "quartz",
      "mineral",
      "crystal",
      "mohs hardness",
      "silicate",
      "how minerals form"
    ],
    "source": {
      "sourceName": "File:Quartz-rhqtz-18a.jpg",
      "creator": "Robert M. Lavinsky",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AQuartz-rhqtz-18a.jpg"
    },
    "optimizationStats": {
      "originalBytes": 96671,
      "fullWebPBytes": 45202,
      "thumbnailWebPBytes": 14904
    }
  },
  {
    "exhibitId": "nh_mineral_amethyst",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "minerals-geology",
    "zoneName": "Zone 2: Mineral & Geological Collection",
    "category": "Quartz Geode Mineral",
    "title": "Amethyst Cathedrals & Geode Crystals (SiO₂)",
    "tamilTitle": "செவ்வந்திப்பூ கல் (அமெதிஸ்ட் படிகக் குகை)",
    "shortDescription": "Violet quartz crystals lining volcanic gas cavities (geodes).",
    "detailedDescription": "Amethyst is the violet gem variety of quartz formed inside hollow basalt lava cavities called geodes. As silica-rich hydrothermal fluids cool inside gas bubbles over millennia, ferric iron (Fe3+) impurities exposed to natural radiation create deep purple color centers.",
    "englishContent": "Amethyst is the violet gem variety of quartz formed inside hollow basalt lava cavities called geodes. As silica-rich hydrothermal fluids cool inside gas bubbles over millennia, ferric iron (Fe3+) impurities exposed to natural radiation create deep purple color centers.",
    "tamilContent": "அமெதிஸ்ட் என்பது ஊதா நிற குவார்ட்ஸ் கனிமமாகும். எரிமலைப் பாறைகளின் காற்றுக் குமிழ் குகைகளில் சிலிக்கா நீர் குளிர்ந்து இப்படிகங்கள் உருவாகின்றன.",
    "scientificFacts": [
      "Chemical Formula: SiO2 with trace Fe3+ and natural irradiation-induced color centers.",
      "Mohs Hardness: 7.0; Crystal System: Trigonal.",
      "Geode host rock: Commonly vesicular basalt in volcanic provinces."
    ],
    "interestingFacts": [
      "Heating amethyst above ~450°C alters iron oxidation state, turning crystals amber-yellow (citrine).",
      "Hollow geodes grow crystals inward from the outer chalcedony shell toward the void."
    ],
    "imagePath": "/assets/museum/natural-history/minerals/nh_mineral_amethyst.webp",
    "thumbnailPath": "/assets/museum/natural-history/minerals/nh_mineral_amethyst_thumb.webp",
    "imageDimensions": [
      1024,
      682
    ],
    "thumbnailDimensions": [
      512,
      341
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        58.25,
        4.18,
        -16.95
      ],
      "rotationY": 0,
      "width": 0.72,
      "height": 0.48
    },
    "linkedInfoBoards": [
      "info_board_geode:2#1"
    ],
    "relatedExhibits": [
      "nh_mineral_quartz",
      "nh_chart_rock_cycle_01",
      "nh_rock_granite"
    ],
    "keywords": [
      "amethyst",
      "geode",
      "quartz",
      "mineral formation",
      "crystal"
    ],
    "source": {
      "sourceName": "File:Amethyst and drusy quartz cathedrals in Crystal Mountain Museum.jpg",
      "creator": "Pseudopanax at English Wikipedia",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AAmethyst_and_drusy_quartz_cathedrals_in_Crystal_Mountain_Museum.jpg"
    },
    "optimizationStats": {
      "originalBytes": 313380,
      "fullWebPBytes": 163098,
      "thumbnailWebPBytes": 28360
    }
  },
  {
    "exhibitId": "nh_mineral_ruby",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "minerals-geology",
    "zoneName": "Zone 2: Mineral & Geological Collection",
    "category": "Corundum Gemstone",
    "title": "Ruby in Zoisite Matrix (Corundum, Al₂O₃)",
    "tamilTitle": "மாணிக்கக் கல் (ரூபி கொரண்டம்)",
    "shortDescription": "Chromium-bearing red corundum formed inside high-grade metamorphic rock.",
    "detailedDescription": "Ruby is the crimson gem variety of the mineral corundum (aluminum oxide, Al2O3). Chromium ions (Cr3+) substitute for a tiny fraction of aluminum atoms inside the crystal lattice, absorbing green-yellow light and producing vivid red color and fluorescence.",
    "englishContent": "Ruby is the crimson gem variety of the mineral corundum (aluminum oxide, Al2O3). Chromium ions (Cr3+) substitute for a tiny fraction of aluminum atoms inside the crystal lattice, absorbing green-yellow light and producing vivid red color and fluorescence.",
    "tamilContent": "மாணிக்கம் என்பது அலுமினியம் ஆக்சைடு (Al2O3) எனப்படும் கொரண்டம் கனிமத்தின் சிவப்பு வகையாகும். மிகச்சிறிய அளவு குரோமியம் தனிமம் இதற்குச் சிவப்பு நிறத்தைத் தருகிறது.",
    "scientificFacts": [
      "Chemical Formula: Al2O3 (trace Cr3+ chromophore); Crystal System: Trigonal.",
      "Mohs Hardness: 9.0 (second-hardest natural mineral after diamond).",
      "Specimen shown: Ruby corundum intergrown with green metamorphic zoisite."
    ],
    "interestingFacts": [
      "South India (Salem and Namakkal belts in Tamil Nadu) preserves historic ruby-corundum metamorphic occurrences.",
      "Under ultraviolet light, natural chromium-rich rubies glow bright red."
    ],
    "imagePath": "/assets/museum/natural-history/minerals/nh_mineral_ruby.webp",
    "thumbnailPath": "/assets/museum/natural-history/minerals/nh_mineral_ruby_thumb.webp",
    "imageDimensions": [
      1024,
      680
    ],
    "thumbnailDimensions": [
      512,
      340
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        59.1,
        4.18,
        -16.95
      ],
      "rotationY": 0,
      "width": 0.72,
      "height": 0.478
    },
    "linkedInfoBoards": [],
    "relatedExhibits": [
      "nh_mineral_sapphire",
      "nh_mineral_emerald",
      "nh_rock_marble"
    ],
    "keywords": [
      "ruby",
      "corundum",
      "mineral",
      "gemstone",
      "hardness 9",
      "metamorphic"
    ],
    "source": {
      "sourceName": "File:Corundum, zoisite, pargasite.jpg",
      "creator": "Géry PARENT",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ACorundum%2C_zoisite%2C_pargasite.jpg"
    },
    "optimizationStats": {
      "originalBytes": 402043,
      "fullWebPBytes": 220512,
      "thumbnailWebPBytes": 47590
    }
  },
  {
    "exhibitId": "nh_mineral_sapphire",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "minerals-geology",
    "zoneName": "Zone 2: Mineral & Geological Collection",
    "category": "Corundum Gemstone",
    "title": "Sapphire Crystal Specimen (Corundum, Al₂O₃)",
    "tamilTitle": "நீலக்கல் (சஃபையர் கொரண்டம்)",
    "shortDescription": "Corundum gem crystal colored by iron and titanium charge transfer.",
    "detailedDescription": "Sapphire shares the exact same crystal structure and chemistry as ruby — aluminum oxide (Al2O3) — and includes all non-red gem corundum varieties. Trace iron (Fe2+/Fe3+) and titanium (Ti4+) intervalence charge transfer absorbs red and yellow wavelengths to yield deep blue crystals.",
    "englishContent": "Sapphire shares the exact same crystal structure and chemistry as ruby — aluminum oxide (Al2O3) — and includes all non-red gem corundum varieties. Trace iron (Fe2+/Fe3+) and titanium (Ti4+) intervalence charge transfer absorbs red and yellow wavelengths to yield deep blue crystals.",
    "tamilContent": "சஃபையர் என்பதும் அலுமினியம் ஆக்சைடு (Al2O3) கொரண்டம் கனிமமே ஆகும். இரும்பு மற்றும் டைட்டானியம் அயனிகளின் மின்னூட்டப் பரிமாற்றத்தால் இது நீல நிறத்தைப் பெறுகிறது.",
    "scientificFacts": [
      "Chemical Formula: Al2O3 with trace Fe and Ti; Mohs Hardness: 9.0.",
      "Density: ~3.98–4.02 g/cm3 (notably heavy for a non-metallic mineral).",
      "Occurs in silica-poor igneous rocks, pegmatites, marble belts, and placer gravels."
    ],
    "interestingFacts": [
      "Transparent synthetic sapphire is used on watch crystals and scientific optical windows.",
      "Both ruby and sapphire belong to the same corundum mineral species."
    ],
    "imagePath": "/assets/museum/natural-history/minerals/nh_mineral_sapphire.webp",
    "thumbnailPath": "/assets/museum/natural-history/minerals/nh_mineral_sapphire_thumb.webp",
    "imageDimensions": [
      1024,
      759
    ],
    "thumbnailDimensions": [
      512,
      380
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        57.62,
        3.05,
        -16.95
      ],
      "rotationY": 0,
      "width": 0.94,
      "height": 0.698
    },
    "linkedInfoBoards": [],
    "relatedExhibits": [
      "nh_mineral_ruby",
      "nh_mineral_emerald",
      "nh_mineral_quartz"
    ],
    "keywords": [
      "sapphire",
      "corundum",
      "mineral",
      "gemstone",
      "hardness 9",
      "crystal"
    ],
    "source": {
      "sourceName": "File:Sapphire (GeoDIL number - 1021).jpg",
      "creator": "Darla Sondrol",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ASapphire_%28GeoDIL_number_-_1021%29.jpg"
    },
    "optimizationStats": {
      "originalBytes": 454319,
      "fullWebPBytes": 241428,
      "thumbnailWebPBytes": 49574
    }
  },
  {
    "exhibitId": "nh_mineral_emerald",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "minerals-geology",
    "zoneName": "Zone 2: Mineral & Geological Collection",
    "category": "Beryl Gemstone",
    "title": "Emerald Crystal in Quartz Matrix (Beryl, Be₃Al₂Si₆O₁₈)",
    "tamilTitle": "மரகதப் படிகம் (எமரால்டு பெரில்)",
    "shortDescription": "Hexagonal green beryl crystal colored by trace chromium or vanadium.",
    "detailedDescription": "Emerald is the green gemstone variety of the ring silicate mineral beryl (Be3Al2Si6O18). It crystallizes as elongated six-sided hexagonal prisms when beryllium-rich magmatic fluids react with chromium- or vanadium-bearing metamorphic host rocks.",
    "englishContent": "Emerald is the green gemstone variety of the ring silicate mineral beryl (Be3Al2Si6O18). It crystallizes as elongated six-sided hexagonal prisms when beryllium-rich magmatic fluids react with chromium- or vanadium-bearing metamorphic host rocks.",
    "tamilContent": "மரகதம் என்பது பெரில் (Be3Al2Si6O18) கனிமத்தின் பச்சை நிற வகையாகும். பெரிலியம், அலுமினியம் சிலிக்கேட் படிகத்தில் குரோமியம் அல்லது வனேடியம் சேரும்போது இப்பச்சை நிறம் உருவாகிறது.",
    "scientificFacts": [
      "Chemical Formula: Be3Al2Si6O18 (Cyclosilicate); Mohs Hardness: 7.5–8.0.",
      "Crystal System: Hexagonal six-sided prismatic habit.",
      "Distinctive inclusions of fluids and host minerals are colloquially called 'jardin' (garden)."
    ],
    "interestingFacts": [
      "Beryl crystals are rare because beryllium in magma must encounter chromium-rich host rock—two elements normally separated in Earth's crust.",
      "Aquamarine is the iron-bearing blue variety of the same mineral species."
    ],
    "imagePath": "/assets/museum/natural-history/minerals/nh_mineral_emerald.webp",
    "thumbnailPath": "/assets/museum/natural-history/minerals/nh_mineral_emerald_thumb.webp",
    "imageDimensions": [
      845,
      1024
    ],
    "thumbnailDimensions": [
      422,
      512
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        58.88,
        3.05,
        -16.95
      ],
      "rotationY": 0,
      "width": 0.659,
      "height": 0.8
    },
    "linkedInfoBoards": [],
    "relatedExhibits": [
      "nh_mineral_ruby",
      "nh_mineral_sapphire",
      "nh_mineral_quartz"
    ],
    "keywords": [
      "emerald",
      "beryl",
      "gemstone",
      "mineral",
      "hexagonal",
      "silicate"
    ],
    "source": {
      "sourceName": "File:Beryl-Quartz-Emerald-Zambia-33mm 0885.jpg",
      "creator": "Robert M. Lavinsky",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ABeryl-Quartz-Emerald-Zambia-33mm_0885.jpg"
    },
    "optimizationStats": {
      "originalBytes": 214814,
      "fullWebPBytes": 51148,
      "thumbnailWebPBytes": 10322
    }
  },
  {
    "exhibitId": "nh_rock_granite",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "minerals-geology",
    "zoneName": "Zone 2: Mineral & Geological Collection",
    "category": "Igneous Rock",
    "title": "Alkalic Granite (Coarse-Grained Igneous Rock)",
    "tamilTitle": "கருங்கல் / கிரானைட் (தீப்பாறை)",
    "shortDescription": "Interlocking quartz, feldspar, and dark mafic grains cooled slowly underground.",
    "detailedDescription": "Granite is a felsic intrusive (plutonic) igneous rock formed when silica-rich magma cools slowly kilometers beneath Earth's surface. Slow cooling lets visible crystals of quartz, alkali feldspar, plagioclase, and biotite or hornblende grow into a dense interlocking mosaic.",
    "englishContent": "Granite is a felsic intrusive (plutonic) igneous rock formed when silica-rich magma cools slowly kilometers beneath Earth's surface. Slow cooling lets visible crystals of quartz, alkali feldspar, plagioclase, and biotite or hornblende grow into a dense interlocking mosaic.",
    "tamilContent": "கிரானைட் என்பது பூமியின் ஆழத்தில் மேக்மா மெதுவாகக் குளிர்ந்து உருவாகும் தீப்பாறை ஆகும். இதில் குவார்ட்ஸ், ஃபெல்ட்ஸ்பார் மற்றும் மைக்கா படிகங்கள் ஒன்றோடொன்று இறுக்கமாகப் பிணைந்துள்ளன.",
    "scientificFacts": [
      "Rock Class: Intrusive (plutonic) Igneous rock (20–60% quartz by volume).",
      "Rock vs. Mineral: Granite is a rock (an aggregate of multiple minerals), whereas quartz inside it is one mineral.",
      "Forms major batholiths in continental crust and Tamil Nadu's Pallava sculpture quarries (e.g., Mahabalipuram charnockite/granite)."
    ],
    "interestingFacts": [
      "Mahabalipuram shore temples and Chola structural temples were carved directly from South Indian granitic/charnockitic basement rocks.",
      "Coarse interlocking grains give granite high compressive strength and low porosity."
    ],
    "imagePath": "/assets/museum/natural-history/minerals/nh_rock_granite.webp",
    "thumbnailPath": "/assets/museum/natural-history/minerals/nh_rock_granite_thumb.webp",
    "imageDimensions": [
      1024,
      679
    ],
    "thumbnailDimensions": [
      512,
      340
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        47.06,
        3.45,
        -16.95
      ],
      "rotationY": 0,
      "width": 1.08,
      "height": 0.717
    },
    "linkedInfoBoards": [
      "info_board_rocks:2#1"
    ],
    "relatedExhibits": [
      "nh_rock_marble",
      "nh_chart_rock_cycle_01",
      "nh_mineral_quartz"
    ],
    "keywords": [
      "granite",
      "rock",
      "igneous",
      "difference between rock and mineral",
      "magma"
    ],
    "source": {
      "sourceName": "File:Alkalic granite (GeoDIL number - 22).jpg",
      "creator": "Dexter Perkins",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AAlkalic_granite_%28GeoDIL_number_-_22%29.jpg"
    },
    "optimizationStats": {
      "originalBytes": 334056,
      "fullWebPBytes": 168354,
      "thumbnailWebPBytes": 35516
    }
  },
  {
    "exhibitId": "nh_rock_marble",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "minerals-geology",
    "zoneName": "Zone 2: Mineral & Geological Collection",
    "category": "Metamorphic Rock",
    "title": "Marble Specimen (Metamorphic Carbonate Rock)",
    "tamilTitle": "பளிங்குக் கல் / மார்பிள் (உருமாறிய பாறை)",
    "shortDescription": "Recrystallized limestone transformed under crustal heat and pressure.",
    "detailedDescription": "Marble is a non-foliated metamorphic rock formed when limestone or dolostone undergoes intense regional or contact metamorphism. Calcite grains dissolve and recrystallize into larger interlocking equigranular crystals, erasing most original fossils while creating sugary texture.",
    "englishContent": "Marble is a non-foliated metamorphic rock formed when limestone or dolostone undergoes intense regional or contact metamorphism. Calcite grains dissolve and recrystallize into larger interlocking equigranular crystals, erasing most original fossils while creating sugary texture.",
    "tamilContent": "மார்பிள் (பளிங்குக் கல்) என்பது சுண்ணாம்புப் பாறை அதிக வெப்பம் மற்றும் அழுத்தத்திற்கு உள்ளாகும்போது கால்சைட் படிகங்கள் மறுபடிகமாதல் பெற்று உருவாகும் உருமாறிய பாறையாகும்.",
    "scientificFacts": [
      "Rock Class: Non-foliated Metamorphic rock (protolith: limestone / dolostone).",
      "Dominant Mineral: Recrystallized Calcite (CaCO3), Mohs Hardness ~3.0.",
      "Reacts vigorously with dilute hydrochloric acid by releasing CO2 gas."
    ],
    "interestingFacts": [
      "Soft Mohs 3 hardness makes marble vulnerable to acid rain weathering over centuries.",
      "Natural impurities such as iron oxide or clay create swirling veins in marble slabs."
    ],
    "imagePath": "/assets/museum/natural-history/minerals/nh_rock_marble.webp",
    "thumbnailPath": "/assets/museum/natural-history/minerals/nh_rock_marble_thumb.webp",
    "imageDimensions": [
      1024,
      750
    ],
    "thumbnailDimensions": [
      512,
      375
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        48.36,
        3.45,
        -16.95
      ],
      "rotationY": 0,
      "width": 1.08,
      "height": 0.791
    },
    "linkedInfoBoards": [],
    "relatedExhibits": [
      "nh_rock_granite",
      "nh_chart_rock_cycle_01",
      "nh_chart_water_cycle_01"
    ],
    "keywords": [
      "marble",
      "metamorphic",
      "rock",
      "limestone",
      "calcite",
      "rock cycle"
    ],
    "source": {
      "sourceName": "File:Brown marble (GeoDIL number - 508).jpg",
      "creator": "Nessa Eull",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ABrown_marble_%28GeoDIL_number_-_508%29.jpg"
    },
    "optimizationStats": {
      "originalBytes": 438523,
      "fullWebPBytes": 247528,
      "thumbnailWebPBytes": 51112
    }
  },
  {
    "exhibitId": "nh_wildlife_elephant",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "wildlife-biodiversity",
    "zoneName": "Zone 3: Wildlife & Biodiversity",
    "category": "Asian Megafauna",
    "title": "Indian Elephant (Elephas maximus indicus)",
    "tamilTitle": "இந்திய யானை (ஆசிய யானை)",
    "shortDescription": "Keystone forest herbivore photographed in Mudumalai Tiger Reserve, Tamil Nadu.",
    "detailedDescription": "The Indian elephant is the mainland subspecies of Asian elephant inhabiting moist deciduous and rainforest corridors across southern India (Nilgiri Biosphere Reserve), northeastern India, and Uttarakhand. Classified as Endangered by the IUCN due to habitat loss and corridor fragmentation.",
    "englishContent": "The Indian elephant is the mainland subspecies of Asian elephant inhabiting moist deciduous and rainforest corridors across southern India (Nilgiri Biosphere Reserve), northeastern India, and Uttarakhand. Classified as Endangered by the IUCN due to habitat loss and corridor fragmentation.",
    "tamilContent": "இந்திய யானை (எலிபாஸ் மேக்சிமஸ் இண்டிகஸ்) தமிழ்நாட்டின் நீலகிரி உயிர்க்கோளக் காப்பகம் மற்றும் முதுமலைக் காடுகளில் வாழும் முக்கியத் தாவர உண்ணி ஆகும். வாழ்விடச் சிதைவால் இது அழிந்துவரும் இனமாக (Endangered) வகைப்படுத்தப்பட்டுள்ளது.",
    "scientificFacts": [
      "Scientific Name: Elephas maximus indicus (Mainland Asian Elephant).",
      "IUCN Red List Status: Endangered (EN); CITES Appendix I; Wildlife Protection Act 1972 Schedule I.",
      "Habitat: Moist/dry deciduous forests, bamboo brakes, and riparian corridors of India."
    ],
    "interestingFacts": [
      "An elephant trunk contains over 40,000 muscle fascicles with remarkable tactile dexterity.",
      "Matriarchal herds disperse large tree seeds across tens of kilometres, acting as forest engineers."
    ],
    "imagePath": "/assets/museum/natural-history/wildlife/nh_wildlife_elephant.webp",
    "thumbnailPath": "/assets/museum/natural-history/wildlife/nh_wildlife_elephant_thumb.webp",
    "imageDimensions": [
      683,
      1024
    ],
    "thumbnailDimensions": [
      342,
      512
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        59.94,
        3.1,
        3.72
      ],
      "rotationY": -1.5707963267948966,
      "width": 0.641,
      "height": 0.96
    },
    "linkedInfoBoards": [
      "info_board_elephant:2#1"
    ],
    "relatedExhibits": [
      "nh_chart_biodiversity_01",
      "nh_wildlife_tiger",
      "nh_wildlife_macaque"
    ],
    "keywords": [
      "indian elephant",
      "endangered",
      "wildlife native to india",
      "mudumalai",
      "nilgiri"
    ],
    "source": {
      "sourceName": "File:Elephant Female and Calf Mudumalai Mar21 DSC01384.jpg",
      "creator": "Timothy A. Gonsalves",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AElephant_Female_and_Calf_Mudumalai_Mar21_DSC01384.jpg"
    },
    "optimizationStats": {
      "originalBytes": 893076,
      "fullWebPBytes": 237696,
      "thumbnailWebPBytes": 52604
    }
  },
  {
    "exhibitId": "nh_wildlife_tiger",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "wildlife-biodiversity",
    "zoneName": "Zone 3: Wildlife & Biodiversity",
    "category": "Apex Predator",
    "title": "Bengal Tiger (Panthera tigris tigris)",
    "tamilTitle": "வங்காளப் புலி (இந்திய தேசிய விலங்கு)",
    "shortDescription": "Apex terrestrial carnivore of Indian forests, wetlands, and Terai grasslands.",
    "detailedDescription": "The Bengal tiger is India's largest felid predator, regulating ungulate populations such as chital and sambar to preserve forest understory balance. India holds more than 70% of the world's wild tiger population across over 50 protected reserves.",
    "englishContent": "The Bengal tiger is India's largest felid predator, regulating ungulate populations such as chital and sambar to preserve forest understory balance. India holds more than 70% of the world's wild tiger population across over 50 protected reserves.",
    "tamilContent": "வங்காளப் புலி இந்தியாவின் தேசிய விலங்காகும். மான் போன்ற தாவர உண்ணிகளின் எண்ணிக்கையைச் சமநிலைப்படுத்தி காடுகளின் சூழலியலைப் பாதுகாக்கும் முதன்மை வேட்டை விலங்காகும்.",
    "scientificFacts": [
      "Scientific Name: Panthera tigris tigris (Bengal Tiger).",
      "IUCN Red List Status: Endangered (EN); protected under India's Project Tiger (launched 1973).",
      "Habitat: Dry & moist deciduous forests, Himalayan foothills, and Sundarbans mangroves."
    ],
    "interestingFacts": [
      "Every wild tiger has a unique black stripe pattern on both its fur and underlying skin.",
      "Apex predators act as umbrella species: conserving tiger landscapes shields hundreds of co-occurring plants and animals."
    ],
    "imagePath": "/assets/museum/natural-history/wildlife/nh_wildlife_tiger.webp",
    "thumbnailPath": "/assets/museum/natural-history/wildlife/nh_wildlife_tiger_thumb.webp",
    "imageDimensions": [
      1024,
      682
    ],
    "thumbnailDimensions": [
      512,
      341
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        59.94,
        1.88,
        3.72
      ],
      "rotationY": -1.5707963267948966,
      "width": 0.8,
      "height": 0.533
    },
    "linkedInfoBoards": [
      "info_board_tiger:2#1",
      "info_board_tiger_sk:2#1",
      "info_board_chital:2#1"
    ],
    "relatedExhibits": [
      "nh_chart_biodiversity_01",
      "nh_wildlife_elephant",
      "nh_wildlife_rhino"
    ],
    "keywords": [
      "bengal tiger",
      "wildlife native to india",
      "endangered",
      "panthera tigris",
      "apex predator"
    ],
    "source": {
      "sourceName": "File:Bengal tiger (Panthera tigris tigris), Bandhavgarh National Park.jpg",
      "creator": "Thomas Fuhrmann",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ABengal_tiger_%28Panthera_tigris_tigris%29%2C_Bandhavgarh_National_Park.jpg"
    },
    "optimizationStats": {
      "originalBytes": 506348,
      "fullWebPBytes": 290246,
      "thumbnailWebPBytes": 60256
    }
  },
  {
    "exhibitId": "nh_wildlife_peacock",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "wildlife-biodiversity",
    "zoneName": "Zone 3: Wildlife & Biodiversity",
    "category": "Indian Avifauna",
    "title": "Indian Peafowl / Peacock (Pavo cristatus)",
    "tamilTitle": "இந்திய மயில் (இந்தியாவின் தேசியப் பறவை)",
    "shortDescription": "Iridescent ground-dwelling pheasant native to the Indian subcontinent.",
    "detailedDescription": "The Indian peafowl is native across open forests, scrublands, and cultivated margins of India and Sri Lanka. Male birds raise an ornate upper-tail covert train displaying concentric eyespots (ocelli) during courtship displays driven by sexual selection.",
    "englishContent": "The Indian peafowl is native across open forests, scrublands, and cultivated margins of India and Sri Lanka. Male birds raise an ornate upper-tail covert train displaying concentric eyespots (ocelli) during courtship displays driven by sexual selection.",
    "tamilContent": "இந்திய மயில் (பாவோ கிறிஸ்டாட்டஸ்) தமிழ் இலக்கியத்திலும் இந்தியப் பண்பாட்டிலும் சிறப்பிடம் பெற்ற இந்தியாவின் தேசியப் பறவை ஆகும். இதன் நீல-பச்சை தோகை கண்கவர் நிறச் சிதறலால் ஒளிர்கிறது.",
    "scientificFacts": [
      "Scientific Name: Pavo cristatus (Family Phasianidae).",
      "IUCN Red List Status: Least Concern (LC); protected under Schedule I of India's Wildlife Protection Act.",
      "Structural Coloration: Feather barbules create blue and green hues via nanoscale keratin interference rather than pigment."
    ],
    "interestingFacts": [
      "The fanned train consists of elongated upper-tail covert feathers, not true tail rectrices, and is molted annually.",
      "In Sangam Tamil literature, peacocks (மயில்) are celebrated across the Kurinji mountain landscape."
    ],
    "imagePath": "/assets/museum/natural-history/wildlife/nh_wildlife_peacock.webp",
    "thumbnailPath": "/assets/museum/natural-history/wildlife/nh_wildlife_peacock_thumb.webp",
    "imageDimensions": [
      1024,
      680
    ],
    "thumbnailDimensions": [
      512,
      340
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        59.94,
        3.1,
        4.68
      ],
      "rotationY": -1.5707963267948966,
      "width": 0.8,
      "height": 0.531
    },
    "linkedInfoBoards": [
      "info_board_peacock:2#1",
      "info_board_parrot:2#1"
    ],
    "relatedExhibits": [
      "nh_chart_biodiversity_01",
      "nh_chart_natural_selection_01",
      "nh_wildlife_macaque"
    ],
    "keywords": [
      "indian peacock",
      "peafowl",
      "bird",
      "least concern",
      "wildlife native to india",
      "sexual selection"
    ],
    "source": {
      "sourceName": "File:Indian Peacock Plumage.jpg",
      "creator": "This Photograph was shot by Vidhya Narayanan.",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AIndian_Peacock_Plumage.jpg"
    },
    "optimizationStats": {
      "originalBytes": 653568,
      "fullWebPBytes": 375732,
      "thumbnailWebPBytes": 77362
    }
  },
  {
    "exhibitId": "nh_wildlife_rhino",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "wildlife-biodiversity",
    "zoneName": "Zone 3: Wildlife & Biodiversity",
    "category": "Indian Megafauna",
    "title": "Greater One-Horned Indian Rhinoceros (Rhinoceros unicornis)",
    "tamilTitle": "இந்திய ஒற்றைக் கொம்பு காண்டாமிருகம்",
    "shortDescription": "Armoured floodplain grazer native to the Brahmaputra and Terai grasslands.",
    "detailedDescription": "Recognizable by a single keratin horn and rivet-like dermal folds resembling armour plates, the Indian rhinoceros inhabits tall elephant-grass alluvial floodplains in Assam (especially Kaziranga National Park), West Bengal, and Nepal. Strict anti-poaching conservation recovered the population from fewer than 200 individuals in 1900 to over 4,000 today.",
    "englishContent": "Recognizable by a single keratin horn and rivet-like dermal folds resembling armour plates, the Indian rhinoceros inhabits tall elephant-grass alluvial floodplains in Assam (especially Kaziranga National Park), West Bengal, and Nepal. Strict anti-poaching conservation recovered the population from fewer than 200 individuals in 1900 to over 4,000 today.",
    "tamilContent": "இந்திய ஒற்றைக் கொம்பு காண்டாமிருகம் அசாம் மாநிலத்தின் காசிரங்கா புல்வெளிகள் மற்றும் சதுப்புநிலங்களில் வாழ்கிறது. கவசம் போன்ற தோல் மடிப்புகளும் ஒரே கொம்பும் இதன் தனித்துவ அடையாளம் ஆகும்.",
    "scientificFacts": [
      "Scientific Name: Rhinoceros unicornis.",
      "IUCN Red List Status: Vulnerable (VU).",
      "Horn composition: Compacted fibrous keratin (same protein as hair and nails, not bone)."
    ],
    "interestingFacts": [
      "Despite weighing over 2,000 kg, Indian rhinos are skilled swimmers capable of foraging on submerged aquatic plants.",
      "Kaziranga National Park in Assam shelters the single largest wild population on Earth."
    ],
    "imagePath": "/assets/museum/natural-history/wildlife/nh_wildlife_rhino.webp",
    "thumbnailPath": "/assets/museum/natural-history/wildlife/nh_wildlife_rhino_thumb.webp",
    "imageDimensions": [
      1024,
      682
    ],
    "thumbnailDimensions": [
      512,
      341
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        59.94,
        1.88,
        4.68
      ],
      "rotationY": -1.5707963267948966,
      "width": 0.8,
      "height": 0.533
    },
    "linkedInfoBoards": [],
    "relatedExhibits": [
      "nh_chart_biodiversity_01",
      "nh_wildlife_elephant",
      "nh_wildlife_tiger"
    ],
    "keywords": [
      "indian rhinoceros",
      "rhino",
      "vulnerable",
      "kaziranga",
      "wildlife native to india"
    ],
    "source": {
      "sourceName": "File:Indian rhinoceros in Kaziranga National Park March 2025 by Tisha Mukherjee 01.jpg",
      "creator": "Tisha Mukherjee",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AIndian_rhinoceros_in_Kaziranga_National_Park_March_2025_by_Tisha_Mukherjee_01.jpg"
    },
    "optimizationStats": {
      "originalBytes": 455544,
      "fullWebPBytes": 256710,
      "thumbnailWebPBytes": 53812
    }
  },
  {
    "exhibitId": "nh_wildlife_macaque",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "wildlife-biodiversity",
    "zoneName": "Zone 3: Wildlife & Biodiversity",
    "category": "Endemic Primate",
    "title": "Lion-Tailed Macaque (Macaca silenus)",
    "tamilTitle": "சிங்கவால் குரங்கு (மேற்குத் தொடர்ச்சி மலை இனம்)",
    "shortDescription": "Shy canopy-dwelling primate strictly endemic to Tamil Nadu, Kerala, and Karnataka rainforests.",
    "detailedDescription": "Distinguished by a dramatic silver-white facial mane surrounding glossy black fur and a tufted tail tip, the lion-tailed macaque lives exclusively in fragmented evergreen tropical rainforests of the Western Ghats, including Anamalai (Valparai) and Kalakkad Mundanthurai in Tamil Nadu.",
    "englishContent": "Distinguished by a dramatic silver-white facial mane surrounding glossy black fur and a tufted tail tip, the lion-tailed macaque lives exclusively in fragmented evergreen tropical rainforests of the Western Ghats, including Anamalai (Valparai) and Kalakkad Mundanthurai in Tamil Nadu.",
    "tamilContent": "சிங்கவால் குரங்கு தமிழ்நாடு, கேரளா மற்றும் கர்நாடகாவின் மேற்குத் தொடர்ச்சி மலைப் பசுமைமாறாக் காடுகளில் மட்டுமே வாழும் அரிய உயிரினம் ஆகும்.",
    "scientificFacts": [
      "Scientific Name: Macaca silenus (Endemic to the Western Ghats biodiversity hotspot).",
      "IUCN Red List Status: Endangered (EN) — estimated wild population ~2,500–4,000 mature individuals.",
      "Diet: Obligate rainforest frugivore & insectivore feeding high in undisturbed upper canopies."
    ],
    "interestingFacts": [
      "Artificial canopy bridges installed across Valparai tea-estate roads help troops cross safely above traffic.",
      "It avoids human crops far more strictly than generalist bonnet or rhesus macaques."
    ],
    "imagePath": "/assets/museum/natural-history/wildlife/nh_wildlife_macaque.webp",
    "thumbnailPath": "/assets/museum/natural-history/wildlife/nh_wildlife_macaque_thumb.webp",
    "imageDimensions": [
      675,
      1024
    ],
    "thumbnailDimensions": [
      337,
      512
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        59.94,
        3.1,
        5.64
      ],
      "rotationY": -1.5707963267948966,
      "width": 0.632,
      "height": 0.96
    },
    "linkedInfoBoards": [],
    "relatedExhibits": [
      "nh_chart_biodiversity_01",
      "nh_wildlife_elephant",
      "nh_wildlife_peacock"
    ],
    "keywords": [
      "lion-tailed macaque",
      "endemic",
      "western ghats",
      "tamil nadu",
      "endangered",
      "anamalai"
    ],
    "source": {
      "sourceName": "File:Lion-tailed macaque (Macaca silenus) in tree.jpg",
      "creator": "Shino jacob koottanad",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ALion-tailed_macaque_%28Macaca_silenus%29_in_tree.jpg"
    },
    "optimizationStats": {
      "originalBytes": 400583,
      "fullWebPBytes": 61888,
      "thumbnailWebPBytes": 16912
    }
  },
  {
    "exhibitId": "nh_wildlife_gharial",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "wildlife-biodiversity",
    "zoneName": "Zone 3: Wildlife & Biodiversity",
    "category": "Freshwater Reptile",
    "title": "Indian Gharial (Gavialis gangeticus)",
    "tamilTitle": "இந்திய கரியால் முதலை (மீன் தின்னி முதலை)",
    "shortDescription": "Slender-snouted fish-eating crocodilian native to northern Indian river basins.",
    "detailedDescription": "The gharial is one of the longest living crocodilians and specializes almost exclusively on freshwater fish, using over 100 interlocking needle-like teeth along its narrow snout. River damming, sand mining, and fishing nets have reduced wild populations dramatically.",
    "englishContent": "The gharial is one of the longest living crocodilians and specializes almost exclusively on freshwater fish, using over 100 interlocking needle-like teeth along its narrow snout. River damming, sand mining, and fishing nets have reduced wild populations dramatically.",
    "tamilContent": "இந்திய கரியால் முதலை என்பது நீண்ட மெல்லிய மூக்குடன் கூடிய, மீன்களை மட்டுமே உண்ணும் நன்னீர் முதலை இனம் ஆகும். இது மிகவும் அழிவு நிலையில் (Critically Endangered) உள்ளது.",
    "scientificFacts": [
      "Scientific Name: Gavialis gangeticus.",
      "IUCN Red List Status: Critically Endangered (CR).",
      "Key Refuge: National Chambal Sanctuary across Madhya Pradesh, Rajasthan & Uttar Pradesh."
    ],
    "interestingFacts": [
      "Adult males grow a bulbous nasal boss (ghara) resembling a traditional clay pot, used to amplify vocalizations.",
      "Unlike broad-snouted mugger crocodiles, gharials rarely walk long distances on land and depend on undisturbed sandbanks for nesting."
    ],
    "imagePath": "/assets/museum/natural-history/wildlife/nh_wildlife_gharial.webp",
    "thumbnailPath": "/assets/museum/natural-history/wildlife/nh_wildlife_gharial_thumb.webp",
    "imageDimensions": [
      1024,
      635
    ],
    "thumbnailDimensions": [
      512,
      318
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        59.94,
        1.88,
        5.64
      ],
      "rotationY": -1.5707963267948966,
      "width": 0.8,
      "height": 0.497
    },
    "linkedInfoBoards": [
      "info_board_gharial:2#1",
      "info_board_cobra:2#1",
      "info_board_tortoise:2#1",
      "info_board_dolphin:2#1",
      "info_board_fish:2#1",
      "info_board_coral:2#1"
    ],
    "relatedExhibits": [
      "nh_chart_biodiversity_01",
      "nh_chart_classification_01",
      "nh_wildlife_tiger"
    ],
    "keywords": [
      "gharial",
      "critically endangered",
      "reptile",
      "wildlife native to india",
      "chambal"
    ],
    "source": {
      "sourceName": "File:Indian Gharial.jpg",
      "creator": "Ad031259",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AIndian_Gharial.jpg"
    },
    "optimizationStats": {
      "originalBytes": 346714,
      "fullWebPBytes": 172728,
      "thumbnailWebPBytes": 21740
    }
  },
  {
    "exhibitId": "nh_chart_biodiversity_01",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "wildlife-biodiversity",
    "zoneName": "Zone 3: Wildlife & Biodiversity",
    "category": "Conservation Panel",
    "title": "Biodiversity Hotspots & IUCN Conservation in India",
    "tamilTitle": "இந்திய உயிர்ப்பன்முகத்தன்மை & பாதுகாப்பு நிலை",
    "shortDescription": "Summary of India's 4 biodiversity hotspots and verified IUCN Red List species statuses.",
    "detailedDescription": "India encompasses four globally recognized biodiversity hotspots—the Western Ghats, Himalaya, Indo-Burma, and Sundaland (Nicobar Islands). Species become endangered when specialized forest, river, or grassland habitats shrink, corridors are severed, or human-wildlife conflict and illegal trade intensify.",
    "englishContent": "India encompasses four globally recognized biodiversity hotspots—the Western Ghats, Himalaya, Indo-Burma, and Sundaland (Nicobar Islands). Species become endangered when specialized forest, river, or grassland habitats shrink, corridors are severed, or human-wildlife conflict and illegal trade intensify.",
    "tamilContent": "இந்தியாவில் மேற்குத் தொடர்ச்சி மலைகள், இமயமலை, இந்தோ-பர்மா மற்றும் சுந்தர்லாந்து ஆகிய 4 உலகளாவிய உயிர்ப்பன்முகத்தன்மை மையங்கள் உள்ளன. வாழ்விட இழப்பால் பல அரிய உயிரினங்கள் அழிவின் விளிம்பில் உள்ளன.",
    "scientificFacts": [
      "Why are species endangered? Habitat fragmentation, wetland/river alteration, climate stress, and historical poaching.",
      "Verified IUCN Categories shown: Gharial (CR), Lion-tailed Macaque (EN), Bengal Tiger (EN), Indian Elephant (EN), Indian Rhinoceros (VU), Indian Peafowl (LC).",
      "In-situ protected networks (National Parks & Tiger Reserves) safeguard interconnected breeding populations."
    ],
    "interestingFacts": [
      "Tamil Nadu's Western Ghats alone harbor hundreds of endemic amphibians, freshwater fish, and flowering plants found nowhere else on Earth.",
      "Corridor conservation bridges link isolated fragments for elephants and canopy primates."
    ],
    "imagePath": "/assets/museum/natural-history/wildlife/nh_chart_biodiversity_01.webp",
    "thumbnailPath": "/assets/museum/natural-history/wildlife/nh_chart_biodiversity_01_thumb.webp",
    "imageDimensions": [
      698,
      1024
    ],
    "thumbnailDimensions": [
      349,
      512
    ],
    "mount": {
      "type": "existing-panel",
      "existingMeshName": "wq_panel_hotspots_E_2.6_3.0#1"
    },
    "linkedInfoBoards": [],
    "relatedExhibits": [
      "nh_wildlife_macaque",
      "nh_wildlife_gharial",
      "nh_wildlife_elephant",
      "nh_wildlife_tiger"
    ],
    "keywords": [
      "why are some species endangered",
      "iucn",
      "biodiversity",
      "hotspots",
      "conservation",
      "india"
    ],
    "source": {
      "sourceName": "Original IUCN Red List & Wildlife Institute of India synthesis panel",
      "creator": "Virtual Museum Curatorial & Visualization Team (IUCN Red List Data)",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "sourceUrl": "https://www.iucnredlist.org/"
    },
    "optimizationStats": {
      "originalBytes": 216510,
      "fullWebPBytes": 72170,
      "thumbnailWebPBytes": 21018
    }
  },
  {
    "exhibitId": "nh_chart_classification_01",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "evolution-diversity",
    "zoneName": "Zone 4: Evolution & Biological Diversity",
    "category": "Taxonomy Chart",
    "title": "Classification of Living Organisms: Vertebrates & Invertebrates",
    "tamilTitle": "உயிரினங்களின் வகைப்பாடு — முதுகெலும்பிகள் & முதுகெலும்பற்றவை",
    "shortDescription": "Comparative overview of the five vertebrate classes and major invertebrate phyla.",
    "detailedDescription": "Animal life divides into invertebrates (~97% of described animal species, including insects, mollusks, crustaceans, and corals) and vertebrates (Phylum Chordata) sharing an internal backbone. Vertebrates span five classical groupings: fishes, amphibians, reptiles, birds, and mammals.",
    "englishContent": "Animal life divides into invertebrates (~97% of described animal species, including insects, mollusks, crustaceans, and corals) and vertebrates (Phylum Chordata) sharing an internal backbone. Vertebrates span five classical groupings: fishes, amphibians, reptiles, birds, and mammals.",
    "tamilContent": "உயிரின உலகம் முதுகெலும்பற்றவை (சுமார் 97% விலங்கினங்கள்) மற்றும் முதுகெலும்பிகள் (மீன், இருவாழ்விகள், ஊர்வன, பறவைகள், பாலூட்டிகள்) என வகைப்படுத்தப்படுகிறது.",
    "scientificFacts": [
      "Vertebrates: Fishes (gills/fins), Amphibians (moist skin/metamorphosis), Reptiles (dry scales/amniotic eggs), Birds (feathers/endothermy), Mammals (hair/mammary glands).",
      "Invertebrates lack a bony vertebral column (e.g., Arthropoda, Mollusca, Cnidaria, Annelida).",
      "Modern cladistics groups birds within Archosauria/Dinosauria based on skeletal and genetic evidence."
    ],
    "interestingFacts": [
      "There are over one million described insect species alone, outnumbering all vertebrate species combined by ~15 to 1.",
      "Paired vertebrate skulls inside the adjacent display show shared jaw and braincase homology across lineages."
    ],
    "imagePath": "/assets/museum/natural-history/evolution/nh_chart_classification_01.webp",
    "thumbnailPath": "/assets/museum/natural-history/evolution/nh_chart_classification_01_thumb.webp",
    "imageDimensions": [
      724,
      1024
    ],
    "thumbnailDimensions": [
      362,
      512
    ],
    "mount": {
      "type": "existing-panel",
      "existingMeshName": "wq_panel_evolution_S_5.2_3.0#1"
    },
    "linkedInfoBoards": [],
    "relatedExhibits": [
      "nh_evo_butterflies",
      "nh_chart_natural_selection_01",
      "nh_fossil_trilobite"
    ],
    "keywords": [
      "classification",
      "vertebrates",
      "invertebrates",
      "mammals",
      "birds",
      "reptiles",
      "amphibians",
      "fish"
    ],
    "source": {
      "sourceName": "Original phylogenetic taxonomy comparison chart",
      "creator": "Virtual Museum Curatorial & Visualization Team",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "sourceUrl": "https://www.nhm.ac.uk/"
    },
    "optimizationStats": {
      "originalBytes": 219684,
      "fullWebPBytes": 73228,
      "thumbnailWebPBytes": 20066
    }
  },
  {
    "exhibitId": "nh_chart_natural_selection_01",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "evolution-diversity",
    "zoneName": "Zone 4: Evolution & Biological Diversity",
    "category": "Evolutionary Biology",
    "title": "Evolutionary Timeline, Adaptation & Natural Selection",
    "tamilTitle": "இயற்கைத் தேர்வு மற்றும் தகவமைப்பு பரிணாமம்",
    "shortDescription": "How heritable variation, selection pressure, and adaptation drive evolutionary change.",
    "detailedDescription": "Natural selection occurs when organisms possess heritable variations that improve survival and reproduction under local environmental pressures. Across generations, advantageous alleles become more frequent in a population, producing specialized adaptations and branching speciation.",
    "englishContent": "Natural selection occurs when organisms possess heritable variations that improve survival and reproduction under local environmental pressures. Across generations, advantageous alleles become more frequent in a population, producing specialized adaptations and branching speciation.",
    "tamilContent": "சுற்றுச்சூழலுக்கு ஏற்ப மாறுபட்ட பாரம்பரியப் பண்புகளைக் கொண்ட உயிரினங்கள் பிழைத்து இனப்பெருக்கம் செய்வதால் தலைமுறை தலைமுறையாக இயற்கைத் தேர்வு மூலம் புதிய தகவமைப்புகள் உருவாகின்றன.",
    "scientificFacts": [
      "Three conditions for Natural Selection: Phenotypic variation, differential fitness, and heritability.",
      "Adaptive radiation: Single ancestral species diverges rapidly to fill multiple ecological niches.",
      "Supported independently by fossil sequences, comparative anatomy (homologous bones), and DNA sequencing."
    ],
    "interestingFacts": [
      "Antibiotic resistance in bacteria is observable natural selection occurring over days and months.",
      "The forelimb of a bat, whale flipper, and human arm share the exact same five-bone pentadactyl plan."
    ],
    "imagePath": "/assets/museum/natural-history/evolution/nh_chart_natural_selection_01.webp",
    "thumbnailPath": "/assets/museum/natural-history/evolution/nh_chart_natural_selection_01_thumb.webp",
    "imageDimensions": [
      698,
      1024
    ],
    "thumbnailDimensions": [
      349,
      512
    ],
    "mount": {
      "type": "existing-panel",
      "existingMeshName": "wq_panel_evolution_E_-2.6_3.0#1"
    },
    "linkedInfoBoards": [],
    "relatedExhibits": [
      "nh_evo_darwins_finches",
      "nh_chart_classification_01",
      "nh_chart_geotime_01"
    ],
    "keywords": [
      "how does natural selection work",
      "natural selection",
      "adaptation",
      "evolution",
      "darwin",
      "timeline"
    ],
    "source": {
      "sourceName": "Original evolutionary biology & selection flow diagram",
      "creator": "Virtual Museum Curatorial & Visualization Team",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "sourceUrl": "https://evolution.berkeley.edu/"
    },
    "optimizationStats": {
      "originalBytes": 195858,
      "fullWebPBytes": 65286,
      "thumbnailWebPBytes": 18858
    }
  },
  {
    "exhibitId": "nh_evo_darwins_finches",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "evolution-diversity",
    "zoneName": "Zone 4: Evolution & Biological Diversity",
    "category": "Natural Selection Plate",
    "title": "Adaptive Radiation: Darwin's Finches (John Gould Plate)",
    "tamilTitle": "டார்வின் சிட்டுக்குருவிகளின் அலகு தகவமைப்பு",
    "shortDescription": "Historic 1845 ornithological plate illustrating divergent beak evolution across island niches.",
    "detailedDescription": "Collected during HMS Beagle's 1835 Galapagos expedition and illustrated by ornithologist John Gould, these finch species descended from a shared mainland ancestor. Different islands favored stout seed-crushing beaks, pointed insect-picking bills, or slender cactus-probing shapes.",
    "englishContent": "Collected during HMS Beagle's 1835 Galapagos expedition and illustrated by ornithologist John Gould, these finch species descended from a shared mainland ancestor. Different islands favored stout seed-crushing beaks, pointed insect-picking bills, or slender cactus-probing shapes.",
    "tamilContent": "கலாபகஸ் தீவுகளில் காணப்படும் டார்வின் சிட்டுக்குருவிகள் ஒரே மூதாதையிலிருந்து பிரிந்து, விதை உடைப்பு மற்றும் பூச்சிப் பிடித்தல் போன்ற உணவு முறைகளுக்கேற்ப வெவ்வேறு அலகு வடிவங்களைப் பெற்றன.",
    "scientificFacts": [
      "Artwork Origin: John Gould (1845), Voyage of the Beagle, Public Domain lithograph.",
      "Mechanism: Divergent natural selection acting on craniofacial gene expression (e.g., Bmp4, ALX1).",
      "Rapid beak shifts were later measured in real time during El Nino droughts by Peter & Rosemary Grant."
    ],
    "interestingFacts": [
      "Darwin initially thought the birds belonged to completely unrelated avian families until John Gould identified all as closely related finches.",
      "Modern genomics mapped ALX1 gene variants linking beak bluntness vs. sharpness across finch species."
    ],
    "imagePath": "/assets/museum/natural-history/evolution/nh_evo_darwins_finches.webp",
    "thumbnailPath": "/assets/museum/natural-history/evolution/nh_evo_darwins_finches_thumb.webp",
    "imageDimensions": [
      1024,
      773
    ],
    "thumbnailDimensions": [
      512,
      386
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        46.02,
        3.55,
        3.52
      ],
      "rotationY": 1.5707963267948966,
      "width": 1.18,
      "height": 0.89
    },
    "linkedInfoBoards": [
      "info_board_dna:2#1",
      "info_board_skulls:2#1"
    ],
    "relatedExhibits": [
      "nh_chart_natural_selection_01",
      "nh_chart_classification_01",
      "nh_evo_butterflies"
    ],
    "keywords": [
      "darwins finches",
      "adaptation",
      "natural selection",
      "gould",
      "beak evolution"
    ],
    "source": {
      "sourceName": "File:Darwin's finches by Gould.jpg",
      "creator": "John Gould (14.Sep.1804 - 3.Feb.1881)",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ADarwin%27s_finches_by_Gould.jpg"
    },
    "optimizationStats": {
      "originalBytes": 239270,
      "fullWebPBytes": 128878,
      "thumbnailWebPBytes": 32088
    }
  },
  {
    "exhibitId": "nh_evo_butterflies",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "evolution-diversity",
    "zoneName": "Zone 4: Evolution & Biological Diversity",
    "category": "Invertebrate Adaptation",
    "title": "Common Banded Peacock Butterfly (Papilio crino)",
    "tamilTitle": "மயில் வண்ணத்துப்பூச்சி — முதுகெலும்பற்றவை தகவமைப்பு",
    "shortDescription": "Native South Indian swallowtail butterfly displaying camouflage and iridescent wing scales.",
    "detailedDescription": "Native to Peninsular India and Sri Lanka, Papilio crino demonstrates dual survival adaptations: its upper wings flash structural emerald-green scales to confuse predators in flight, while its dull mottled underside (shown here) camouflages seamlessly against bark and leaf litter when resting.",
    "englishContent": "Native to Peninsular India and Sri Lanka, Papilio crino demonstrates dual survival adaptations: its upper wings flash structural emerald-green scales to confuse predators in flight, while its dull mottled underside (shown here) camouflages seamlessly against bark and leaf litter when resting.",
    "tamilContent": "தென்னிந்தியாவில் வாழும் பாப்பிலியோ கிரினோ வண்ணத்துப்பூச்சி பறக்கும்போது ஒளிரும் பச்சை நிறத்தையும், அமரும்போது இலை மற்றும் மரப்பட்டை போல் மறைந்துகொள்ளும் உருமறைப்பு தகவமைப்பையும் கொண்டுள்ளது.",
    "scientificFacts": [
      "Scientific Name: Papilio crino (Phylum Arthropoda, Class Insecta, Order Lepidoptera).",
      "Native Range: South India (including Tamil Nadu deciduous & scrub forests) and Sri Lanka.",
      "Larval Host Plant: Chloroxylon swietenia (East Indian satinwood)."
    ],
    "interestingFacts": [
      "Invertebrates make up roughly 97% of all described animal species on Earth.",
      "Its emerald dorsal band results from microscopic bowl-shaped chitin scales reflecting blue and yellow light simultaneously."
    ],
    "imagePath": "/assets/museum/natural-history/evolution/nh_evo_butterflies.webp",
    "thumbnailPath": "/assets/museum/natural-history/evolution/nh_evo_butterflies_thumb.webp",
    "imageDimensions": [
      1024,
      682
    ],
    "thumbnailDimensions": [
      512,
      341
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        46.02,
        3.55,
        5.05
      ],
      "rotationY": 1.5707963267948966,
      "width": 1.18,
      "height": 0.786
    },
    "linkedInfoBoards": [
      "info_board_butterflies:2#1"
    ],
    "relatedExhibits": [
      "nh_chart_classification_01",
      "nh_evo_darwins_finches",
      "nh_fossil_trilobite"
    ],
    "keywords": [
      "butterfly",
      "invertebrate",
      "adaptation",
      "camouflage",
      "papilio crino",
      "india"
    ],
    "source": {
      "sourceName": "File:Common banded peacock (Papilio crino) underside.jpg",
      "creator": "Charles J. Sharp",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ACommon_banded_peacock_%28Papilio_crino%29_underside.jpg"
    },
    "optimizationStats": {
      "originalBytes": 312804,
      "fullWebPBytes": 156018,
      "thumbnailWebPBytes": 38076
    }
  },
  {
    "exhibitId": "nh_chart_tectonics_volcano_01",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "earth-processes",
    "zoneName": "Zone 5: Earth & Natural Processes",
    "category": "Geodynamics Diagram",
    "title": "Plate Tectonics, Volcanoes & Earthquakes",
    "tamilTitle": "புவியியல் தட்டுகள், எரிமலைகள் மற்றும் நிலநடுக்கம்",
    "shortDescription": "Cross-sectional diagram showing subduction, magma generation, and seismic rupture.",
    "detailedDescription": "Earth's rigid outer shell (lithosphere) breaks into slow-moving tectonic plates riding atop ductile asthenosphere convection. Where oceanic crust subducts beneath continents, water-induced mantle melting feeds volcanic arcs while locked plate friction triggers earthquakes.",
    "englishContent": "Earth's rigid outer shell (lithosphere) breaks into slow-moving tectonic plates riding atop ductile asthenosphere convection. Where oceanic crust subducts beneath continents, water-induced mantle melting feeds volcanic arcs while locked plate friction triggers earthquakes.",
    "tamilContent": "புவியின் மேலோடு பல நகரும் தட்டுகளால் ஆனது. கடல்தட்டு கண்டத்தட்டின் கீழ் இறங்கும் பகுதிகளில் எரிமலைக் குழம்பும், பாறை அழுத்த முறிவால் நிலநடுக்கமும் உருவாகின்றன.",
    "scientificFacts": [
      "Plate Speeds: ~1–10 cm per year driven by slab pull and mantle convection.",
      "Earth's Layers: Crust, Mantle, Liquid Iron-Nickel Outer Core, Solid Inner Core.",
      "India's Himalayan mountain belt formed via continental collision between the Indian and Eurasian Plates."
    ],
    "interestingFacts": [
      "The Indian tectonic plate travels northward at ~4–5 cm per year—roughly the rate human fingernails grow.",
      "Submerged seamounts and mid-ocean ridges account for most volcanic output on Earth."
    ],
    "imagePath": "/assets/museum/natural-history/earth-science/nh_chart_tectonics_volcano_01.webp",
    "thumbnailPath": "/assets/museum/natural-history/earth-science/nh_chart_tectonics_volcano_01_thumb.webp",
    "imageDimensions": [
      724,
      1024
    ],
    "thumbnailDimensions": [
      362,
      512
    ],
    "mount": {
      "type": "existing-panel",
      "existingMeshName": "wq_panel_hotspots_S_-5.2_3.0#1"
    },
    "linkedInfoBoards": [],
    "relatedExhibits": [
      "nh_earth_volcano",
      "nh_earth_plate_tectonics",
      "nh_chart_rock_cycle_01"
    ],
    "keywords": [
      "plate tectonics",
      "volcano formation",
      "earthquakes",
      "subduction",
      "mantle",
      "earth layers"
    ],
    "source": {
      "sourceName": "Original cross-section tectonics, volcanism & seismology diagram",
      "creator": "Virtual Museum Curatorial & Visualization Team",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "sourceUrl": "https://www.usgs.gov/programs/earthquake-hazards"
    },
    "optimizationStats": {
      "originalBytes": 171306,
      "fullWebPBytes": 57102,
      "thumbnailWebPBytes": 16146
    }
  },
  {
    "exhibitId": "nh_earth_volcano",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "earth-processes",
    "zoneName": "Zone 5: Earth & Natural Processes",
    "category": "Volcanology Specimen",
    "title": "Active Stratovolcano Eruption (Mount Etna, 2007)",
    "tamilTitle": "எரிமலை வெடிப்பு மற்றும் லாவா பாய்ச்சல் (மவுண்ட் எட்னா)",
    "shortDescription": "Incandescent lava fountains and pyroclastic plume erupting from a stratovolcano vent.",
    "detailedDescription": "Volcanoes act as thermal vents where molten magma, dissolved volatiles (water vapor, CO2, SO2), and fractured rock reach Earth's surface. Viscosity and gas content govern eruption style—from fluid basaltic lava flows to towering ash columns.",
    "englishContent": "Volcanoes act as thermal vents where molten magma, dissolved volatiles (water vapor, CO2, SO2), and fractured rock reach Earth's surface. Viscosity and gas content govern eruption style—from fluid basaltic lava flows to towering ash columns.",
    "tamilContent": "புவியின் ஆழத்தில் உருவான உருகிய பாறைக் குழம்பு (மேக்மா) வாயு அழுத்தத்தால் மேற்பரப்பில் வெடித்து வெளிப்படும்போது எரிமலை உருவாகிறது.",
    "scientificFacts": [
      "Magma underground → Lava once erupted onto Earth's surface.",
      "Deccan Traps in western India preserve one of Earth's largest ancient flood-basalt volcanic provinces (~66 Ma).",
      "Barren Island in the Andaman Sea is India's only confirmed active volcano."
    ],
    "interestingFacts": [
      "Volcanic ash soils weather rapidly into highly fertile agricultural minerals rich in potassium and phosphorus.",
      "Cooled volcanic basalt frequently fractures into geometric hexagonal columns."
    ],
    "imagePath": "/assets/museum/natural-history/earth-science/nh_earth_volcano.webp",
    "thumbnailPath": "/assets/museum/natural-history/earth-science/nh_earth_volcano_thumb.webp",
    "imageDimensions": [
      1024,
      757
    ],
    "thumbnailDimensions": [
      512,
      378
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        47.06,
        3.45,
        6.95
      ],
      "rotationY": 3.141592653589793,
      "width": 1.08,
      "height": 0.797
    },
    "linkedInfoBoards": [
      "info_board_earth:2#1"
    ],
    "relatedExhibits": [
      "nh_chart_tectonics_volcano_01",
      "nh_chart_rock_cycle_01",
      "nh_earth_plate_tectonics"
    ],
    "keywords": [
      "volcano",
      "volcano formation",
      "lava",
      "magma",
      "eruption",
      "deccan traps"
    ],
    "source": {
      "sourceName": "File:Etna - Paroxysm at South East Crater, 4th september 2007.JPG",
      "creator": "Bdsklo",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AEtna_-_Paroxysm_at_South_East_Crater%2C_4th_september_2007.JPG"
    },
    "optimizationStats": {
      "originalBytes": 150977,
      "fullWebPBytes": 42152,
      "thumbnailWebPBytes": 4398
    }
  },
  {
    "exhibitId": "nh_earth_plate_tectonics",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "earth-processes",
    "zoneName": "Zone 5: Earth & Natural Processes",
    "category": "Global Tectonic Map",
    "title": "Major Tectonic Plates & Global Boundaries (USGS)",
    "tamilTitle": "உலகப் புவியியல் தட்டுகள் வரைபடம்",
    "shortDescription": "USGS global map outlining major lithospheric plates and convergent, divergent, and transform boundaries.",
    "detailedDescription": "Published by the United States Geological Survey (Public Domain), this plate map shows Earth's major plates—Pacific, Eurasian, Indo-Australian, African, North & South American, and Antarctic—and the active red boundaries where volcanoes and earthquakes cluster.",
    "englishContent": "Published by the United States Geological Survey (Public Domain), this plate map shows Earth's major plates—Pacific, Eurasian, Indo-Australian, African, North & South American, and Antarctic—and the active red boundaries where volcanoes and earthquakes cluster.",
    "tamilContent": "இந்த வரைபடம் பூமியின் முக்கியப் புவியியல் தட்டுகளையும், நிலநடுக்கம் மற்றும் எரிமலைகள் அதிகம் நிகழும் தட்டு எல்லைப் பகுதிகளையும் காட்டுகிறது.",
    "scientificFacts": [
      "Three boundary types: Divergent (pulling apart), Convergent (colliding/subducting), Transform (sliding horizontally).",
      "Himalayas mark active convergence between the Indian and Eurasian plates.",
      "Source: USGS Public Domain educational cartography."
    ],
    "interestingFacts": [
      "Over ~200 million years ago, India formed part of southern supercontinent Gondwana alongside Africa, Antarctica, and Australia.",
      "Global Positioning System (GPS) networks measure continental drift down to millimetres per year."
    ],
    "imagePath": "/assets/museum/natural-history/earth-science/nh_earth_plate_tectonics.webp",
    "thumbnailPath": "/assets/museum/natural-history/earth-science/nh_earth_plate_tectonics_thumb.webp",
    "imageDimensions": [
      1024,
      699
    ],
    "thumbnailDimensions": [
      512,
      350
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        48.36,
        3.45,
        6.95
      ],
      "rotationY": 3.141592653589793,
      "width": 1.08,
      "height": 0.738
    },
    "linkedInfoBoards": [],
    "relatedExhibits": [
      "nh_chart_tectonics_volcano_01",
      "nh_earth_volcano",
      "nh_fossil_dinosaur"
    ],
    "keywords": [
      "plate tectonics",
      "map",
      "usgs",
      "earthquakes",
      "boundaries",
      "gondwana"
    ],
    "source": {
      "sourceName": "File:Plates tect2 en.svg",
      "creator": "Map:USGS\nDescription:Scott Nash",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File%3APlates_tect2_en.svg"
    },
    "optimizationStats": {
      "originalBytes": 387239,
      "fullWebPBytes": 81922,
      "thumbnailWebPBytes": 26004
    }
  },
  {
    "exhibitId": "nh_chart_rock_cycle_01",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "earth-processes",
    "zoneName": "Zone 5: Earth & Natural Processes",
    "category": "Geological Diagram",
    "title": "The Rock Cycle & Rock vs. Mineral Comparison",
    "tamilTitle": "பாறைச் சுழற்சி: தீப்பாறை, படிவுப்பாறை & உருமாறிய பாறைகள்",
    "shortDescription": "Continuous recycling between igneous, sedimentary, and metamorphic rock classes.",
    "detailedDescription": "Earth's crust continuously transforms matter between three rock families. Cooling magma forms igneous rock; weathering and burial cement grains into sedimentary rock; deep heat and pressure recrystallize minerals into metamorphic rock without melting, before subduction restarts melting.",
    "englishContent": "Earth's crust continuously transforms matter between three rock families. Cooling magma forms igneous rock; weathering and burial cement grains into sedimentary rock; deep heat and pressure recrystallize minerals into metamorphic rock without melting, before subduction restarts melting.",
    "tamilContent": "பூமியின் மேலோட்டில் தீப்பாறைகள் சிதைந்து படிவுப்பாறைகளாகவும், வெப்ப அழுத்தத்தால் உருமாறிய பாறைகளாகவும் மாறித் தொடர்ந்து சுழற்சியில் உள்ளன.",
    "scientificFacts": [
      "Difference between rock and mineral: A mineral has definite chemistry & crystal lattice (e.g., quartz SiO2); a rock is a naturally formed aggregate of one or more minerals (e.g., granite).",
      "Three Rock Classes: Igneous (granite, basalt), Sedimentary (sandstone, limestone), Metamorphic (marble, gneiss).",
      "Driven internally by Earth's geothermal heat and externally by solar/water weathering."
    ],
    "interestingFacts": [
      "Fossils survive almost exclusively in sedimentary rocks because igneous heat and metamorphic pressure destroy organic structures.",
      "Every pebble in a river can carry minerals recycled through multiple geological eras."
    ],
    "imagePath": "/assets/museum/natural-history/earth-science/nh_chart_rock_cycle_01.webp",
    "thumbnailPath": "/assets/museum/natural-history/earth-science/nh_chart_rock_cycle_01_thumb.webp",
    "imageDimensions": [
      1024,
      768
    ],
    "thumbnailDimensions": [
      512,
      384
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        57.62,
        3.45,
        6.95
      ],
      "rotationY": 3.141592653589793,
      "width": 1.12,
      "height": 0.84
    },
    "linkedInfoBoards": [],
    "relatedExhibits": [
      "nh_rock_granite",
      "nh_rock_marble",
      "nh_chart_water_cycle_01"
    ],
    "keywords": [
      "rock cycle",
      "what is the difference between a rock and a mineral",
      "igneous",
      "sedimentary",
      "metamorphic"
    ],
    "source": {
      "sourceName": "Original Rock Cycle & Mineralogy comparative diagram",
      "creator": "Virtual Museum Curatorial & Visualization Team",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "sourceUrl": "https://www.usgs.gov/"
    },
    "optimizationStats": {
      "originalBytes": 164124,
      "fullWebPBytes": 54708,
      "thumbnailWebPBytes": 16188
    }
  },
  {
    "exhibitId": "nh_chart_water_cycle_01",
    "galleryId": "natural-history",
    "galleryName": "Natural History Gallery",
    "zoneId": "earth-processes",
    "zoneName": "Zone 5: Earth & Natural Processes",
    "category": "Hydrological Diagram",
    "title": "Water Cycle, Weathering & Landscape Erosion",
    "tamilTitle": "நீர் சுழற்சி, பாறைச் சிதைவு மற்றும் மண் அரிப்பு",
    "shortDescription": "Solar evaporation, cloud condensation, precipitation, rock weathering, and river sediment transport.",
    "detailedDescription": "Driven by solar radiation and gravity, Earth's water cycle evaporates ocean and surface moisture, condenses vapor into clouds, and returns precipitation onto land. Running water, ice, wind, and dissolved carbon dioxide break down exposed rocks (weathering) and carry sediment downstream (erosion).",
    "englishContent": "Driven by solar radiation and gravity, Earth's water cycle evaporates ocean and surface moisture, condenses vapor into clouds, and returns precipitation onto land. Running water, ice, wind, and dissolved carbon dioxide break down exposed rocks (weathering) and carry sediment downstream (erosion).",
    "tamilContent": "சூரிய வெப்பத்தால் கடல் நீர் ஆவியாகி மேகங்களாகி மழையாகப் பொழிகிறது. இந்நீர் பாறைகளைச் சிதைத்து மண்ணையும் வண்டலையும் நதிகள் வழியே கடலுக்கு எடுத்துச் செல்கிறது.",
    "scientificFacts": [
      "~96.5% of Earth's water resides in saline oceans; only ~2.5% is freshwater (mostly locked in ice caps & groundwater).",
      "Weathering breaks rock in place (physical freeze-thaw & chemical hydrolysis/carbonation).",
      "Erosion physically transports weathered sediment via rivers, wind, glaciers, and coastal waves."
    ],
    "interestingFacts": [
      "Every drop of water in modern oceans and rivers has cycled through atmosphere, rock pores, and living organisms countless times over billions of years.",
      "River deltas like the Cauvery delta form where flowing water slows at the sea and deposits eroded Himalayan/Deccan silt."
    ],
    "imagePath": "/assets/museum/natural-history/earth-science/nh_chart_water_cycle_01.webp",
    "thumbnailPath": "/assets/museum/natural-history/earth-science/nh_chart_water_cycle_01_thumb.webp",
    "imageDimensions": [
      1024,
      768
    ],
    "thumbnailDimensions": [
      512,
      384
    ],
    "mount": {
      "type": "wall-frame",
      "position": [
        58.92,
        3.45,
        6.95
      ],
      "rotationY": 3.141592653589793,
      "width": 1.12,
      "height": 0.84
    },
    "linkedInfoBoards": [],
    "relatedExhibits": [
      "nh_chart_rock_cycle_01",
      "nh_chart_tectonics_volcano_01",
      "nh_rock_marble"
    ],
    "keywords": [
      "water cycle",
      "weathering",
      "erosion",
      "evaporation",
      "condensation",
      "precipitation"
    ],
    "source": {
      "sourceName": "Original Hydrological & Geomorphic Cycle Diagram",
      "creator": "Virtual Museum Curatorial & Visualization Team",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "sourceUrl": "https://www.usgs.gov/special-topics/water-science-school"
    },
    "optimizationStats": {
      "originalBytes": 154848,
      "fullWebPBytes": 51616,
      "thumbnailWebPBytes": 15166
    }
  }
];
