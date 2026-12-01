/**
 * RealEst — Listings, Categories, Testimonials, and Buyer/Seller Guides
 * Edit or extend these arrays to populate your GitHub Pages real estate site.
 */

window.REALEST_DATA = {
  heroSlides: [
    "./assets/images/hero-waterfront.jpg",
    "./assets/images/hero-river.jpg",
    "./assets/images/property-equestrian.jpg"
  ],

  partners: [
    { name: "Horizon Homes", sub: "COMMUNITY" },
    { name: "Hillstrom", sub: "REAL ESTATE" },
    { name: "WILDRIDGE", sub: "ESTATES" },
    { name: "Charles Bentley", sub: "LAND & DEVELOPMENT" },
    { name: "HOME", sub: "REAL ESTATE" }
  ],

  categories: [
    {
      id: "land-for-sale",
      title: "Land for Sale",
      count: "10 Properties",
      filterKey: "land-for-sale",
      image: "./assets/images/property-equestrian.jpg",
      col: 1,
      tall: true
    },
    {
      id: "farms-and-ranches",
      title: "Farms and Ranches",
      count: "8 Properties",
      filterKey: "farms-ranches",
      image: "./assets/images/property-farm.jpg",
      col: 2,
      tall: false
    },
    {
      id: "timberland",
      title: "Timberland",
      count: "6 Properties",
      filterKey: "land-for-sale",
      image: "./assets/images/property-timber.jpg",
      col: 2,
      tall: false
    },
    {
      id: "undeveloped-land",
      title: "Undeveloped Land",
      count: "6 Properties",
      filterKey: "land-for-sale",
      image: "./assets/images/hero-river.jpg",
      col: 3,
      tall: false
    },
    {
      id: "homesites",
      title: "Homesites",
      count: "8 Properties",
      filterKey: "homesites",
      image: "./assets/images/property-villa.jpg",
      col: 3,
      tall: false
    },
    {
      id: "hunting-land",
      title: "Hunting Land",
      count: "8 Properties",
      filterKey: "hunting",
      image: "./assets/images/hero-river.jpg",
      col: 4,
      tall: false
    },
    {
      id: "commercial-land",
      title: "Commercial Land",
      count: "4 Properties",
      filterKey: "commercial",
      image: "./assets/images/property-farm.jpg",
      col: 4,
      tall: false
    },
    {
      id: "waterfront",
      title: "Waterfront",
      count: "7 Properties",
      filterKey: "homesites",
      image: "./assets/images/hero-waterfront.jpg",
      col: 5,
      tall: true
    }
  ],

  recentProperties: [
    {
      id: "RE-101",
      title: "The Perfect Parcel",
      price: "$2,125,000",
      acreage: "98 Acres",
      city: "Miami",
      category: "land-for-sale",
      categoryLabel: "Land For Sale",
      status: "FOR SALE",
      badge: "NEW",
      featured: false,
      images: [
        "./assets/images/property-equestrian.jpg",
        "./assets/images/hero-waterfront.jpg",
        "./assets/images/property-timber.jpg"
      ],
      description: "Expansive 98-acre gently rolling meadow parcel with paved road frontage, private creek access, and ready utility hookups ideal for a private estate or residential subdivision."
    },
    {
      id: "RE-102",
      title: "Large Acreage",
      price: "$2,490,000",
      acreage: "36 Acres",
      city: "Los Angeles",
      category: "farms-ranches",
      categoryLabel: "Farms & Ranches",
      status: "FOR SALE",
      badge: "",
      featured: false,
      images: [
        "./assets/images/property-farm.jpg",
        "./assets/images/property-equestrian.jpg",
        "./assets/images/hero-river.jpg"
      ],
      description: "Turnkey 36-acre agricultural ranch featuring fenced pastures, dual timber barns, fertile soil, and panoramic valley vistas just 25 minutes from downtown amenities."
    },
    {
      id: "RE-103",
      title: "Farm For Sale",
      price: "$2,876,000",
      acreage: "29 Acres",
      city: "Boca Raton",
      category: "farms-ranches",
      categoryLabel: "Farms & Ranches",
      status: "FOR SALE",
      badge: "NEW",
      featured: false,
      images: [
        "./assets/images/hero-river.jpg",
        "./assets/images/property-farm.jpg",
        "./assets/images/property-villa.jpg"
      ],
      description: "Scenic 29-acre riverfront farmstead with spring-fed irrigation, mature hardwood groves, and an approved building pad overlooking the bend."
    },
    {
      id: "RE-104",
      title: "Land For Sale",
      price: "$2,350,000",
      acreage: "44 Acres",
      city: "Chicago",
      category: "homesites",
      categoryLabel: "Homesites",
      status: "FOR SALE",
      badge: "",
      featured: false,
      images: [
        "./assets/images/property-villa.jpg",
        "./assets/images/property-timber.jpg",
        "./assets/images/hero-waterfront.jpg"
      ],
      description: "Secluded 44-acre architectural homesite surrounded by towering pines with a completed private gravel drive and lakeside clearing ready for custom construction."
    },
    {
      id: "RE-105",
      title: "Timber Ridge Reserve",
      price: "$1,840,000",
      acreage: "62 Acres",
      city: "New York",
      category: "hunting",
      categoryLabel: "Hunting",
      status: "FOR SALE",
      badge: "NEW",
      featured: false,
      images: [
        "./assets/images/property-timber.jpg",
        "./assets/images/hero-river.jpg",
        "./assets/images/property-equestrian.jpg"
      ],
      description: "Prime 62-acre wildlife & recreational timber tract with established trail network, natural springs, and secluded cabin clearing."
    },
    {
      id: "RE-106",
      title: "Emerald Corridor Tract",
      price: "$3,150,000",
      acreage: "18 Acres",
      city: "Miami",
      category: "commercial",
      categoryLabel: "Commercial",
      status: "FOR SALE",
      badge: "",
      featured: false,
      images: [
        "./assets/images/hero-waterfront.jpg",
        "./assets/images/property-villa.jpg",
        "./assets/images/property-farm.jpg"
      ],
      description: "High-visibility 18-acre commercial & eco-resort development parcel along major highway frontage with waterfront access and flexible zoning."
    },
    {
      id: "RE-107",
      title: "Oak Creek Homesite",
      price: "$1,680,000",
      acreage: "24 Acres",
      city: "Boca Raton",
      category: "homesites",
      categoryLabel: "Homesites",
      status: "FOR SALE",
      badge: "NEW",
      featured: false,
      images: [
        "./assets/images/property-villa.jpg",
        "./assets/images/hero-waterfront.jpg",
        "./assets/images/property-equestrian.jpg"
      ],
      description: "Sunlit 24-acre estate homesite bordered by ancient oaks and a tranquil year-round stream, offering privacy and underground power."
    },
    {
      id: "RE-108",
      title: "Valley Crest Ranch",
      price: "$2,940,000",
      acreage: "85 Acres",
      city: "Los Angeles",
      category: "land-for-sale",
      categoryLabel: "Land For Sale",
      status: "FOR SALE",
      badge: "",
      featured: false,
      images: [
        "./assets/images/property-equestrian.jpg",
        "./assets/images/property-farm.jpg",
        "./assets/images/hero-river.jpg"
      ],
      description: "85-acre panoramic ridge parcel ideal for equestrian training, vineyard cultivation, or a legacy family compound."
    }
  ],

  featuredProperties: [
    {
      id: "FE-201",
      title: "Equestrian Land",
      price: "$1,599,000",
      acreage: "92 Acres",
      city: "Boca Raton",
      category: "farms-ranches",
      categoryLabel: "Farms & Ranches",
      status: "FOR SALE",
      badge: "",
      featured: true,
      images: [
        "./assets/images/property-equestrian.jpg",
        "./assets/images/property-farm.jpg"
      ],
      description: "Championship-grade 92-acre equestrian estate with four-board white fencing, shaded oak paddocks, and gently graded riding trails."
    },
    {
      id: "FE-202",
      title: "Green Lot",
      price: "$2,250,000",
      acreage: "29 Acres",
      city: "Miami",
      category: "land-for-sale",
      categoryLabel: "Land For Sale",
      status: "FOR SALE",
      badge: "NEW",
      featured: true,
      images: [
        "./assets/images/property-timber.jpg",
        "./assets/images/hero-waterfront.jpg"
      ],
      description: "Pristine 29-acre emerald forest tract featuring manicured clearing, private gravel road, and unspoiled lakefront frontage."
    },
    {
      id: "FE-203",
      title: "Rural Property",
      price: "$3,100,000",
      acreage: "25 Acres",
      city: "Chicago",
      category: "farms-ranches",
      categoryLabel: "Farms & Ranches",
      status: "FOR SALE",
      badge: "",
      featured: true,
      images: [
        "./assets/images/property-farm.jpg",
        "./assets/images/hero-river.jpg"
      ],
      description: "Iconic 25-acre countryside estate complete with classic red barns, rich pastureland, and sweeping sunset views across the meadow."
    },
    {
      id: "FE-204",
      title: "Villa In The Forest",
      price: "$4,500,000",
      acreage: "178 Acres",
      city: "Los Angeles",
      category: "homesites",
      categoryLabel: "Homesites",
      status: "FOR SALE",
      badge: "",
      featured: true,
      images: [
        "./assets/images/property-villa.jpg",
        "./assets/images/property-timber.jpg"
      ],
      description: "Architectural glass-and-cedar sanctuary set inside 178 private wooded acres with heated terrace, guest quarters, and walking trails."
    },
    {
      id: "FE-205",
      title: "River Site",
      price: "$2,780,000",
      acreage: "54 Acres",
      city: "New York",
      category: "land-for-sale",
      categoryLabel: "Land For Sale",
      status: "FOR SALE",
      badge: "NEW",
      featured: true,
      images: [
        "./assets/images/hero-river.jpg",
        "./assets/images/hero-waterfront.jpg"
      ],
      description: "Rare 54-acre double-bend riverfront parcel surrounded by vibrant foliage, deep-water frontage, and private dock potential."
    },
    {
      id: "FE-206",
      title: "Island Bay Peninsula",
      price: "$3,890,000",
      acreage: "64 Acres",
      city: "Miami",
      category: "commercial",
      categoryLabel: "Commercial",
      status: "FOR SALE",
      badge: "",
      featured: true,
      images: [
        "./assets/images/hero-waterfront.jpg",
        "./assets/images/property-villa.jpg"
      ],
      description: "64-acre waterfront peninsula offering 360-degree lake views, sheltered cove mooring, and boutique hospitality zoning."
    }
  ],

  testimonials: [
    {
      quote: "Finding 90+ acres with verified water rights and clear zoning used to take months. RealEst connected us directly with the listing specialist on WhatsApp and booked our site tour the very same afternoon.",
      name: "Tim Bennett",
      role: "Horizon Land Partners",
      initials: "TB",
      color: "#28A77C"
    },
    {
      quote: "The clean map-free browsing, crisp aerial photography, and instant WhatsApp booking made comparing ranches effortless. We closed on our 36-acre farmstead smoothly with full transparency.",
      name: "Kenya Soval",
      role: "Soval Agri Ventures",
      initials: "KS",
      color: "#1F7A5C"
    },
    {
      quote: "We listed our timberland parcel using the Create a Listing flow and received qualified buyer inquiries directly on WhatsApp within hours. Truly the cleanest real estate experience.",
      name: "Kathleen Peterson",
      role: "Peterson Estates",
      initials: "KP",
      color: "#2F8F6D"
    }
  ],

  guides: [
    {
      id: "guide-1",
      date: "November 12, 2026",
      category: "Business",
      title: "Skills That You Can Learn In The Real Estate Market",
      excerpt: "Understanding land valuation, soil testing, and zoning entitlements gives rural and commercial buyers a decisive edge when negotiating acreage.",
      image: "./assets/images/hero-waterfront.jpg",
      readTime: "4 min read",
      content: "Buying or selling raw land and rural estates requires a distinct toolkit compared to urban residential real estate. From verifying road easements and utility proximity to evaluating watershed setbacks and agricultural tax exemptions, mastering due diligence saves buyers significant capital. Reach out via WhatsApp anytime for our printable 20-point land inspection checklist."
    },
    {
      id: "guide-2",
      date: "November 05, 2026",
      category: "Construction",
      title: "Learn The Truth About Real Estate Industry",
      excerpt: "Site preparation, septic percolation, and driveway grading often matter more than headline price per acre when building your dream homesite.",
      image: "./assets/images/hero-river.jpg",
      readTime: "5 min read",
      content: "Before breaking ground on a wooded parcel or riverfront tract, smart investors run geotechnical surveys and obtain utility extension quotes early. Knowing exact well-depth averages and solar orientation helps architects design lower-cost, higher-efficiency estates that blend seamlessly with the landscape."
    },
    {
      id: "guide-3",
      date: "October 28, 2026",
      category: "Real Estate",
      title: "10 Quick Tips About Business Development",
      excerpt: "Discover how timber management, sustainable farming leases, and eco-hospitality can generate steady yield while holding prime land.",
      image: "./assets/images/property-farm.jpg",
      readTime: "6 min read",
      content: "Prime acreage doesn't have to sit idle while appreciating. Owners frequently pair long-term land banking with seasonal pasture leases, selective timber harvesting, or glamping retreats to offset property taxes and maintenance costs while preserving natural beauty."
    },
    {
      id: "guide-4",
      date: "October 19, 2026",
      category: "Real Estate",
      title: "14 Common Misconceptions About Business Development",
      excerpt: "From cash-only financing myths to boundary survey shortcuts, avoid the pitfalls that trip up first-time farm and ranch buyers.",
      image: "./assets/images/property-timber.jpg",
      readTime: "5 min read",
      content: "Many first-time acreage buyers assume raw land cannot be financed or that county GIS lines represent legal boundaries. In reality, specialized farm credit lenders offer competitive land loans, and a fresh ALTA or boundary survey protects your investment for generations."
    }
  ]
};
