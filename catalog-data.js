const VEHICLES = [
  {
    "id": "bmw7",
    "brand": "BMW",
    "model": "7 Series / i7",
    "origin": "Germany",
    "body": "Luxury sedan",
    "cover": "bmw-m70-ext",
    "description": "Seventh-generation flagship: compare electric, plug-in hybrid and performance configurations.",
    "editions": [
      {
        "id": "bmw22",
        "label": "2022 launch / MY2023",
        "year": "2022–2023",
        "generation": "G70 · 7th generation",
        "source": "https://newsroom.bmwgroup.com/emea/the-new-bmw-7-series/",
        "variants": [
          {
            "id": "i7-60",
            "name": "i7 xDrive60",
            "market": "Global",
            "source": "https://newsroom.bmwgroup.com/emea/the-new-bmw-7-series/",
            "body": "BEV",
            "notes": ""
          },
          {
            "id": "740i",
            "name": "740i",
            "market": "United States",
            "source": "https://www.press.bmwgroup.com/usa/article/detail/T0418502EN_US/bmw-model-updates-for-summer-2023",
            "body": "ICE / mild hybrid",
            "notes": ""
          },
          {
            "id": "750e",
            "name": "750e xDrive",
            "market": "Europe",
            "source": "https://newsroom.bmwgroup.com/emea/the-new-bmw-7-series/",
            "body": "PHEV",
            "notes": ""
          },
          {
            "id": "m760e",
            "name": "M760e xDrive",
            "market": "Europe",
            "source": "https://newsroom.bmwgroup.com/emea/the-new-bmw-7-series/",
            "body": "PHEV",
            "notes": ""
          }
        ]
      },
      {
        "id": "bmw23",
        "label": "2023 model expansion / MY2024",
        "year": "2023–2024",
        "generation": "G70 · 7th generation",
        "source": "https://www.press.bmwgroup.com/usa/article/detail/T0418502EN_US/bmw-model-updates-for-summer-2023",
        "variants": [
          {
            "id": "i7-m70",
            "name": "i7 M70 xDrive",
            "market": "Global",
            "source": "https://www.press.bmwgroup.com/united-kingdom/article/detail/T0413542EN_GB/the-bmw-i7-m70-xdrive?language=en_GB",
            "body": "BEV · M performance",
            "notes": ""
          },
          {
            "id": "i7-50",
            "name": "i7 eDrive50",
            "market": "US / Japan",
            "source": "https://www.press.bmwgroup.com/usa/article/detail/T0418502EN_US/bmw-model-updates-for-summer-2023",
            "body": "BEV",
            "notes": ""
          },
          {
            "id": "740ix",
            "name": "740i xDrive",
            "market": "United States",
            "source": "https://www.press.bmwgroup.com/usa/article/detail/T0418502EN_US/bmw-model-updates-for-summer-2023",
            "body": "ICE / mild hybrid",
            "notes": ""
          }
        ]
      }
    ]
  },
  {
    "id": "eqs",
    "brand": "Mercedes-Benz",
    "model": "EQS Sedan",
    "origin": "Germany",
    "body": "Luxury sedan",
    "cover": "eqs450-ext",
    "description": "Explore the original electric flagship and the revised 2025 sedan.",
    "editions": [
      {
        "id": "eqs-launch",
        "label": "2021 launch / MY2022",
        "year": "2021–2022",
        "generation": "First generation",
        "source": "https://www.mercedes-benz.co.jp/passengercars/models/saloon/eqs/overview.html?abtest-new_extint=target",
        "variants": [
          {
            "id": "eqs450-pioneer",
            "name": "EQS 450+ Pioneer",
            "market": "Taiwan",
            "source": "https://roadtest.u-car.com.tw/roadtest/article/71214",
            "body": "BEV",
            "notes": ""
          },
          {
            "id": "amg53",
            "name": "Mercedes-AMG EQS 53 4MATIC+",
            "market": "Selected markets",
            "source": "https://www.carexpert.com.au/car-news/2022-mercedes-amg-eqs-53-production-starts",
            "body": "BEV · AMG",
            "notes": ""
          }
        ]
      },
      {
        "id": "eqs-update",
        "label": "2025 model update",
        "year": "2025",
        "generation": "First generation · update",
        "source": "https://media.mbusa.com/news/mercedes-benz-eqs-sedan-introduces-extensive-updates-for-2025",
        "variants": [
          {
            "id": "eqs450",
            "name": "EQS 450 / 450+",
            "market": "Market-specific",
            "source": "https://media.mbusa.com/news/mercedes-benz-eqs-sedan-introduces-extensive-updates-for-2025",
            "body": "BEV",
            "notes": ""
          },
          {
            "id": "eqs580",
            "name": "EQS 580 4MATIC",
            "market": "Canada / selected markets",
            "source": "https://www.mercedes-benz.ca/en/vehicles/model/eqs/sedan/eqs580v4",
            "body": "BEV",
            "notes": ""
          }
        ]
      }
    ]
  },
  {
    "id": "taycan",
    "brand": "Porsche",
    "model": "Taycan",
    "origin": "Germany",
    "body": "Electric sports car",
    "cover": "taycan-sport-ext2",
    "description": "Track the original cabin and the 2024 update across sedan and Turismo body styles.",
    "editions": [
      {
        "id": "taycan20",
        "label": "Original model / MY2020",
        "year": "2020",
        "generation": "J1 · original design",
        "source": "https://newsroom.porsche.com/en_US/products/typically-porsche-18676.html",
        "variants": [
          {
            "id": "taycan4s20",
            "name": "4S",
            "market": "Selected markets",
            "source": "https://www.perfectautocollection.com/used-vehicle-2020-porsche-taycan-4s-c-2919/",
            "body": "Sedan · BEV",
            "notes": ""
          },
          {
            "id": "taycan-turbos20",
            "name": "Turbo S",
            "market": "United States",
            "source": "https://www.drivehcc.com/vehicles/41/2020-porsche-taycan-turbo-s",
            "body": "Sedan · BEV",
            "notes": ""
          }
        ]
      },
      {
        "id": "taycan24",
        "label": "2024 update / MY2025",
        "year": "2024–2025",
        "generation": "J1 · facelift",
        "source": "https://newsroom.porsche.com/en_AE/2024/products/porsche-the-new-taycan-35190.html",
        "variants": [
          {
            "id": "taycan4s-st",
            "name": "4S Sport Turismo",
            "market": "Europe",
            "source": "https://newsroom.porsche.com/en_AE/2024/products/porsche-the-new-taycan-35190.html",
            "body": "Sport Turismo · BEV",
            "notes": ""
          },
          {
            "id": "taycan-turbo-ct",
            "name": "Turbo Cross Turismo",
            "market": "Selected markets",
            "source": "https://newsroom.porsche.com/en_AE/2024/products/porsche-the-new-taycan-35190.html",
            "body": "Cross Turismo · BEV",
            "notes": ""
          },
          {
            "id": "taycan-gts",
            "name": "GTS",
            "market": "Selected markets",
            "source": "https://newsroom.porsche.com/en/2024/products/porsche-rounds-off-second-taycan-generation-37832.html",
            "body": "Sedan · BEV",
            "notes": ""
          },
          {
            "id": "taycan-gts-st",
            "name": "GTS Sport Turismo",
            "market": "Selected markets",
            "source": "https://newsroom.porsche.com/en/2024/products/porsche-rounds-off-second-taycan-generation-37832.html",
            "body": "Sport Turismo · BEV",
            "notes": ""
          }
        ]
      }
    ]
  },
  {
    "id": "lexuslm",
    "brand": "Lexus",
    "model": "LM",
    "origin": "Japan",
    "body": "Luxury MPV",
    "cover": "lm-exec-ext",
    "description": "Compare chauffeured rear-cabin architecture across four-, six- and seven-seat layouts.",
    "editions": [
      {
        "id": "lm23",
        "label": "2023 redesign",
        "year": "2023",
        "generation": "2nd generation",
        "source": "https://global.toyota/en/newsroom/lexus/39084541.html",
        "variants": [
          {
            "id": "lm-exec",
            "name": "LM500h EXECUTIVE (4 seats)",
            "market": "Japan",
            "source": "https://global.toyota/jp/newsroom/lexus/39917386.html",
            "body": "Hybrid · 4 seats",
            "notes": ""
          },
          {
            "id": "lm7",
            "name": "LM (7-seat configuration)",
            "market": "Global",
            "source": "https://global.toyota/en/newsroom/lexus/39084541.html",
            "body": "Hybrid · 7 seats",
            "notes": ""
          }
        ]
      },
      {
        "id": "lm24",
        "label": "2024 model addition",
        "year": "2024",
        "generation": "2nd generation",
        "source": "https://global.toyota/jp/newsroom/lexus/40768798.html",
        "variants": [
          {
            "id": "lm-l",
            "name": "LM500h version L (6 seats)",
            "market": "Japan",
            "source": "https://global.toyota/jp/newsroom/lexus/40768798.html",
            "body": "Hybrid · 6 seats",
            "notes": ""
          }
        ]
      }
    ]
  },
  {
    "id": "kiaev9",
    "brand": "Kia",
    "model": "EV9",
    "origin": "South Korea",
    "body": "Electric SUV",
    "cover": "kia-gt-ext",
    "description": "Compare trim grades, instrument-panel architecture and family-oriented seat configurations.",
    "editions": [
      {
        "id": "ev9-24",
        "label": "MY2024 launch",
        "year": "2024",
        "generation": "First generation",
        "source": "https://www.kiamedia.com/us/en/models/ev9/2024/pricing",
        "variants": [
          {
            "id": "ev9-light",
            "name": "Light",
            "market": "United States / NZ",
            "source": "https://www.kiamedia.com/us/en/models/ev9/2024/pricing",
            "body": "BEV",
            "notes": ""
          },
          {
            "id": "ev9-light-lr",
            "name": "Light Long Range",
            "market": "United States",
            "source": "https://www.kiamedia.com/us/en/models/ev9/2024/pricing",
            "body": "BEV",
            "notes": ""
          },
          {
            "id": "ev9-wind",
            "name": "Wind AWD",
            "market": "United States",
            "source": "https://www.kiamedia.com/us/en/models/ev9/2024/pricing",
            "body": "BEV",
            "notes": ""
          },
          {
            "id": "ev9-land",
            "name": "Land",
            "market": "United States",
            "source": "https://www.kiamedia.com/us/en/models/ev9/2024/pricing",
            "body": "BEV",
            "notes": ""
          },
          {
            "id": "ev9-gt",
            "name": "GT-Line",
            "market": "United States / Europe",
            "source": "https://www.kiamedia.com/us/en/models/ev9/2024/pricing",
            "body": "BEV",
            "notes": ""
          }
        ]
      }
    ]
  },
  {
    "id": "volvoex90",
    "brand": "Volvo",
    "model": "EX90",
    "origin": "Sweden",
    "body": "Electric SUV",
    "cover": "volvo-ext",
    "description": "Scandinavian interior reference across the electric flagship’s powertrain and trim configurations.",
    "editions": [
      {
        "id": "ex90-25",
        "label": "MY2025 / 2025 range expansion",
        "year": "2025",
        "generation": "First generation",
        "source": "https://www.volvocars.com/uk/media/press-releases/6E7B3FE7DB1D6083/",
        "variants": [
          {
            "id": "ex90-single",
            "name": "Single Motor",
            "market": "United Kingdom",
            "source": "https://www.volvocars.com/uk/media/press-releases/6E7B3FE7DB1D6083/",
            "body": "BEV · RWD",
            "notes": ""
          },
          {
            "id": "ex90-twin",
            "name": "Twin Motor Ultra",
            "market": "Europe",
            "source": "https://www.wayke.se/objekt/2fb5ad40-2258-435e-9d3c-68335b92373f/volvo-ex90-twin-motor-ultra-7-sates-automat",
            "body": "BEV · AWD",
            "notes": ""
          },
          {
            "id": "ex90-performance",
            "name": "Twin Motor Performance Ultra",
            "market": "Australia",
            "source": "https://www.carsales.com.au/editorial/details/volvo-ex90-ultra-twin-motor-performance-150167/",
            "body": "BEV · AWD",
            "notes": ""
          }
        ]
      }
    ]
  },
  {
    "id": "rangerover",
    "brand": "Land Rover",
    "model": "Range Rover",
    "origin": "United Kingdom",
    "body": "Luxury SUV",
    "cover": "range-ext",
    "description": "The L460 flagship, with separate trim and rear-cabin configuration references.",
    "editions": [
      {
        "id": "range23",
        "label": "2022 launch / MY2023",
        "year": "2022–2023",
        "generation": "L460 · 5th generation",
        "source": "https://media.landrover.com/news/2022/01/new-range-rover-orders-open-flagship-sv-model-and-extended-range-plug-hybrid-70-miles",
        "variants": [
          {
            "id": "range-sv",
            "name": "SV",
            "market": "Global",
            "source": "https://media.landrover.com/news/2022/01/new-range-rover-orders-open-flagship-sv-model-and-extended-range-plug-hybrid-70-miles",
            "body": "Luxury trim",
            "notes": ""
          },
          {
            "id": "range-suite",
            "name": "SV Signature Suite",
            "market": "Selected markets",
            "source": "https://media.landrover.com/news/2022/01/new-range-rover-orders-open-flagship-sv-model-and-extended-range-plug-hybrid-70-miles",
            "body": "LWB · 4 seats",
            "notes": ""
          }
        ]
      },
      {
        "id": "range24",
        "label": "MY2024",
        "year": "2024",
        "generation": "L460 · 5th generation",
        "source": "https://www.landrover.de/content/dam/lrdx/pdfs/de/download-a-brochure/L460%20Range%20Rover%20MY24%20PL%20kompakt%2006-23%20D1b.pdf",
        "variants": [
          {
            "id": "range-hse",
            "name": "HSE",
            "market": "Germany",
            "source": "https://www.landrover.de/content/dam/lrdx/pdfs/de/download-a-brochure/L460%20Range%20Rover%20MY24%20PL%20kompakt%2006-23%20D1b.pdf",
            "body": "Luxury trim",
            "notes": ""
          },
          {
            "id": "range-auto",
            "name": "Autobiography",
            "market": "Germany",
            "source": "https://www.landrover.de/content/dam/lrdx/pdfs/de/download-a-brochure/L460%20Range%20Rover%20MY24%20PL%20kompakt%2006-23%20D1b.pdf",
            "body": "Luxury trim",
            "notes": ""
          },
          {
            "id": "range-p615",
            "name": "P615 SV",
            "market": "United States",
            "source": "https://www.edmunds.com/land-rover/range-rover/2024/p615-sv/",
            "body": "SV · V8",
            "notes": ""
          }
        ]
      }
    ]
  },
  {
    "id": "batur",
    "brand": "Bentley",
    "model": "Batur / Mulliner",
    "origin": "United Kingdom",
    "body": "Grand tourer",
    "cover": "batur-coupe-ext",
    "description": "Limited-volume coachbuilt design: coupé, convertible and individually commissioned specifications.",
    "editions": [
      {
        "id": "batur22",
        "label": "2022 coupé reveal",
        "year": "2022–2023",
        "generation": "Mulliner coachbuilt",
        "source": "https://www.bentleymotors.com/en/models/mulliner/coachbuilt/batur-convertible.html",
        "variants": [
          {
            "id": "batur-coupe",
            "name": "Batur Coupé",
            "market": "Global",
            "source": "https://www.bentleymotors.com/en/models/mulliner/coachbuilt/batur-convertible.html",
            "body": "Coupé",
            "notes": ""
          }
        ]
      },
      {
        "id": "batur24",
        "label": "2024 convertible / 2025 delivery",
        "year": "2024–2025",
        "generation": "Mulliner coachbuilt",
        "source": "https://www.bentleymotors.com/en/models/mulliner/coachbuilt/batur-convertible.html",
        "variants": [
          {
            "id": "batur-conv",
            "name": "Batur Convertible",
            "market": "Global",
            "source": "https://www.bentleymotors.com/en/models/mulliner/coachbuilt/batur-convertible.html",
            "body": "Convertible",
            "notes": ""
          },
          {
            "id": "batur-one",
            "name": "One plus One commission",
            "market": "Bespoke commission",
            "source": "https://www.bentleymedia.com/en/newsitem/1729-one-plus-one-first-batur-convertible-produced-by-mulliner",
            "body": "Convertible · bespoke",
            "notes": ""
          }
        ]
      }
    ]
  },
  {
    "id": "zeekr009",
    "brand": "Zeekr",
    "model": "009",
    "origin": "China",
    "body": "Luxury MPV",
    "cover": "009-2024-ext",
    "description": "Chinese luxury electric MPV with distinct lounge layouts and 009 Grand.",
    "editions": [
      {
        "id": "00922",
        "label": "2022 premiere / 2023 deliveries",
        "year": "2022–2023",
        "generation": "Original 009",
        "source": "https://www.zeekrlife.com/global/posts/zeekr-debuts-all-new-zeekr-009-and-its-rhd-version-in-hong-kong",
        "variants": [
          {
            "id": "009-original",
            "name": "009 (6 seats)",
            "market": "China",
            "source": "https://www.zeekrlife.com/global/posts/zeekr-debuts-all-new-zeekr-009-and-its-rhd-version-in-hong-kong",
            "body": "BEV · 6 seats",
            "notes": ""
          }
        ]
      },
      {
        "id": "00924",
        "label": "2024 updated 009 / Grand",
        "year": "2024",
        "generation": "Updated 009",
        "source": "https://www.zeekrlife.com/global/posts/zeekr-debuts-all-new-zeekr-009-and-its-rhd-version-in-hong-kong",
        "variants": [
          {
            "id": "009-six",
            "name": "009 (6 seats)",
            "market": "China / global",
            "source": "https://www.zeekrlife.com/global/posts/zeekr-debuts-all-new-zeekr-009-and-its-rhd-version-in-hong-kong",
            "body": "BEV · 6 seats",
            "notes": ""
          },
          {
            "id": "009-seven",
            "name": "009 (7 seats)",
            "market": "China / global",
            "source": "https://www.zeekrlife.com/global/posts/zeekr-debuts-all-new-zeekr-009-and-its-rhd-version-in-hong-kong",
            "body": "BEV · 7 seats",
            "notes": ""
          },
          {
            "id": "009-grand",
            "name": "009 Grand (4 seats)",
            "market": "China",
            "source": "https://www.zeekrlife.com/global/posts/the-zeekr-009-grand-presents-a-private-space-on-your-terms",
            "body": "BEV · 4 seats",
            "notes": ""
          },
          {
            "id": "009-rhd",
            "name": "009 RHD",
            "market": "Hong Kong / Singapore",
            "source": "https://www.zeekrlife.com/global/posts/zeekr-debuts-all-new-zeekr-009-and-its-rhd-version-in-hong-kong",
            "body": "BEV · RHD",
            "notes": ""
          }
        ]
      },
      {
        "id": "00925",
        "label": "2025 special edition",
        "year": "2025",
        "generation": "Updated 009",
        "source": "https://www.zeekrlife.com/global/posts/the-zeekr-009-grand-presents-a-private-space-on-your-terms",
        "variants": [
          {
            "id": "009-collector",
            "name": "009 Grand Collector’s Edition",
            "market": "China",
            "source": "https://xehay.vn/zeekr-009-grand-collector-edition-trinh-lang-mpv-dien-hang-sang-duoc-ma-vang-24k.html",
            "body": "Bespoke edition",
            "notes": ""
          }
        ]
      }
    ]
  },
  {
    "id": "xpengx9",
    "brand": "XPeng",
    "model": "X9",
    "origin": "China",
    "body": "Electric MPV",
    "cover": "x9-2025-ext",
    "description": "Study the 2024 model and its 2025 update, with explicit market-specific trim names.",
    "editions": [
      {
        "id": "x9-24",
        "label": "2024 launch",
        "year": "2024",
        "generation": "Original X9",
        "source": "https://www.xpeng.com/news/018cc815cf398c57b1842c9e8d7c0186",
        "variants": [
          {
            "id": "x9-610pro",
            "name": "610 Long Range Pro",
            "market": "China",
            "source": "https://data.carnewschina.com/database/xpeng/xpeng-x9/2024/params",
            "body": "BEV",
            "notes": ""
          },
          {
            "id": "x9-702pro",
            "name": "702 Ultra Long Range Pro",
            "market": "China",
            "source": "https://data.carnewschina.com/database/xpeng/xpeng-x9/2024/params",
            "body": "BEV",
            "notes": ""
          },
          {
            "id": "x9-702max24",
            "name": "702 Ultra Long Range Max",
            "market": "China",
            "source": "https://data.carnewschina.com/database/xpeng/xpeng-x9/2024/params",
            "body": "BEV",
            "notes": ""
          },
          {
            "id": "x9-640max",
            "name": "640 AWD High Performance Max",
            "market": "China",
            "source": "https://data.carnewschina.com/database/xpeng/xpeng-x9/2024/params",
            "body": "BEV",
            "notes": ""
          },
          {
            "id": "x9-610max",
            "name": "610 Long Range Max",
            "market": "China",
            "source": "https://data.carnewschina.com/database/xpeng/xpeng-x9/2024/params",
            "body": "BEV",
            "notes": ""
          }
        ]
      },
      {
        "id": "x9-25",
        "label": "2025 update",
        "year": "2025",
        "generation": "Updated X9",
        "source": "https://www.xiaopeng.com/news/company_news/5461.html",
        "variants": [
          {
            "id": "x9-650max",
            "name": "650 Long Range Max",
            "market": "China",
            "source": "https://www.xiaopeng.com/news/company_news/5461.html",
            "body": "BEV",
            "notes": ""
          },
          {
            "id": "x9-740max",
            "name": "740 Ultra Long Range Max",
            "market": "China",
            "source": "https://www.xiaopeng.com/news/company_news/5461.html",
            "body": "BEV",
            "notes": ""
          },
          {
            "id": "x9-702max",
            "name": "702 AWD High Performance Max",
            "market": "China",
            "source": "https://www.xiaopeng.com/news/company_news/5461.html",
            "body": "BEV",
            "notes": ""
          },
          {
            "id": "x9-starship",
            "name": "Starship Edition",
            "market": "China",
            "source": "https://www.xiaopeng.com/news/company_news/5461.html",
            "body": "BEV",
            "notes": ""
          },
          {
            "id": "x9-mypro",
            "name": "Standard Range 2WD Pro",
            "market": "Malaysia",
            "source": "https://www.pcauto.com/my/cars/xpeng/x9/variant-2025-xpeng-x9-standard-range-2wd-pro",
            "body": "BEV",
            "notes": ""
          }
        ]
      }
    ]
  }
];
const CATALOG_PHOTOS = [
  {
    "id": "bmw-m70-ext",
    "vehicleId": "bmw7",
    "editionId": "bmw23",
    "variantId": "i7-m70",
    "brand": "BMW",
    "model": "7 Series / i7 · i7 M70 xDrive",
    "year": "2024",
    "kind": "Production",
    "type": "Luxury sedan",
    "categories": [
      "Exterior"
    ],
    "detail": "M performance exterior",
    "description": "BMW i7 M70 xDrive Against Modern Architecture. Source identifies this specific version or configuration.",
    "image": "assets/catalog/bmw-m70-ext.jpg",
    "source": "https://www.roadandtrack.com/news/g43604506/2024-bmw-i7-m70-xdrive-photos/",
    "sourceName": "2024 BMW i7 M70 xDrive - Photos From Every Angle",
    "imageSource": "https://hips.hearstapps.com/hmg-prod/images/p90500600-6439b0699624e.jpeg?crop=1xw%3A1xh%3Bcenter%2Ctop"
  },
  {
    "id": "bmw-m70-cockpit",
    "vehicleId": "bmw7",
    "editionId": "bmw23",
    "variantId": "i7-m70",
    "brand": "BMW",
    "model": "7 Series / i7 · i7 M70 xDrive",
    "year": "2024",
    "kind": "Production",
    "type": "Luxury sedan",
    "categories": [
      "Interior",
      "Dashboard",
      "Steering wheel",
      "HMI"
    ],
    "detail": "M70 cockpit",
    "description": "BMW i7 M70 xDrive Cockpit. Source identifies this specific version or configuration.",
    "image": "assets/catalog/bmw-m70-cockpit.jpg",
    "source": "https://www.carexpert.com.au/car-reviews/2024-bmw-i7-m70-xdrive-review",
    "sourceName": "2024 BMW i7 M70 xDrive review | CarExpert",
    "imageSource": "https://images.carexpert.com.au/resize/3000/-/app/uploads/2023/09/2024_BMW_i7_M70_xDrive_Two_Tone_Liquid_Copper-Sapphire_Black-064.jpg"
  },
  {
    "id": "bmw-i7-cockpit",
    "vehicleId": "bmw7",
    "editionId": "bmw22",
    "variantId": "i7-60",
    "brand": "BMW",
    "model": "7 Series / i7 · i7 xDrive60",
    "year": "2022",
    "kind": "Production",
    "type": "Luxury sedan",
    "categories": [
      "Interior",
      "Dashboard",
      "HMI",
      "Steering wheel"
    ],
    "detail": "Launch i7 front cabin",
    "description": "BMW i7 xDrive60 Interior Overview. Source identifies this specific version or configuration.",
    "image": "assets/catalog/bmw-i7-cockpit.jpg",
    "source": "https://www.press.bmwgroup.com/korea/photo/detail/P90458233/The-new-BMW-i7-xDrive60-04-2022",
    "sourceName": "The new BMW i7 xDrive60 (04/2022).",
    "imageSource": "https://mediapool.bmwgroup.com/cache/P9/202204/P90458233/P90458233-the-new-bmw-i7-xdrive60-04-2022-2412px.jpg"
  },
  {
    "id": "bmw-m70-ext2",
    "vehicleId": "bmw7",
    "editionId": "bmw23",
    "variantId": "i7-m70",
    "brand": "BMW",
    "model": "7 Series / i7 · i7 M70 xDrive",
    "year": "2023",
    "kind": "Production",
    "type": "Luxury sedan",
    "categories": [
      "Exterior"
    ],
    "detail": "Exterior in motion",
    "description": "BMW i7 M70 xDrive in Desert Drive. Source identifies this specific version or configuration.",
    "image": "assets/catalog/bmw-m70-ext2.jpg",
    "source": "https://www.press.bmwgroup.com/global/photo/detail/P90500805/the-bmw-i7-m70-xdrive-04/2023",
    "sourceName": "The BMW i7 M70 xDrive (04/2023).",
    "imageSource": "https://mediapool.bmwgroup.com/cache/P9/202304/P90500805/P90500805-the-bmw-i7-m70-xdrive-04-2023-2249px.jpg"
  },
  {
    "id": "bmw-i7-exterior",
    "vehicleId": "bmw7",
    "editionId": "bmw22",
    "variantId": "i7-60",
    "brand": "BMW",
    "model": "7 Series / i7 · i7 xDrive60",
    "year": "2023",
    "kind": "Production",
    "type": "Luxury sedan",
    "categories": [
      "Exterior"
    ],
    "detail": "xDrive60 exterior",
    "description": "BMW i7 xDrive60 G70 on the Open Road. Source identifies this specific version or configuration.",
    "image": "assets/catalog/bmw-i7-exterior.jpg",
    "source": "https://zecar.com/ev-charging-guides/bmw/i7/2023/xdrive60-g70",
    "sourceName": "BMW i7 xDrive60 G70 Charging Guide: Time, Speed, Cost & Charger Type",
    "imageSource": "https://image.zecar.com/media/7eccff11-2417-4506-9efb-2d43404dfa5e.jpg"
  },
  {
    "id": "eqs450-cockpit",
    "vehicleId": "eqs",
    "editionId": "eqs-update",
    "variantId": "eqs450",
    "brand": "Mercedes-Benz",
    "model": "EQS Sedan · EQS 450 / 450+",
    "year": "2025",
    "kind": "Production",
    "type": "Luxury sedan",
    "categories": [
      "Interior",
      "Dashboard",
      "HMI",
      "Steering wheel"
    ],
    "detail": "Updated cockpit",
    "description": "2025 Mercedes‑Benz EQS450 Interior Overview. Source identifies this specific version or configuration.",
    "image": "assets/catalog/eqs450-cockpit.jpg",
    "source": "https://www.caranddriver.com/photos/g65898126/2025-mercedes-benz-eqs450-test-interior-gallery/",
    "sourceName": "View Interior Photos of the 2025 Mercedes-Benz EQS450",
    "imageSource": "https://hips.hearstapps.com/hmg-prod/images/2025-mercedes-benz-eqs-450-171-68adb07b96992.jpg?crop=0.8888888888888888xw%3A1xh%3Bcenter%2Ctop&resize=1200%3A%2A"
  },
  {
    "id": "eqs-amg-interior",
    "vehicleId": "eqs",
    "editionId": "eqs-launch",
    "variantId": "amg53",
    "brand": "Mercedes-Benz",
    "model": "EQS Sedan · Mercedes-AMG EQS 53 4MATIC+",
    "year": "2022",
    "kind": "Production",
    "type": "Luxury sedan",
    "categories": [
      "Interior",
      "Dashboard",
      "HMI"
    ],
    "detail": "AMG interior",
    "description": "Mercedes‑AMG EQS 53 High‑Performance Electric Sedan Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/eqs-amg-interior.jpg",
    "source": "https://www.carexpert.com.au/car-news/2022-mercedes-amg-eqs-53-production-starts",
    "sourceName": "2022 Mercedes-AMG EQS 53 production starts | CarExpert",
    "imageSource": "https://images.carexpert.com.au/resize/3000/-/app/uploads/2021/09/mercedes-benz-eqs-53-amg-7.jpg"
  },
  {
    "id": "eqs450-door",
    "vehicleId": "eqs",
    "editionId": "eqs-update",
    "variantId": "eqs450",
    "brand": "Mercedes-Benz",
    "model": "EQS Sedan · EQS 450 / 450+",
    "year": "2025",
    "kind": "Production",
    "type": "Luxury sedan",
    "categories": [
      "Door panel",
      "Interior",
      "CMF"
    ],
    "detail": "Front door panel",
    "description": "2025 Mercedes‑Benz EQS450 Door Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/eqs450-door.jpg",
    "source": "https://www.caranddriver.com/photos/g65898126/2025-mercedes-benz-eqs450-test-interior-gallery/",
    "sourceName": "View Interior Photos of the 2025 Mercedes-Benz EQS450",
    "imageSource": "https://hips.hearstapps.com/hmg-prod/images/2025-mercedes-benz-eqs-450-185-68adb074ce0da.jpg?crop=1xw%3A1xh%3Bcenter%2Ctop"
  },
  {
    "id": "eqs-amg-cockpit",
    "vehicleId": "eqs",
    "editionId": "eqs-launch",
    "variantId": "amg53",
    "brand": "Mercedes-Benz",
    "model": "EQS Sedan · Mercedes-AMG EQS 53 4MATIC+",
    "year": "2022",
    "kind": "Production",
    "type": "Luxury sedan",
    "categories": [
      "Interior",
      "Dashboard",
      "Steering wheel"
    ],
    "detail": "AMG driver environment",
    "description": "2022 Mercedes‑AMG EQS 53 4Matic Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/eqs-amg-cockpit.jpg",
    "source": "https://www.whichcar.com.au/reviews/2022-mercedes-amg-eqs53-4matic-review-launch",
    "sourceName": "2022 Mercedes-AMG EQS53 4Matic review",
    "imageSource": "https://media.whichcar.com.au/uploads/2022/06/6d2b80f5-MercedesAMGEQS53-14-scaled.jpg"
  },
  {
    "id": "eqs450-seats",
    "vehicleId": "eqs",
    "editionId": "eqs-update",
    "variantId": "eqs450",
    "brand": "Mercedes-Benz",
    "model": "EQS Sedan · EQS 450 / 450+",
    "year": "2025",
    "kind": "Production",
    "type": "Luxury sedan",
    "categories": [
      "Interior",
      "Seats"
    ],
    "detail": "Seat and cabin details",
    "description": "2025 Mercedes‑Benz EQS450 Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/eqs450-seats.jpg",
    "source": "https://www.caranddriver.com/photos/g65898126/2025-mercedes-benz-eqs450-test-interior-gallery/",
    "sourceName": "View Interior Photos of the 2025 Mercedes-Benz EQS450",
    "imageSource": "https://hips.hearstapps.com/hmg-prod/images/2025-mercedes-benz-eqs-450-177-68adb07529c06.jpg?crop=1xw%3A1xh%3Bcenter%2Ctop"
  },
  {
    "id": "eqs580-door",
    "vehicleId": "eqs",
    "editionId": "eqs-update",
    "variantId": "eqs580",
    "brand": "Mercedes-Benz",
    "model": "EQS Sedan · EQS 580 4MATIC",
    "year": "2025",
    "kind": "Production",
    "type": "Luxury sedan",
    "categories": [
      "Interior",
      "Door panel",
      "CMF"
    ],
    "detail": "Door-mounted controls",
    "description": "EQS 580 4MATIC Door Panel Controls. Source identifies this specific version or configuration.",
    "image": "assets/catalog/eqs580-door.webp",
    "source": "https://www.mercedes-benz.ca/en/vehicles/model/eqs/sedan/eqs580v4",
    "sourceName": "2025 EQS 580 4MATIC Sedan | Mercedes-Benz Canada",
    "imageSource": "https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/myco/my25/eqs-class/eqs-sedan/byo-options/MBCAN-2025-EQS-SEDAN-MP-090.jpg"
  },
  {
    "id": "eqs450-int2",
    "vehicleId": "eqs",
    "editionId": "eqs-update",
    "variantId": "eqs450",
    "brand": "Mercedes-Benz",
    "model": "EQS Sedan · EQS 450 / 450+",
    "year": "2025",
    "kind": "Production",
    "type": "Luxury sedan",
    "categories": [
      "Interior",
      "Center console"
    ],
    "detail": "Center console detail",
    "description": "2025 Mercedes‑Benz EQS450 Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/eqs450-int2.jpg",
    "source": "https://www.caranddriver.com/photos/g65898126/2025-mercedes-benz-eqs450-test-interior-gallery/",
    "sourceName": "View Interior Photos of the 2025 Mercedes-Benz EQS450",
    "imageSource": "https://hips.hearstapps.com/hmg-prod/images/2025-mercedes-benz-eqs-450-194-68adb075175d0.jpg?crop=1xw%3A1xh%3Bcenter"
  },
  {
    "id": "eqs450-ext",
    "vehicleId": "eqs",
    "editionId": "eqs-update",
    "variantId": "eqs450",
    "brand": "Mercedes-Benz",
    "model": "EQS Sedan · EQS 450 / 450+",
    "year": "2025",
    "kind": "Production",
    "type": "Luxury sedan",
    "categories": [
      "Exterior"
    ],
    "detail": "EQS 450+ exterior",
    "description": "Mercedes-Benz EQS 450+ Electric Sedan. Source identifies this specific version or configuration.",
    "image": "assets/catalog/eqs450-ext.png",
    "source": "https://www.auto.cl/nuevos/marcas/mercedes-benz/eqs-450/eqs-450-electrico-automatico-4x2-sedan",
    "sourceName": "MERCEDES-BENZ EQS 450+  EQS 450+ | 2025 Nuevo | auto",
    "imageSource": "https://assets.auto.cl/nvi/mercedes-benz-eqs-450-eqs-450-electrico-automatico-4x2-sedan-scgedJLHxawwkEkyKEeVCN.png"
  },
  {
    "id": "eqs450-rear",
    "vehicleId": "eqs",
    "editionId": "eqs-update",
    "variantId": null,
    "brand": "Mercedes-Benz",
    "model": "EQS Sedan",
    "year": "2025",
    "kind": "Production",
    "type": "Luxury sedan",
    "categories": [
      "Exterior"
    ],
    "detail": "Revised rear exterior",
    "description": "Mercedes‑Benz EQS 450+ Rear View. Exact configuration is not confirmed; retained at release level.",
    "image": "assets/catalog/eqs450-rear.jpg",
    "source": "https://response.jp/article/img/2024/12/01/389236/2061542.html",
    "sourceName": "［15秒でわかる］メルセデスベンツ『EQS』新型…ラグジュアリーと快適性を向上 1枚目の写真・画像 | レスポンス（Response.jp）",
    "imageSource": "https://response.jp/imgs/p/mSBHZs93KjT34JZkZm4W_4RJWEBBQkNERUZH/2061556.jpg"
  },
  {
    "id": "eqs450-pioneer-ext",
    "vehicleId": "eqs",
    "editionId": "eqs-launch",
    "variantId": "eqs450-pioneer",
    "brand": "Mercedes-Benz",
    "model": "EQS Sedan · EQS 450+ Pioneer",
    "year": "2022",
    "kind": "Production",
    "type": "Luxury sedan",
    "categories": [
      "Exterior"
    ],
    "detail": "Launch-era Pioneer specification",
    "description": "Mercedes‑EQ EQS 450+ Pioneer. Source identifies this specific version or configuration.",
    "image": "assets/catalog/eqs450-pioneer-ext.jpg",
    "source": "https://roadtest.u-car.com.tw/roadtest/article/71214",
    "sourceName": "就是要你體驗「智慧科技」─Mercedes-EQ EQS  450+ Pioneer試駕 | U-CAR試車",
    "imageSource": "https://image.cache.u-car.com.tw/articleimage_1103519.jpg"
  },
  {
    "id": "taycan-4s-int",
    "vehicleId": "taycan",
    "editionId": "taycan20",
    "variantId": "taycan4s20",
    "brand": "Porsche",
    "model": "Taycan · 4S",
    "year": "2020",
    "kind": "Production",
    "type": "Electric sports car",
    "categories": [
      "Interior",
      "Dashboard",
      "HMI",
      "Center console"
    ],
    "detail": "4S cabin",
    "description": "Porsche Taycan Performance Plus Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/taycan-4s-int.jpg",
    "source": "https://www.ashgood.co.uk/vehicle-details/used-porsche-taycan-performance-plus-4s-for-sale-ag-u3605/",
    "sourceName": "Used 2020 Porsche Taycan Performance Plus 4S For Sale in Buckinghamshire (U3605) | Ashgood",
    "imageSource": "https://f7432d8eadcf865aa9d9-9c672a3a4ecaaacdf2fee3b3e6fd2716.ssl.cf3.rackcdn.com/C2530/U3605/IMG_42932-large.jpg"
  },
  {
    "id": "taycan-turbos-door",
    "vehicleId": "taycan",
    "editionId": "taycan20",
    "variantId": "taycan-turbos20",
    "brand": "Porsche",
    "model": "Taycan · Turbo S",
    "year": "2020",
    "kind": "Production",
    "type": "Electric sports car",
    "categories": [
      "Door panel",
      "Interior",
      "CMF"
    ],
    "detail": "Turbo S door trim",
    "description": "2020 Porsche Taycan Turbo S Interior Door. Source identifies this specific version or configuration.",
    "image": "assets/catalog/taycan-turbos-door.jpg",
    "source": "https://www.drivehcc.com/vehicles/41/2020-porsche-taycan-turbo-s",
    "sourceName": "2020 Porsche Taycan | www.driveHCC.com",
    "imageSource": "https://cdn.dealeraccelerate.com/hcc/1/45/6149/1920x1440/2020-porsche-taycan-turbo-s"
  },
  {
    "id": "taycan-cross-ext",
    "vehicleId": "taycan",
    "editionId": "taycan24",
    "variantId": "taycan-turbo-ct",
    "brand": "Porsche",
    "model": "Taycan · Turbo Cross Turismo",
    "year": "2024",
    "kind": "Production",
    "type": "Electric sports car",
    "categories": [
      "Exterior"
    ],
    "detail": "Turbo Cross Turismo rear",
    "description": "2024 Porsche Taycan Turbo Cross Turismo Rear View. Source identifies this specific version or configuration.",
    "image": "assets/catalog/taycan-cross-ext.jpg",
    "source": "https://www.carsales.com.au/editorial/details/boosted-2024-porsche-taycan-ev-revealed-and-priced-144456/",
    "sourceName": "Boosted 2024 Porsche Taycan EV revealed and priced - carsales.com.au",
    "imageSource": "https://editorial.pxcrush.net/carsales/general/editorial/porsche-taycan-turbo-cross-turismo-driving-1.jpg?height=682&width=1024"
  },
  {
    "id": "taycan-4s-int2",
    "vehicleId": "taycan",
    "editionId": "taycan20",
    "variantId": "taycan4s20",
    "brand": "Porsche",
    "model": "Taycan · 4S",
    "year": "2020",
    "kind": "Production",
    "type": "Electric sports car",
    "categories": [
      "Interior",
      "Seats"
    ],
    "detail": "4S interior",
    "description": "2020 Porsche Taycan 4S Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/taycan-4s-int2.jpg",
    "source": "https://www.perfectautocollection.com/used-vehicle-2020-porsche-taycan-4s-c-2919/",
    "sourceName": "Used 2020 Porsche Taycan 4S  For Sale (Sold) | Perfect Auto Collection Stock #LSA50815",
    "imageSource": "https://www.perfectautocollection.com/imagetag/2919/5/f/Used-2020-Porsche-Taycan-4S-1701720149.jpg"
  },
  {
    "id": "taycan-sport-ext",
    "vehicleId": "taycan",
    "editionId": "taycan24",
    "variantId": "taycan4s-st",
    "brand": "Porsche",
    "model": "Taycan · 4S Sport Turismo",
    "year": "2025",
    "kind": "Production",
    "type": "Electric sports car",
    "categories": [
      "Exterior"
    ],
    "detail": "4S Sport Turismo profile",
    "description": "Porsche Taycan 4S Sport Turismo Side Profile. Source identifies this specific version or configuration.",
    "image": "assets/catalog/taycan-sport-ext.webp",
    "source": "https://www.porsche.com/germany/models/taycan/taycan-sport-turismo-models/taycan-4s-sport-turismo/",
    "sourceName": "Porsche Taycan 4S Sport Turismo | Porsche Deutschland",
    "imageSource": "https://a.storyblok.com/f/322327/1700x1301/51b229ec32/ta24q3iix0003-taycan-4s-sport-turismo-side.jpg/m/990x673/smart/filters%3Aformat%28webp%29?dpl=dpl_9A8NYGWRmqpWWWcRFM6yoioLrazQ"
  },
  {
    "id": "taycan-sport-ext2",
    "vehicleId": "taycan",
    "editionId": "taycan24",
    "variantId": "taycan4s-st",
    "brand": "Porsche",
    "model": "Taycan · 4S Sport Turismo",
    "year": "2025",
    "kind": "Production",
    "type": "Electric sports car",
    "categories": [
      "Exterior"
    ],
    "detail": "4S Sport Turismo exterior",
    "description": "2025 Porsche Taycan 4S Sport Turismo in Action. Source identifies this specific version or configuration.",
    "image": "assets/catalog/taycan-sport-ext2.jpg",
    "source": "https://paultan.org/2024/02/07/2025-porsche-taycan-facelift-range-now-up-to-678-km-320-kw-dc-fast-charging-up-to-952-ps-on-turbo-s/2025-porsche-taycan-4s-sport-turismo-1/",
    "sourceName": "2025 Porsche Taycan 4S Sport Turismo 1 - Paul Tan's Automotive News",
    "imageSource": "https://paultan.org/image/2024/02/2025-Porsche-Taycan-4S-Sport-Turismo-1.jpg"
  },
  {
    "id": "lm-exec-rear",
    "vehicleId": "lexuslm",
    "editionId": "lm23",
    "variantId": "lm-exec",
    "brand": "Lexus",
    "model": "LM · LM500h EXECUTIVE (4 seats)",
    "year": "2023",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Rear cabin",
      "Interior",
      "Seats",
      "HMI"
    ],
    "detail": "Four-seat rear suite",
    "description": "Lexus LM500h “EXECUTIVE” Rear Cabin. Source identifies this specific version or configuration.",
    "image": "assets/catalog/lm-exec-rear.jpg",
    "source": "https://car.watch.impress.co.jp/docs/news/1540250.html",
    "sourceName": "レクサス、新型「LM」国内仕様を受注開始 ショーファードリブンに特化した4座仕様で2000万円 - Car Watch",
    "imageSource": "https://asset.watch.impress.co.jp/img/car/docs/1540/250/c07_l.jpg"
  },
  {
    "id": "lm-l-six",
    "vehicleId": "lexuslm",
    "editionId": "lm24",
    "variantId": "lm-l",
    "brand": "Lexus",
    "model": "LM · LM500h version L (6 seats)",
    "year": "2024",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Rear cabin",
      "Interior",
      "Seats"
    ],
    "detail": "Six-seat rear cabin",
    "description": "Lexus LM500h “version L” Six-Seat Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/lm-l-six.jpg",
    "source": "https://car.watch.impress.co.jp/docs/news/photo/1591876.html",
    "sourceName": "ちょっと写真で見る レクサス「LM500h“version L”（6座仕様）」-Car Watch",
    "imageSource": "https://asset.watch.impress.co.jp/img/car/docs/1591/876/009_l.jpg"
  },
  {
    "id": "lm-exec-front",
    "vehicleId": "lexuslm",
    "editionId": "lm23",
    "variantId": "lm-exec",
    "brand": "Lexus",
    "model": "LM · LM500h EXECUTIVE (4 seats)",
    "year": "2023",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Interior",
      "Dashboard",
      "HMI",
      "Steering wheel"
    ],
    "detail": "Executive front cabin",
    "description": "Lexus LM 500h Executive 4WD Front Cabin. Source identifies this specific version or configuration.",
    "image": "assets/catalog/lm-exec-front.jpg",
    "source": "https://arcg.jp/stocklist/detail/U00050592428/",
    "sourceName": "レクサス LM 500hエグゼクティブ 4WDの車両詳細｜アークギャラリー｜オフィシャルサイト",
    "imageSource": "https://arcg.jp/images/car/U00050592428/XL/U00050592428_31_001.jpg"
  },
  {
    "id": "lm-exec-rear2",
    "vehicleId": "lexuslm",
    "editionId": "lm23",
    "variantId": "lm-exec",
    "brand": "Lexus",
    "model": "LM · LM500h EXECUTIVE (4 seats)",
    "year": "2024",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Rear cabin",
      "Seats",
      "Interior"
    ],
    "detail": "Executive rear seating",
    "description": "Lexus LM500h “EXECUTIVE” Rear Cabin. Source identifies this specific version or configuration.",
    "image": "assets/catalog/lm-exec-rear2.jpg",
    "source": "https://moment.lexus-fs.jp/general/car/20240425-05/",
    "sourceName": "LM500h “EXECUTIVE”・LM500h “EXECUTIVE”フォトシューティング＠東京・千葉 ～ Car│moment NEWS",
    "imageSource": "https://moment.lexus-fs.jp/assets/img/articles/20240425-05/08.jpg"
  },
  {
    "id": "lm-l-ext",
    "vehicleId": "lexuslm",
    "editionId": "lm24",
    "variantId": "lm-l",
    "brand": "Lexus",
    "model": "LM · LM500h version L (6 seats)",
    "year": "2024",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Exterior"
    ],
    "detail": "Version L exterior",
    "description": "Lexus LM 500h Luxury Hybrid Minivan. Source identifies this specific version or configuration.",
    "image": "assets/catalog/lm-l-ext.jpg",
    "source": "https://lexus.jp/models/lm/features/price_package/",
    "sourceName": "LEXUS LM｜価格・パッケージ比較",
    "imageSource": "https://lexus.jp/models/lm/images/features/price_package/exterior_sp/exterior_sp02_500h_versionL.jpg?ver=3"
  },
  {
    "id": "lm-exec-ext",
    "vehicleId": "lexuslm",
    "editionId": "lm23",
    "variantId": "lm-exec",
    "brand": "Lexus",
    "model": "LM · LM500h EXECUTIVE (4 seats)",
    "year": "2023",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Exterior"
    ],
    "detail": "Executive exterior",
    "description": "Lexus LM500h Luxury Minivan. Source identifies this specific version or configuration.",
    "image": "assets/catalog/lm-exec-ext.jpg",
    "source": "https://www.watch.impress.co.jp/docs/news/1540512.html",
    "sourceName": "レクサス、新型ミニバン「LM」発売 2000万円から - Impress Watch",
    "imageSource": "https://www.watch.impress.co.jp/img/ipw/list/1540/512/lexus00.jpg"
  },
  {
    "id": "lm-l-int",
    "vehicleId": "lexuslm",
    "editionId": "lm24",
    "variantId": "lm-l",
    "brand": "Lexus",
    "model": "LM · LM500h version L (6 seats)",
    "year": "2024",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Interior",
      "Seats"
    ],
    "detail": "Version L production interior",
    "description": "Lexus LM 500h Version L 4WD Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/lm-l-int.jpg",
    "source": "https://arcg.jp/stocklist/detail/U00047889021/",
    "sourceName": "レクサス LM 500hバージョンL 4WDの車両詳細｜アークギャラリー｜オフィシャルサイト",
    "imageSource": "https://arcg.jp/images/car/U00047889021/XL/U00047889021_33_001.jpg"
  },
  {
    "id": "lm-l-int2",
    "vehicleId": "lexuslm",
    "editionId": "lm24",
    "variantId": "lm-l",
    "brand": "Lexus",
    "model": "LM · LM500h version L (6 seats)",
    "year": "2024",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Interior"
    ],
    "detail": "Version L cabin detail",
    "description": "Lexus LM 500h Version L 4WD Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/lm-l-int2.jpg",
    "source": "https://arcg.jp/gallery/detail/U00047640843/",
    "sourceName": "レクサス LM 500hバージョンL 4WDの車両詳細｜アークギャラリー｜オフィシャルサイト",
    "imageSource": "https://arcg.jp/images/car/U00047640843/XL/U00047640843_35_001.jpg"
  },
  {
    "id": "kia-light",
    "vehicleId": "kiaev9",
    "editionId": "ev9-24",
    "variantId": "ev9-light",
    "brand": "Kia",
    "model": "EV9 · Light",
    "year": "2024",
    "kind": "Production",
    "type": "Electric SUV",
    "categories": [
      "Interior",
      "Dashboard",
      "Seats"
    ],
    "detail": "Light trim cabin layout (cutaway visualization)",
    "description": "Kia EV9 Ivory Silver Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/kia-light.jpg",
    "source": "https://www.kia.co.nz/vehicles/ev9/",
    "sourceName": "EV9 · Movement that inspires",
    "imageSource": "https://www.kia.co.nz/assets/Uploads/_resampled/FillWyIxNDIwIiwiOTQwIl0/Light-interior.jpg"
  },
  {
    "id": "kia-int-hk",
    "vehicleId": "kiaev9",
    "editionId": "ev9-24",
    "variantId": null,
    "brand": "Kia",
    "model": "EV9",
    "year": "2024",
    "kind": "Production",
    "type": "Electric SUV",
    "categories": [
      "Interior",
      "Seats"
    ],
    "detail": "EV9 full cabin layout (cutaway visualization)",
    "description": "Kia EV9 2024 Interior. Exact configuration is not confirmed; retained at release level.",
    "image": "assets/catalog/kia-int-hk.jpg",
    "source": "https://www.kia.com/hk/en/showroom/ev9/gallery.html",
    "sourceName": "Kia EV9 2024 | Gallery | Electric SUV | Kia Hong Kong",
    "imageSource": "https://www.kia.com/content/dam/kwcms/gt/en/images/showroom/EV9-MV-24my/Gallery/int/EV9_MV-24my-thum-interior-03.jpg"
  },
  {
    "id": "kia-wind",
    "vehicleId": "kiaev9",
    "editionId": "ev9-24",
    "variantId": "ev9-wind",
    "brand": "Kia",
    "model": "EV9 · Wind AWD",
    "year": "2024",
    "kind": "Production",
    "type": "Electric SUV",
    "categories": [
      "Interior",
      "Dashboard",
      "Steering wheel"
    ],
    "detail": "Wind AWD cockpit",
    "description": "2024 Kia EV9 Wind AWD Interior Overview. Source identifies this specific version or configuration.",
    "image": "assets/catalog/kia-wind.jpg",
    "source": "https://www.expertautogroup.net/details-2024-kia-ev9-wind_awd-used-kndaffs53r6029744.html",
    "sourceName": "2024 Used KIA EV9 Wind AWD at Expert Auto Group Inc Serving Pompano Beach, FL, IID 22975723",
    "imageSource": "https://cdn.ebizautos.media/used-2024-kia-ev9-windawd-10544-22975723-27-640.jpg"
  },
  {
    "id": "kia-gt-ext",
    "vehicleId": "kiaev9",
    "editionId": "ev9-24",
    "variantId": "ev9-gt",
    "brand": "Kia",
    "model": "EV9 · GT-Line",
    "year": "2024",
    "kind": "Production",
    "type": "Electric SUV",
    "categories": [
      "Exterior"
    ],
    "detail": "GT-Line exterior",
    "description": "Kia EV9 GT-line Finalist. Source identifies this specific version or configuration.",
    "image": "assets/catalog/kia-gt-ext.jpg",
    "source": "https://www.cars.co.za/motoring-news/europes-2024-car-of-the-year-7-finalists-revealed/194009/",
    "sourceName": "Europe's 2024 Car of the Year: 7 finalists revealed",
    "imageSource": "https://img-ik.cars.co.za/news-site-za/images/2023/11/2023-kia-ev9.jpg?tr=w-800"
  },
  {
    "id": "kia-gt-ext2",
    "vehicleId": "kiaev9",
    "editionId": "ev9-24",
    "variantId": "ev9-gt",
    "brand": "Kia",
    "model": "EV9 · GT-Line",
    "year": "2024",
    "kind": "Production",
    "type": "Electric SUV",
    "categories": [
      "Exterior"
    ],
    "detail": "GT-Line UK exterior",
    "description": "2024 Kia EV9 GT-line UK Version. Source identifies this specific version or configuration.",
    "image": "assets/catalog/kia-gt-ext2.jpg",
    "source": "https://www.dailyrevs.com/listings/2024-kia-ev9-gt-line-uk-version",
    "sourceName": "2024 Kia EV9 GT-line UK Version - Stunning HD Photos, Videos, Specs, Features & Price - DailyRevs",
    "imageSource": "https://netcarflix.sfo2.cdn.digitaloceanspaces.com/0000/v3/Kia/64a6871eec034abb7ef530fc/2024-ev9-gt-line-uk-version-kia-8cwvq07sts7z4lktn.jpeg"
  },
  {
    "id": "volvo-ext",
    "vehicleId": "volvoex90",
    "editionId": "ex90-25",
    "variantId": "ex90-twin",
    "brand": "Volvo",
    "model": "EX90 · Twin Motor Ultra",
    "year": "2025",
    "kind": "Production",
    "type": "Electric SUV",
    "categories": [
      "Exterior"
    ],
    "detail": "Twin Motor Ultra exterior",
    "description": "Volvo EX90 Twin Motor Ultra Electric SUV. Source identifies this specific version or configuration.",
    "image": "assets/catalog/volvo-ext.jpg",
    "source": "https://www.wayke.se/objekt/2fb5ad40-2258-435e-9d3c-68335b92373f/volvo-ex90-twin-motor-ultra-7-sates-automat",
    "sourceName": "Volvo EX90 (NNN12L) - Wayke",
    "imageSource": "https://cdn.wayke.se/cfit/7568463c7d9645dda335fa4905ece318/07261c03673f4d6ab1d0e92ff7d2679c?h=630&w=1200"
  },
  {
    "id": "volvo-int",
    "vehicleId": "volvoex90",
    "editionId": "ex90-25",
    "variantId": "ex90-performance",
    "brand": "Volvo",
    "model": "EX90 · Twin Motor Performance Ultra",
    "year": "2025",
    "kind": "Production",
    "type": "Electric SUV",
    "categories": [
      "Interior",
      "Dashboard",
      "HMI"
    ],
    "detail": "Ultra Performance interior",
    "description": "Volvo EX90 Ultra Twin Motor Performance Cabin Overview. Source identifies this specific version or configuration.",
    "image": "assets/catalog/volvo-int.jpg",
    "source": "https://www.carsales.com.au/editorial/details/volvo-ex90-ultra-twin-motor-performance-150167/",
    "sourceName": "Volvo EX90 Ultra Twin Motor Performance 2025 Review - carsales.com.au",
    "imageSource": "https://editorial.pxcrush.net/carsales/general/editorial/2025-volvo-ex90-ultra-twin-motor-performance-23.jpg?height=682&width=1024"
  },
  {
    "id": "range-suite",
    "vehicleId": "rangerover",
    "editionId": "range23",
    "variantId": "range-suite",
    "brand": "Land Rover",
    "model": "Range Rover · SV Signature Suite",
    "year": "2023",
    "kind": "Production",
    "type": "Luxury SUV",
    "categories": [
      "Interior",
      "Rear cabin",
      "Seats",
      "Center console"
    ],
    "detail": "SV Signature Suite",
    "description": "Range Rover SV Signature Suite Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/range-suite.jpg",
    "source": "https://media.landrover.com/news/2022/01/new-range-rover-orders-open-flagship-sv-model-and-extended-range-plug-hybrid-70-miles",
    "sourceName": "NEW RANGE ROVER: ORDERS OPEN FOR FLAGSHIP SV MODEL AND EXTENDED RANGE PLUG-IN HYBRID WITH UP TO 70 MILES OF EV RANGE | Land Rover Media Newsroom",
    "imageSource": "https://media.production.jlrms.com/styles/low_res/s3/2022-01-24/image/70b2489f-7067-45ed-8090-e2b76379e2b3/RR_23MY_LWB_SV_Serenity_SigSuite_270122.jpg?VersionId=z._AkmOhH7l0xPJFLMR0MFtgCJvFfI1C&itok=xTLXHW86"
  },
  {
    "id": "range-rear",
    "vehicleId": "rangerover",
    "editionId": "range23",
    "variantId": "range-sv",
    "brand": "Land Rover",
    "model": "Range Rover · SV",
    "year": "2023",
    "kind": "Production",
    "type": "Luxury SUV",
    "categories": [
      "Interior",
      "Rear cabin",
      "Seats"
    ],
    "detail": "SV executive rear cabin",
    "description": "Range Rover SV Executive Rear Cabin. Source identifies this specific version or configuration.",
    "image": "assets/catalog/range-rear.jpg",
    "source": "https://www.mansworldindia.com/wheels/succession-sunday-with-the-range-rover-sv",
    "sourceName": "Succession Sunday With The Range Rover SV",
    "imageSource": "https://d12d6l12s3d372.cloudfront.net/RR_23_MY_SV_SERENITY_P530_LWB_14_INTERIOR_070422_1024x726_98672d841a.jpg"
  },
  {
    "id": "range-table",
    "vehicleId": "rangerover",
    "editionId": "range23",
    "variantId": "range-suite",
    "brand": "Land Rover",
    "model": "Range Rover · SV Signature Suite",
    "year": "2023",
    "kind": "Production",
    "type": "Luxury SUV",
    "categories": [
      "Interior",
      "Rear cabin",
      "Center console"
    ],
    "detail": "Signature Suite rear table",
    "description": "Range Rover SV Rear Seat Table. Source identifies this specific version or configuration.",
    "image": "assets/catalog/range-table.jpg",
    "source": "https://www.rangerover.com/en-au/range-rover/sv-gallery.html",
    "sourceName": "Range Rover SV 2026 | Gallery | Exclusive luxury",
    "imageSource": "https://jlr.scene7.com/is/image/jlr/L460_22MY_SV_022_GLHD"
  },
  {
    "id": "range-ext",
    "vehicleId": "rangerover",
    "editionId": "range23",
    "variantId": null,
    "brand": "Land Rover",
    "model": "Range Rover",
    "year": "2023",
    "kind": "Production",
    "type": "Luxury SUV",
    "categories": [
      "Exterior"
    ],
    "detail": "Range Rover SV exterior",
    "description": "Range Rover SV Luxury SUV. Exact configuration is not confirmed; retained at release level.",
    "image": "assets/catalog/range-ext.webp",
    "source": "https://www.landrover.com.tr/range-rover/range-rover/sv",
    "sourceName": "Range Rover SV - Range Rover - Land Rover",
    "imageSource": "https://media.cdn-jaguarlandrover.com/api/v2/images/78412/w/1600/h/900.jpg"
  },
  {
    "id": "batur-conv-ext",
    "vehicleId": "batur",
    "editionId": "batur24",
    "variantId": "batur-conv",
    "brand": "Bentley",
    "model": "Batur / Mulliner · Batur Convertible",
    "year": "2025",
    "kind": "Production",
    "type": "Grand tourer",
    "categories": [
      "Exterior"
    ],
    "detail": "Batur Convertible exterior",
    "description": "2025 Bentley Batur Convertible. Source identifies this specific version or configuration.",
    "image": "assets/catalog/batur-conv-ext.jpg",
    "source": "https://www.carsales.com.au/editorial/details/2025-bentley-batur-convertible-revealed-145806/",
    "sourceName": "2025 Bentley Batur Convertible revealed - carsales.com.au",
    "imageSource": "https://editorial.pxcrush.net/carsales/general/editorial/bentley-batur-convertible-4.jpg?height=682&width=1024"
  },
  {
    "id": "batur-conv-int",
    "vehicleId": "batur",
    "editionId": "batur24",
    "variantId": "batur-conv",
    "brand": "Bentley",
    "model": "Batur / Mulliner · Batur Convertible",
    "year": "2024",
    "kind": "Production",
    "type": "Grand tourer",
    "categories": [
      "Interior",
      "Seats",
      "CMF"
    ],
    "detail": "Convertible interior concept specification",
    "description": "Bentley Batur Convertible Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/batur-conv-int.webp",
    "source": "https://www.bisiluro.com/blog/discover-the-exquisite-batur-convertible-bentley-motors-launches-a-new-era-of-luxury-and-power-with-its-latest-coachbuilt-creation",
    "sourceName": "Bentley Unveils Batur Convertible: A New Coachbuilt Era of Luxury and Performance — Bisiluro",
    "imageSource": "https://images.squarespace-cdn.com/content/v1/64a6c2efc53ab259ae3c7ddb/1715102655944-4LIZGSLWA9IP5AJOAH90/BaturConvertible-11.jpg"
  },
  {
    "id": "batur-one-int",
    "vehicleId": "batur",
    "editionId": "batur24",
    "variantId": "batur-one",
    "brand": "Bentley",
    "model": "Batur / Mulliner · One plus One commission",
    "year": "2025",
    "kind": "Production",
    "type": "Grand tourer",
    "categories": [
      "Interior",
      "Seats",
      "CMF"
    ],
    "detail": "One plus One commission",
    "description": "Bentley Batur Convertible ‘One plus One’ Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/batur-one-int.jpg",
    "source": "https://www.bentleymedia.com/en/newsitem/1729-one-plus-one-first-batur-convertible-produced-by-mulliner",
    "sourceName": "Bentley News 2025 : One plus One: First Batur Convertible produced by Mulliner",
    "imageSource": "https://www.bentleymedia.com/image/f7758b3c-7134-4833-8cd5-56763ac6ec91?anchor=middlecenter&bgcolor=Transparent&borderWidth=0&crop=0%2C0%2C0%2C0&height=800&mode=max&width=800"
  },
  {
    "id": "batur-coupe-int",
    "vehicleId": "batur",
    "editionId": "batur22",
    "variantId": "batur-coupe",
    "brand": "Bentley",
    "model": "Batur / Mulliner · Batur Coupé",
    "year": "2023",
    "kind": "Production",
    "type": "Grand tourer",
    "categories": [
      "Interior",
      "Dashboard",
      "Steering wheel",
      "CMF"
    ],
    "detail": "Batur coupé cockpit",
    "description": "2023 Bentley Mulliner Batur Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/batur-coupe-int.jpg",
    "source": "https://www.autobics.com/2022/08/2023-bentley-mulliner-batur-video-images-design-features/",
    "sourceName": "2023 Bentley Mulliner Batur; just 18 series examples to be made | AUTOBICS",
    "imageSource": "https://www.autobics.com/wp-content/uploads/2022/08/2023-Bentley-Mulliner-Batur-Interior.jpg"
  },
  {
    "id": "x9-long-seats",
    "vehicleId": "xpengx9",
    "editionId": "x9-25",
    "variantId": null,
    "brand": "XPeng",
    "model": "X9",
    "year": "2025",
    "kind": "Production",
    "type": "Electric MPV",
    "categories": [
      "Seats",
      "Interior",
      "Rear cabin"
    ],
    "detail": "Long Range rear lounge (market specification not confirmed)",
    "description": "XPENG X9 Second-Row Luxury Seating. Exact configuration is not confirmed; retained at release level.",
    "image": "assets/catalog/x9-long-seats.jpg",
    "source": "https://www.oneshift.com/articles/car-reviews/xpeng-x9-long-range-review-the-jetsons-family-transport/",
    "sourceName": "XPENG X9 Long Range Review: The Jetsons' Family Transport | OneShift by Carousell",
    "imageSource": "https://cdn.sanity.io/images/otg9j4oh/production-v3/bff89519ffe296f02b937724118be9863c1245b9-2048x1365.jpg"
  },
  {
    "id": "x9-702-door",
    "vehicleId": "xpengx9",
    "editionId": "x9-25",
    "variantId": "x9-702max",
    "brand": "XPeng",
    "model": "X9 · 702 AWD High Performance Max",
    "year": "2025",
    "kind": "Production",
    "type": "Electric MPV",
    "categories": [
      "Door panel",
      "Interior",
      "Rear cabin"
    ],
    "detail": "702 AWD rear door area",
    "description": "XPeng X9 Rear Passenger Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/x9-702-door.jpg",
    "source": "https://photo.yiche.com/photo/show_9949_12857631/",
    "sourceName": "【小鹏X9纯电版 702 四驱高性能 Max驾驶员侧后车门图片-汽车图片大全】-易车",
    "imageSource": "https://img4.bitautoimg.com/autoalbum/files/20250420/450/202504202190508757945098126_12857631_22.jpg"
  },
  {
    "id": "x9-2025-cabin",
    "vehicleId": "xpengx9",
    "editionId": "x9-25",
    "variantId": null,
    "brand": "XPeng",
    "model": "X9",
    "year": "2025",
    "kind": "Production",
    "type": "Electric MPV",
    "categories": [
      "Interior",
      "Rear cabin",
      "Seats"
    ],
    "detail": "Updated X9 second-row lounge",
    "description": "2025 Xpeng X9 Premium Cabin. Exact configuration is not confirmed; retained at release level.",
    "image": "assets/catalog/x9-2025-cabin.jpg",
    "source": "https://www.portfoliomagsg.com/article/2025-xpeng-x9-luxury-electric-mpv-redefined.html",
    "sourceName": "2025 Xpeng X9: Luxury Electric MPV Redefined | PORTFOLIO Magazine",
    "imageSource": "https://www.portfoliomagsg.com/media/uploads/Copy%20of%2016.jpg"
  },
  {
    "id": "x9-2024-cabin",
    "vehicleId": "xpengx9",
    "editionId": "x9-24",
    "variantId": null,
    "brand": "XPeng",
    "model": "X9",
    "year": "2024",
    "kind": "Production",
    "type": "Electric MPV",
    "categories": [
      "Interior",
      "Rear cabin",
      "Seats"
    ],
    "detail": "2024 X9 cabin layout (cutaway visualization)",
    "description": "XPeng X9 VIP Shuttle Interior. Exact configuration is not confirmed; retained at release level.",
    "image": "assets/catalog/x9-2024-cabin.jpg",
    "source": "https://www.xiaopeng.com/news/company_news/5405.html",
    "sourceName": "小鹏X9成为中国新材料产业发展大会官方用车-小鹏汽车官网",
    "imageSource": "https://xps01.xiaopeng.com/cms/content/pic/2024/11-06/10-21-390435-1301227012.jpg"
  },
  {
    "id": "x9-2025-door",
    "vehicleId": "xpengx9",
    "editionId": "x9-25",
    "variantId": null,
    "brand": "XPeng",
    "model": "X9",
    "year": "2025",
    "kind": "Production",
    "type": "Electric MPV",
    "categories": [
      "Door panel",
      "Interior",
      "Rear cabin"
    ],
    "detail": "Second-row door and cabin",
    "description": "XPeng X9 Second-Row Interior. Exact configuration is not confirmed; retained at release level.",
    "image": "assets/catalog/x9-2025-door.webp",
    "source": "https://www.bitauto.com/global/xpeng/x9/image-12258-s1114-g8-a1-p1/",
    "sourceName": "[XPeng X9]-Rear door-Images | BitAuto Global",
    "imageSource": "https://global-img.bitauto.com/usercenter/autoalbum/20250407/261/w1200_yichecar_402150026109702.jpg.webp"
  },
  {
    "id": "x9-2025-ext",
    "vehicleId": "xpengx9",
    "editionId": "x9-25",
    "variantId": null,
    "brand": "XPeng",
    "model": "X9",
    "year": "2025",
    "kind": "Production",
    "type": "Electric MPV",
    "categories": [
      "Exterior"
    ],
    "detail": "2025 X9 exterior",
    "description": "2025 XPeng X9 Electric MPV. Exact configuration is not confirmed; retained at release level.",
    "image": "assets/catalog/x9-2025-ext.webp",
    "source": "https://www.bitauto.com/article/100399591002/",
    "sourceName": "智驾配置升级，2025款小鹏X9预售39.98万起 | BitAuto",
    "imageSource": "https://global-img.bitauto.com/usercenter/yhzx/20250412/858/w1200_yichecar_445579185802849.jpg.webp"
  },
  {
    "id": "x9-malaysia-ext",
    "vehicleId": "xpengx9",
    "editionId": "x9-25",
    "variantId": "x9-mypro",
    "brand": "XPeng",
    "model": "X9 · Standard Range 2WD Pro",
    "year": "2025",
    "kind": "Production",
    "type": "Electric MPV",
    "categories": [
      "Exterior"
    ],
    "detail": "Malaysia Standard Range 2WD Pro exterior",
    "description": "2025 Xpeng X9 Standard Range 2WD Pro. Source identifies this specific version or configuration.",
    "image": "assets/catalog/x9-malaysia-ext.jpg",
    "source": "https://www.pcauto.com/my/cars/xpeng/x9/variant-2025-xpeng-x9-standard-range-2wd-pro",
    "sourceName": "Malaysia 2025 Xpeng X9 Standard Range 2WD Pro Price, Features, Pros and Cons to Explore",
    "imageSource": "https://img.pcauto.com/model/images/modelPic/my/2025/03/737/490883595_1742288545810.jpg"
  },
  {
    "id": "x9-2025-ext2",
    "vehicleId": "xpengx9",
    "editionId": "x9-25",
    "variantId": null,
    "brand": "XPeng",
    "model": "X9",
    "year": "2025",
    "kind": "Production",
    "type": "Electric MPV",
    "categories": [
      "Exterior"
    ],
    "detail": "Updated exterior design",
    "description": "2025 XPeng X9 Electric MPV. Exact configuration is not confirmed; retained at release level.",
    "image": "assets/catalog/x9-2025-ext2.webp",
    "source": "https://www.bitauto.com/news/100199572917.html",
    "sourceName": "399,800 RMB, 2025 XPeng X9 officially starts presale | BitAuto",
    "imageSource": "https://global-img.bitauto.com/usercenter/yhzx/20250409/36/w1200_yichecar_417953003640686.jpg.webp"
  },
  {
    "id": "009-grand-int",
    "vehicleId": "zeekr009",
    "editionId": "00924",
    "variantId": "009-grand",
    "brand": "Zeekr",
    "model": "009 · 009 Grand (4 seats)",
    "year": "2024",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Interior",
      "Rear cabin",
      "Seats"
    ],
    "detail": "009 Grand private rear lounge",
    "description": "Zeekr 009 Grand Deluxe MPV Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/009-grand-int.jpg",
    "source": "https://www.autofutures.tv/topics/china-s-zeekr-presents-deluxe-version-of-its-mpv-named-the-009-grand/s/e8bf152e-2a4a-42ad-9728-b6652b73710b",
    "sourceName": "China's Zeekr Presents Deluxe Version of its MPV Named the 009 Grand",
    "imageSource": "https://preview.thenewsmarket.com/Previews/ATFR/StillAssets/640x480/666300.jpg"
  },
  {
    "id": "009-grand-cabin",
    "vehicleId": "zeekr009",
    "editionId": "00924",
    "variantId": "009-grand",
    "brand": "Zeekr",
    "model": "009 · 009 Grand (4 seats)",
    "year": "2024",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Interior",
      "Rear cabin",
      "HMI",
      "Seats"
    ],
    "detail": "Grand rear entertainment cabin",
    "description": "Zeekr 009 Grand Rear Cabin Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/009-grand-cabin.webp",
    "source": "https://vnauto.net/2024/04/23/zeekr-009-grand-debuts-chinas-rolls-royce-of-minivans/",
    "sourceName": "Zeekr 009 Grand Debuts: China’s ‘Rolls-Royce of Minivans’ - vnauto.net",
    "imageSource": "https://cms-i.autodaily.vn/du-lieu/2024/04/20/zeekr-009-grand-419-22-1536x1025.webp"
  },
  {
    "id": "009-grand-collector-ext",
    "vehicleId": "zeekr009",
    "editionId": "00925",
    "variantId": "009-collector",
    "brand": "Zeekr",
    "model": "009 · 009 Grand Collector’s Edition",
    "year": "2025",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Exterior"
    ],
    "detail": "Grand Collector’s Edition",
    "description": "Zeekr 009 Grand Collector Edition Luxury MPV. Source identifies this specific version or configuration.",
    "image": "assets/catalog/009-grand-collector-ext.jpg",
    "source": "https://xehay.vn/zeekr-009-grand-collector-edition-trinh-lang-mpv-dien-hang-sang-duoc-ma-vang-24k.html",
    "sourceName": "Zeekr 009 Grand Collector Edition trình làng: MPV hạng sang được mạ vàng 24K",
    "imageSource": "https://xehay.vn/uploads/images/2025/4/04/xehay_%20Zeekr%20009%20Grand_210425_o.jpg"
  },
  {
    "id": "009-2024-ext",
    "vehicleId": "zeekr009",
    "editionId": "00924",
    "variantId": "009-six",
    "brand": "Zeekr",
    "model": "009 · 009 (6 seats)",
    "year": "2024",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Exterior"
    ],
    "detail": "Updated six-seat exterior",
    "description": "2024 Zeekr ALL NEW 009 Electric MPV. Source identifies this specific version or configuration.",
    "image": "assets/catalog/009-2024-ext.png",
    "source": "https://www.cieauto.com/products/2024-zeekr-all-new-009-6-seat-108kwh-awd",
    "sourceName": "2024 Zeekr ALL NEW 009 6-seat 108kWh AWD Electric MPV | Luxury Comfort & Advanced Performance",
    "imageSource": "https://img.staticdj.com/7dca58d3e82cc62e7077b7bb718618dd.png"
  },
  {
    "id": "009-rhd-ext",
    "vehicleId": "zeekr009",
    "editionId": "00924",
    "variantId": "009-rhd",
    "brand": "Zeekr",
    "model": "009 · 009 RHD",
    "year": "2024",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Exterior"
    ],
    "detail": "Singapore RHD exterior",
    "description": "Zeekr 009 Luxury Electric MPV. Source identifies this specific version or configuration.",
    "image": "assets/catalog/009-rhd-ext.jpg",
    "source": "https://www.zeekrlife.com/en-sg/models/009",
    "sourceName": "Zeekr 009｜Pure Electric Luxury MPV | Zeekr Singapore",
    "imageSource": "https://www.datocms-assets.com/145936/1732186533-green-rhd-zeekr-009-right-45.jpg?auto=format"
  },
  {
    "id": "batur-coupe-ext",
    "vehicleId": "batur",
    "editionId": "batur22",
    "variantId": "batur-coupe",
    "brand": "Bentley",
    "model": "Batur / Mulliner · Batur Coupé",
    "year": "2022",
    "kind": "Production",
    "type": "Grand tourer",
    "categories": [
      "Exterior"
    ],
    "detail": "Mulliner coupé exterior",
    "description": "Bentley Mulliner Batur Coupe. Source identifies this specific version or configuration.",
    "image": "assets/catalog/batur-coupe-ext.jpg",
    "source": "https://uncrate.com/bentley-mulliner-batur-coupe/",
    "sourceName": "Bentley Mulliner Batur Coupe | Uncrate",
    "imageSource": "https://uncrate.com/p/2022/08/bentley-mulliner-batur-4.jpg"
  },
  {
    "id": "batur-coupe-ext2",
    "vehicleId": "batur",
    "editionId": "batur22",
    "variantId": "batur-coupe",
    "brand": "Bentley",
    "model": "Batur / Mulliner · Batur Coupé",
    "year": "2022",
    "kind": "Production",
    "type": "Grand tourer",
    "categories": [
      "Exterior"
    ],
    "detail": "Batur coupé on road",
    "description": "Bentley Mulliner Batur on the Road. Source identifies this specific version or configuration.",
    "image": "assets/catalog/batur-coupe-ext2.jpg",
    "source": "https://response.jp/article/2022/08/22/360919.html",
    "sourceName": "ベントレー史上最強、『マリナー・バトゥール』は740馬力ツインターボ搭載 | レスポンス（Response.jp）",
    "imageSource": "https://response.jp/imgs/p/hZgYd07SyqGxXeKSdNx7_YRJ30T7QkNERUZH/1788423.jpg"
  },
  {
    "id": "009-original-cabin",
    "vehicleId": "zeekr009",
    "editionId": "00922",
    "variantId": "009-original",
    "brand": "Zeekr",
    "model": "009 · 009 (6 seats)",
    "year": "2022",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Interior",
      "Seats",
      "Rear cabin"
    ],
    "detail": "Original six-seat cabin",
    "description": "Zeekr 009 Six‑Seat Electric Wagon Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/009-original-cabin.jpg",
    "source": "https://www.carsales.com.au/editorial/details/hot-zeekr-009-electric-family-wagon-launched-in-china-138200/",
    "sourceName": "Hot Zeekr 009 electric family wagon launched in China - carsales.com.au",
    "imageSource": "https://editorial.pxcrush.net/carsales/general/editorial/zeekr-009-10.jpg?height=682&width=1024"
  },
  {
    "id": "009-original-int",
    "vehicleId": "zeekr009",
    "editionId": "00922",
    "variantId": "009-original",
    "brand": "Zeekr",
    "model": "009 · 009 (6 seats)",
    "year": "2022",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Interior",
      "Rear cabin",
      "Seats",
      "HMI"
    ],
    "detail": "Original launch rear cabin",
    "description": "Zeekr 009 Luxury MPV Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/009-original-int.jpg",
    "source": "https://m.chexun.com/2022-11-02/113787343.html",
    "sourceName": "纯电豪华MPV极氪009正式上市，售价49.9-58.8万元",
    "imageSource": "https://i1.chexun.net/images/2022/1102/60350/news_default_16B17365DCFF168A037F5FE657B42D68.jpg"
  },
  {
    "id": "009-original-ext",
    "vehicleId": "zeekr009",
    "editionId": "00922",
    "variantId": "009-original",
    "brand": "Zeekr",
    "model": "009 · 009 (6 seats)",
    "year": "2023",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Interior",
      "Seats",
      "Rear cabin"
    ],
    "detail": "Original 009 rear cabin",
    "description": "Original Zeekr 009 six-seat cabin and passenger seating; the sourced image is an interior view.",
    "image": "assets/catalog/009-original-ext.jpg",
    "source": "https://www.carsguide.com.au/car-news/the-most-insane-people-mover-yet-zeekr-009-is-chinas-400kw686nm-six-seater-88176",
    "sourceName": "Move over people movers! Chinese Zeekr 009 electric car targets Kia Carnival, Hyundai Staria and Honda Oydssey as most high-tech family van - CarsGuide | Car News | CarsGuide",
    "imageSource": "https://images.carsguide.com.au/image/upload/c_fit%2Ch_810%2Cw_1215%2Cf_auto%2Ct_cg_base/v1/editorial/zeekr-009-my23-cn-1001x565-%281%29.jpg"
  },
  {
    "id": "009-updated-int",
    "vehicleId": "zeekr009",
    "editionId": "00924",
    "variantId": null,
    "brand": "Zeekr",
    "model": "009",
    "year": "2024",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Interior",
      "Rear cabin",
      "Seats"
    ],
    "detail": "Updated 009 rear seating",
    "description": "Zeekr 009 EV People Mover Interior. Exact configuration is not confirmed; retained at release level.",
    "image": "assets/catalog/009-updated-int.jpg",
    "source": "https://www.carexpert.com.au/car-news/updated-australia-bound-zeekr-009-ev-people-mover-revealed",
    "sourceName": "Updated Australia-bound Zeekr 009 EV people mover revealed | CarExpert",
    "imageSource": "https://images.carexpert.com.au/resize/3000/-/app/uploads/2024/07/2025-Zeekr-009-update-23.jpg"
  },
  {
    "id": "009-rhd-table",
    "vehicleId": "zeekr009",
    "editionId": "00924",
    "variantId": "009-rhd",
    "brand": "Zeekr",
    "model": "009 · 009 RHD",
    "year": "2025",
    "kind": "Production",
    "type": "Luxury MPV",
    "categories": [
      "Interior",
      "Rear cabin",
      "Center console"
    ],
    "detail": "RHD rear-cabin table",
    "description": "Zeekr 009 Premium Cabin. Source identifies this specific version or configuration.",
    "image": "assets/catalog/009-rhd-table.jpg",
    "source": "https://www.zeekrgeelong.com.au/blog/inner-beauty-how-the-zeekr-009-is-redefining-luxury-travel-in-the-electric-age/2373/",
    "sourceName": "Inner Beauty: How the ZEEKR 009 is Redefining Luxury Travel in the Electric Age",
    "imageSource": "https://www.datocms-assets.com/130529/1747617278-table-board-rhd-zeekr-009-compressed.jpg?auto=format&fit=crop&fm=jpg"
  },
  {
    "id": "volvo-perf-int",
    "vehicleId": "volvoex90",
    "editionId": "ex90-25",
    "variantId": "ex90-performance",
    "brand": "Volvo",
    "model": "EX90 · Twin Motor Performance Ultra",
    "year": "2025",
    "kind": "Production",
    "type": "Electric SUV",
    "categories": [
      "Interior",
      "Seats",
      "Rear cabin"
    ],
    "detail": "Ultra Performance passenger seating",
    "description": "Volvo EX90 Ultra Twin Motor Performance Interior Overview. Source identifies this specific version or configuration.",
    "image": "assets/catalog/volvo-perf-int.jpg",
    "source": "https://www.carsales.com.au/editorial/details/volvo-ex90-ultra-twin-motor-performance-150167/",
    "sourceName": "Volvo EX90 Ultra Twin Motor Performance 2025 Review - carsales.com.au",
    "imageSource": "https://editorial.pxcrush.net/carsales/general/editorial/2025-volvo-ex90-ultra-twin-motor-performance-24.jpg?height=682&width=1024"
  },
  {
    "id": "volvo-twin-rear",
    "vehicleId": "volvoex90",
    "editionId": "ex90-25",
    "variantId": "ex90-twin",
    "brand": "Volvo",
    "model": "EX90 · Twin Motor Ultra",
    "year": "2025",
    "kind": "Production",
    "type": "Electric SUV",
    "categories": [
      "Interior",
      "Rear cabin",
      "Seats"
    ],
    "detail": "Twin Motor Ultra cabin",
    "description": "Volvo EX90 Twin Motor Ultra Rear Cabin. Source identifies this specific version or configuration.",
    "image": "assets/catalog/volvo-twin-rear.jpg",
    "source": "https://www.topgear.com/car-reviews/volvo/ex90-estate-2022/300kw-twin-motor-ultra-111kwh-5dr-auto/first-drive",
    "sourceName": "Volvo EX90 Twin Motor Ultra review: 400bhp is more than enough, thanks Reviews 2026 | Top Gear",
    "imageSource": "https://www.topgear.com/sites/default/files/2025/12/Volvo_EX90_Twin_Motor_Ultra%282%29.jpg"
  },
  {
    "id": "volvo-rear",
    "vehicleId": "volvoex90",
    "editionId": "ex90-25",
    "variantId": null,
    "brand": "Volvo",
    "model": "EX90",
    "year": "2025",
    "kind": "Production",
    "type": "Electric SUV",
    "categories": [
      "Interior",
      "Seats",
      "Rear cabin"
    ],
    "detail": "Second-row cabin",
    "description": "2025 Volvo EX90 Second-Row Interior. Exact configuration is not confirmed; retained at release level.",
    "image": "assets/catalog/volvo-rear.jpg",
    "source": "https://www.roadandtrack.com/photos/g62083074/2025-volvo-ex90-gallery/",
    "sourceName": "View Photos of the 2025 Volvo EX90",
    "imageSource": "https://hips.hearstapps.com/hmg-prod/images/lipman-jl16755-66db2dc86a3d4.jpg?crop=1xw%3A1xh%3Bcenter%2Ctop"
  },
  {
    "id": "range-auto-ext",
    "vehicleId": "rangerover",
    "editionId": "range24",
    "variantId": "range-auto",
    "brand": "Land Rover",
    "model": "Range Rover · Autobiography",
    "year": "2024",
    "kind": "Production",
    "type": "Luxury SUV",
    "categories": [
      "Exterior"
    ],
    "detail": "Autobiography exterior",
    "description": "2024 Range Rover P530 Autobiography. Source identifies this specific version or configuration.",
    "image": "assets/catalog/range-auto-ext.jpg",
    "source": "https://www.bcchauto.ro/land-rover-range-rover-p530-autobiography-ID20355",
    "sourceName": "Land Rover Range Rover P530 Autobiography | Vezi oferta - BCCH Auto",
    "imageSource": "https://usercontent.cdn.workleto.com/bcchauto/carstock/23964/692db0b7bf40c1764602039-19692db0b828a94.jpg"
  },
  {
    "id": "range-auto-int",
    "vehicleId": "rangerover",
    "editionId": "range24",
    "variantId": "range-auto",
    "brand": "Land Rover",
    "model": "Range Rover · Autobiography",
    "year": "2024",
    "kind": "Production",
    "type": "Luxury SUV",
    "categories": [
      "Interior",
      "Seats",
      "Steering wheel"
    ],
    "detail": "Autobiography LWB front cabin",
    "description": "2024 Range Rover P460e Autobiography LWB Interior. Source identifies this specific version or configuration.",
    "image": "assets/catalog/range-auto-int.jpg",
    "source": "https://www.bramley.com/stock/2024-range-rover-p460e-autobiography-lwb/14554",
    "sourceName": "Range Rover  P460e Autobiography LWB  2024 | Surrey Near London Hampshire Sussex | Bramley Motor Cars",
    "imageSource": "https://www.bramley.com/blobs/stock/14554/images/2aa8275b-0448-4704-8993-c7e86e1c486b/untitled-3-of-24.jpg?bgcolor=fff"
  }
];
const EXISTING_LINKS = {
  "bmw": [
    "bmw7",
    "bmw22",
    "i7-60"
  ],
  "eqs": [
    "eqs",
    "eqs-update",
    null
  ],
  "bentley": [
    "batur",
    "batur24",
    "batur-one"
  ],
  "door": [
    "batur",
    "batur24",
    "batur-one"
  ],
  "volvo": [
    "volvoex90",
    null,
    null
  ],
  "taycan": [
    "taycan",
    "taycan20",
    null
  ],
  "range": [
    "rangerover",
    "range23",
    "range-sv"
  ],
  "range-detail": [
    "rangerover",
    "range23",
    "range-sv"
  ],
  "lexus": [
    "lexuslm",
    "lm23",
    null
  ],
  "kia": [
    "kiaev9",
    "ev9-24",
    null
  ],
  "kia-front": [
    "kiaev9",
    "ev9-24",
    null
  ]
};
const LINKED_SEED = SEED.map(x=>{let l=EXISTING_LINKS[x.id];if(!l)return x;return {...x,vehicleId:l[0],editionId:l[1],variantId:l[2],...(x.id==='door'?{source:'https://news.dupontregistry.com/blogs/bentley-news/bentley-unveils-first-batur-convertible',sourceName:'duPont REGISTRY News — Bentley Unveils First Customer Batur Convertible'}:{})}});
