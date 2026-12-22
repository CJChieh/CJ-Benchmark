const SEED = [
  {
    "id": "eqs",
    "brand": "Mercedes-Benz",
    "model": "EQS",
    "year": "2025",
    "type": "Electric sedan",
    "categories": [
      "Interior",
      "Dashboard",
      "HMI",
      "Lighting"
    ],
    "detail": "Panoramic digital cockpit",
    "description": "A continuous dashboard display with integrated controls and a softly illuminated cabin.",
    "image": "assets/eqs.jpg",
    "source": "https://www.carexpert.com.au/car-news/2025-mercedes-benz-eqs-updated-ev-gets-classic-s-class-design",
    "sourceName": "2025 Mercedes-Benz EQS: Updated EV gets classic S-Class design | CarExpert",
    "kind": "Production"
  },
  {
    "id": "bmw",
    "brand": "BMW",
    "model": "i7 xDrive60",
    "year": "2023",
    "type": "Electric sedan",
    "categories": [
      "Interior",
      "Seats",
      "HMI",
      "Rear cabin"
    ],
    "detail": "First-class rear lounge",
    "description": "Rear entertainment architecture and premium seating, designed around passenger experience.",
    "image": "assets/bmw.jpg",
    "source": "https://www.bmwtoronto.ca/the-new-bmw-7-series/",
    "sourceName": "The New BMW 7 Series",
    "kind": "Production"
  },
  {
    "id": "bentley",
    "brand": "Bentley",
    "model": "Batur Convertible",
    "year": "2025",
    "type": "Grand tourer",
    "categories": [
      "Interior",
      "CMF",
      "Seats"
    ],
    "detail": "Bespoke two-tone cabin",
    "description": "Contrasting occupant zones frame a highly crafted interior, blending leather and metal finishes.",
    "image": "assets/bentley.jpg",
    "source": "https://www.supercars.net/blog/bentley-batur-convertible-a-bespoke-masterpiece-in-motion/",
    "sourceName": "Bentley Batur Convertible, a bespoke masterpiece in motion",
    "kind": "Production"
  },
  {
    "id": "door",
    "brand": "Bentley",
    "model": "Batur Convertible",
    "year": "2025",
    "type": "Grand tourer",
    "categories": [
      "Door panel",
      "CMF",
      "Interior"
    ],
    "detail": "Sculpted door & stitching",
    "description": "Light hide, carbon trim and contrast stitching detail demonstrate a bespoke surface treatment.",
    "image": "assets/door.jpg",
    "sourceName": "Bentley Unveils First Customer Batur Convertible",
    "kind": "Production"
  },
  {
    "id": "volvo",
    "brand": "Volvo",
    "model": "EX90",
    "year": "2024",
    "type": "Electric SUV",
    "categories": [
      "Interior",
      "Dashboard",
      "CMF",
      "HMI"
    ],
    "detail": "Scandinavian simplicity",
    "description": "Light trim and a restrained horizontal dashboard create an uncluttered, architectural cabin.",
    "image": "assets/volvo.jpg",
    "source": "https://www.carscoops.com/2022/11/2024-volvo-ex90-is-a-polestar-3-electric-suv-dressed-for-a-court-appearance/",
    "sourceName": "2024 Volvo EX90 Is A Polestar 3 Electric SUV Dressed For A Court Appearance | Carscoops",
    "kind": "Production"
  },
  {
    "id": "taycan",
    "brand": "Porsche",
    "model": "Taycan",
    "year": "2020",
    "type": "Electric sedan",
    "categories": [
      "Interior",
      "Dashboard",
      "HMI",
      "Center console"
    ],
    "detail": "Driver-focused digital cockpit",
    "description": "Independent instruments, a continuous display surface and a high center console create a sports-car cockpit.",
    "image": "assets/taycan.jpg",
    "source": "https://newsroom.porsche.com/en_US/products/typically-porsche-18676.html",
    "sourceName": "Typically Porsche - Porsche Newsroom USA",
    "kind": "Production"
  },
  {
    "id": "range",
    "brand": "Land Rover",
    "model": "Range Rover SV",
    "year": "2023",
    "type": "Luxury SUV",
    "categories": [
      "Interior",
      "Center console",
      "CMF"
    ],
    "detail": "Refined rear console",
    "description": "Bespoke material combinations and integrated passenger controls.",
    "image": "assets/range.jpg",
    "source": "https://www.carexpert.com.au/car-reviews/2023-range-rover-sv-review",
    "sourceName": "2023 Range Rover SV review | CarExpert",
    "kind": "Production"
  },
  {
    "id": "hyundai",
    "brand": "Hyundai",
    "model": "IONIQ 5 N",
    "year": "2024",
    "type": "Electric SUV",
    "categories": [
      "Steering wheel",
      "Interior",
      "HMI"
    ],
    "detail": "Performance steering interface",
    "description": "Dedicated performance controls and a sporting steering-wheel language integrated into a digital cockpit.",
    "image": "assets/hyundai.jpg",
    "source": "https://www.hyundai.news/eu/articles/stories/hyundai-ioniq-5-n-development-video-series.html",
    "sourceName": "Unleashing the future of electrified high-performance cars: IONIQ 5 N showcasing its three pillars of N performance",
    "kind": "Production"
  },
  {
    "id": "genesis",
    "brand": "Genesis",
    "model": "GV80 Coupe",
    "year": "2024",
    "type": "SUV coupe",
    "categories": [
      "Exterior"
    ],
    "detail": "Athletic coupe silhouette",
    "description": "A flowing roofline and strong body-side volume shape the coupe SUV proportions.",
    "image": "assets/genesis.jpg",
    "source": "https://www.genesis.com/kr/ko/support/pr-center/detail.html?seq=0000000445",
    "sourceName": "GV80 부분변경 모델 · GV80 쿠페 공개",
    "kind": "Production"
  },
  {
    "id": "lexus",
    "brand": "Lexus",
    "model": "LM",
    "year": "2023",
    "type": "Luxury MPV",
    "categories": [
      "Seats",
      "Rear cabin",
      "Interior",
      "Door panel"
    ],
    "detail": "Omotenashi passenger experience",
    "description": "Rear seating with an emphasis on comfort, refined surfaces and personal space.",
    "image": "assets/lexus.jpg",
    "source": "https://www.lexus.fr/modeles/lm/presentation",
    "sourceName": "Le Lexus LM en première mondiale | Lexus France",
    "kind": "Production"
  },
  {
    "id": "polestar",
    "brand": "Polestar",
    "model": "4",
    "year": "2024",
    "type": "Electric SUV",
    "categories": [
      "Lighting",
      "Interior",
      "HMI",
      "Dashboard"
    ],
    "detail": "Ambient light architecture",
    "description": "Subtle colored ambient illumination traces the minimalist cabin and its digital interfaces.",
    "image": "assets/polestar.webp",
    "source": "https://www.brandtbil.se/bilar-i-lager/polestar/p4/szb30j-polestar-4-long-range-dual-motor/",
    "sourceName": "Polestar 4 hos Brandt",
    "kind": "Production"
  },
  {
    "id": "lucid",
    "brand": "Lucid",
    "model": "Air",
    "year": "2023",
    "type": "Electric sedan",
    "categories": [
      "Dashboard",
      "Interior",
      "HMI",
      "CMF"
    ],
    "detail": "Floating digital architecture",
    "description": "Curved instruments and a separate lower interface emphasize open proportions.",
    "image": "assets/lucid.jpg",
    "source": "https://www.motortrend.com/cars/lucid/air/",
    "sourceName": "2026 Lucid Motors Air Review: Expert Insights, Pricing, and Trims",
    "kind": "Production"
  },
  {
    "id": "kia",
    "brand": "Kia",
    "model": "EV9",
    "year": "2024",
    "type": "Electric SUV",
    "categories": [
      "Seats",
      "Door panel",
      "Interior"
    ],
    "detail": "Two-tone seating & trim",
    "description": "Clean seat volumes, contrasting upholstery and a spacious front cabin.",
    "image": "assets/kia.jpg",
    "source": "https://www.revistagq.com/galeria/nuevo-kia-ev9-estas-son-las-grandes-innovaciones-que-convierten-al-nuevo-kia-ev9-en-un-coche-unico",
    "sourceName": "Nuevo KIA EV9: Estas son las grandes innovaciones que lo convierten en un coche único | GQ España",
    "kind": "Production"
  },
  {
    "id": "range-detail",
    "brand": "Land Rover",
    "model": "Range Rover SV",
    "year": "2023",
    "type": "Luxury SUV",
    "categories": [
      "Center console",
      "CMF"
    ],
    "detail": "Ceramic control details",
    "description": "A close-up study in tactile finishes, surface transitions and control layout.",
    "image": "assets/range-detail.jpg",
    "source": "https://www.motorauthority.com/news/1134483_2023-land-rover-range-rover-sv-price-specs-review-photos-info",
    "sourceName": "Preview: 2023 Land Rover Range Rover SV offers new level of personalization from $188,200",
    "kind": "Production"
  },
  {
    "id": "polestar-rear",
    "brand": "Polestar",
    "model": "4",
    "year": "2025",
    "type": "Electric SUV",
    "categories": [
      "Lighting",
      "Door panel",
      "Seats",
      "Rear cabin"
    ],
    "detail": "Rear ambience and lighting",
    "description": "Cool ambient illumination and contrasting details frame the rear passenger zone.",
    "image": "assets/polestar-rear.jpg",
    "source": "https://www.khan.co.kr/en/article/202512141130597",
    "sourceName": "Not ordinary, yet not over the top, the coupe-style electric SUV ‘Polestar 4’ - 경향신문",
    "kind": "Production"
  },
  {
    "id": "kia-front",
    "brand": "Kia",
    "model": "EV9",
    "year": "2023",
    "type": "Electric SUV",
    "categories": [
      "Dashboard",
      "HMI",
      "Interior"
    ],
    "detail": "Open horizontal cabin",
    "description": "A broad floating dashboard and clean display integration support a sense of openness.",
    "image": "assets/kia-front.jpg",
    "source": "https://www.automobile-propre.com/articles/kia-ev9-voici-la-version-de-serie-du-grand-suv-electrique-7-places/",
    "sourceName": "Kia EV9 : voici la version de série du grand SUV électrique 7 places",
    "kind": "Production"
  }
];
const CONCEPTS = [
  {
    "id": "concept0",
    "brand": "Atlas Studio",
    "model": "Architectural cockpit",
    "detail": "Horizontal display integration",
    "categories": [
      "Dashboard",
      "HMI",
      "Interior"
    ],
    "description": "Original AI-generated design study for visual inspiration; not a production vehicle or verified technical solution.",
    "year": "2026",
    "type": "Design study",
    "sprite": 0,
    "kind": "AI concept",
    "image": "assets/studies.png"
  },
  {
    "id": "concept1",
    "brand": "Atlas Studio",
    "model": "Warm light ribbon",
    "detail": "Concealed linear illumination",
    "categories": [
      "Door panel",
      "Lighting",
      "CMF"
    ],
    "description": "Original AI-generated design study for visual inspiration; not a production vehicle or verified technical solution.",
    "year": "2026",
    "type": "Design study",
    "sprite": 1,
    "kind": "AI concept",
    "image": "assets/studies.png"
  },
  {
    "id": "concept2",
    "brand": "Atlas Studio",
    "model": "Electric grand tourer",
    "detail": "Sculpted electric proportions",
    "categories": [
      "Exterior"
    ],
    "description": "Original AI-generated design study for visual inspiration; not a production vehicle or verified technical solution.",
    "year": "2026",
    "type": "Design study",
    "sprite": 2,
    "kind": "AI concept",
    "image": "assets/studies.png"
  },
  {
    "id": "concept3",
    "brand": "Atlas Studio",
    "model": "Soft textile seating",
    "detail": "Integrated perforation pattern",
    "categories": [
      "Seats",
      "CMF"
    ],
    "description": "Original AI-generated design study for visual inspiration; not a production vehicle or verified technical solution.",
    "year": "2026",
    "type": "Design study",
    "sprite": 3,
    "kind": "AI concept",
    "image": "assets/studies.png"
  },
  {
    "id": "concept4",
    "brand": "Atlas Studio",
    "model": "Tactile sport wheel",
    "detail": "Metallic spoke geometry",
    "categories": [
      "Steering wheel",
      "HMI"
    ],
    "description": "Original AI-generated design study for visual inspiration; not a production vehicle or verified technical solution.",
    "year": "2026",
    "type": "Design study",
    "sprite": 4,
    "kind": "AI concept",
    "image": "assets/studies.png"
  },
  {
    "id": "concept5",
    "brand": "Atlas Studio",
    "model": "Executive rear lounge",
    "detail": "Warm leather and generous volumes",
    "categories": [
      "Seats",
      "Rear cabin",
      "Interior"
    ],
    "description": "Original AI-generated design study for visual inspiration; not a production vehicle or verified technical solution.",
    "year": "2026",
    "type": "Design study",
    "sprite": 5,
    "kind": "AI concept",
    "image": "assets/studies.png"
  },
  {
    "id": "concept6",
    "brand": "Atlas Studio",
    "model": "Precision air vent",
    "detail": "Machined trim and walnut grain",
    "categories": [
      "Dashboard",
      "CMF"
    ],
    "description": "Original AI-generated design study for visual inspiration; not a production vehicle or verified technical solution.",
    "year": "2026",
    "type": "Design study",
    "sprite": 6,
    "kind": "AI concept",
    "image": "assets/studies.png"
  },
  {
    "id": "concept7",
    "brand": "Atlas Studio",
    "model": "Quiet digital interface",
    "detail": "Minimal floating navigation display",
    "categories": [
      "HMI",
      "Dashboard"
    ],
    "description": "Original AI-generated design study for visual inspiration; not a production vehicle or verified technical solution.",
    "year": "2026",
    "type": "Design study",
    "sprite": 7,
    "kind": "AI concept",
    "image": "assets/studies.png"
  },
  {
    "id": "concept8",
    "brand": "Atlas Studio",
    "model": "Sculptural sport sedan",
    "detail": "Long wheelbase and low profile",
    "categories": [
      "Exterior"
    ],
    "description": "Original AI-generated design study for visual inspiration; not a production vehicle or verified technical solution.",
    "year": "2026",
    "type": "Design study",
    "sprite": 8,
    "kind": "AI concept",
    "image": "assets/studies.png"
  },
  {
    "id": "concept9",
    "brand": "Atlas Studio",
    "model": "Sculpted drive selector",
    "detail": "Machined metallic control",
    "categories": [
      "Center console",
      "CMF"
    ],
    "description": "Original AI-generated design study for visual inspiration; not a production vehicle or verified technical solution.",
    "year": "2026",
    "type": "Design study",
    "sprite": 9,
    "kind": "AI concept",
    "image": "assets/studies.png"
  },
  {
    "id": "concept10",
    "brand": "Atlas Studio",
    "model": "Natural material junction",
    "detail": "Woven textile, leather and metal",
    "categories": [
      "CMF"
    ],
    "description": "Original AI-generated design study for visual inspiration; not a production vehicle or verified technical solution.",
    "year": "2026",
    "type": "Design study",
    "sprite": 10,
    "kind": "AI concept",
    "image": "assets/studies.png"
  },
  {
    "id": "concept11",
    "brand": "Atlas Studio",
    "model": "Celestial door illumination",
    "detail": "Hidden star-like light pattern",
    "categories": [
      "Door panel",
      "Lighting",
      "CMF"
    ],
    "description": "Original AI-generated design study for visual inspiration; not a production vehicle or verified technical solution.",
    "year": "2026",
    "type": "Design study",
    "sprite": 11,
    "kind": "AI concept",
    "image": "assets/studies.png"
  }
];
