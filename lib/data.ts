export interface Project {
  slug: string;
  title: string;
  category: string;
  year: string;
  date: string;
  client: string;
  duration: string;
  summary: string;
  coverImage: string;
  heroImage: string;
  gallery: string[];
  research: string;
  design: string;
  development: string;
  concept: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "neon-solitude",
    title: "Neon Solitude",
    category: "Commercial Film",
    year: "2025",
    date: "February 12, 2025",
    client: "Aether Motors",
    duration: "3 Weeks",
    summary:
      "A nocturnal 60-second commercial film shot on ARRI Alexa 35, capturing electric hypercars slicing through rain-soaked Tokyo streets.",
    coverImage:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85",
    heroImage:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=85",
    ],
    research:
      "Pre-production began with location scouting across Shinjuku and Shibuya at 2 AM, mapping wet asphalt reflections and sodium-vapor street lighting for natural anamorphic flares.",
    design:
      "We paired Cooke Anamorphic/i lenses with a custom teal-and-amber LUT in DaVinci Resolve to preserve deep shadow detail while letting neon highlights bloom.",
    development:
      "Shot on a Russian Arm tracking vehicle at 120fps, followed by 5.1 spatial sound design and frame-accurate motion-control transitions.",
    concept:
      "Minimalist brutalism in motion—letting silence, engine resonance, and wet-street reflections tell the story without a single line of voiceover.",
  },
  {
    slug: "monochrome-echo",
    title: "Monochrome Echo",
    category: "Editorial Photography",
    year: "2024",
    date: "September 18, 2024",
    client: "Vogue Noir",
    duration: "2 Weeks",
    summary:
      "A high-contrast black-and-white fashion editorial exploring architectural silhouettes, harsh studio strobes, and raw human movement.",
    coverImage:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=85",
    heroImage:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1483985988655-71728e1935b8?auto=format&fit=crop&w=1200&q=85",
    ],
    research:
      "Inspired by 1990s silver-gelatin darkroom prints, we tested medium-format digital backs alongside Profoto hard reflectors to achieve razor-sharp shadow edges.",
    design:
      "Every frame was composed inside a strict 4:5 architectural grid, balancing negative space with sculptural garment folds.",
    development:
      "Tethered live-capture workflow with on-set art direction, followed by custom film-grain emulation and archival print mastering.",
    concept:
      "Stripping away color forces the viewer to focus on posture, texture, and light—turning each portrait into a living sculpture.",
  },
  {
    slug: "after-hours-tour",
    title: "After Hours Tour",
    category: "Music Video",
    year: "2024",
    date: "November 4, 2024",
    client: "Kairo & The Echoes",
    duration: "4 Weeks",
    summary:
      "A 4-minute narrative music video and live tour documentary filmed across three continents with handheld 16mm and RED V-Raptor.",
    coverImage:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=85",
    heroImage:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=85",
    ],
    research:
      "Embedded with the band for 14 days on the road to capture unscripted backstage tension, soundchecks, and sold-out arena energy.",
    design:
      "Blended gritty Kodak Vision3 500T 16mm film scans with crisp 8K digital stage footage for a visceral, rhythmic visual contrast.",
    development:
      "Edited to the exact BPM of the master track with custom whip-pan match cuts and analog VHS title cards.",
    concept:
      "Capturing the raw duality of touring—the deafening roar of 20,000 fans versus the quiet isolation of a 4 AM tour bus.",
  },
  {
    slug: "horizon-expedition",
    title: "Horizon Expedition",
    category: "Brand Documentary",
    year: "2024",
    date: "June 21, 2024",
    client: "Nordic Peak Gear",
    duration: "5 Weeks",
    summary:
      "An alpine documentary following mountaineers across Icelandic glaciers to test extreme-weather outerwear in sub-zero conditions.",
    coverImage:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85",
    heroImage:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=85",
    ],
    research:
      "Weather-sealed cinema rigs and FPV cinema drones were tested at -18°C to ensure zero battery drop-off during dawn summit pushes.",
    design:
      "Wide-angle 14mm vistas contrasted with intimate close-ups of frost, breath, and technical fabric textures.",
    development:
      "Delivered as a 12-minute hero documentary, 15 vertical social cutdowns, and a 40-image print campaign.",
    concept:
      "Nature as the ultimate proving ground—authentic storytelling where the environment dictates every frame.",
  },
  {
    slug: "rural-arena",
    title: "Rural Arena",
    category: "Sports Documentary",
    year: "2024",
    date: "August 14, 2024",
    client: "Apex Athletics",
    duration: "4 Weeks",
    summary:
      "A raw, dust-soaked short documentary capturing small-town stadium nights, floodlit training sessions, and the grit of grassroots athletes.",
    coverImage:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1400&q=85",
    heroImage:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1600&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=85",
    ],
    research:
      "We spent two weeks embedded with local track and field athletes across rural Texas, scouting floodlit dirt tracks and weathered bleachers at dusk.",
    design:
      "Shot on ARRI Alexa 35 with vintage Super Baltar primes to preserve natural halation around stadium floodlights and warm skin tones.",
    development:
      "Delivered as an 8-minute hero documentary with spatial crowd-ambience sound design and 4:5 vertical athlete portraits.",
    concept:
      "Celebrating the quiet, unglamorous hours before the spotlight—where every sprint in the dust feels monumental.",
  },
];

export const APPROACH_PHASES = [
  {
    number: "01",
    title: "Pre-Production",
    description:
      "Every frame starts on paper. We craft treatments, moodboards, storyboards, and shot lists, locking in locations, casting, and lighting setups before a single camera rolls.",
    badges: ["Creative Treatment", "Storyboarding", "Location Scouting"],
    images: [
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=85",
    ],
  },
  {
    number: "02",
    title: "Production & Shoot",
    description:
      "On set, our directors, cinematographers, and gaffers execute with precision—using cinema-grade optics, controlled lighting, and agile camera movement to capture raw emotion.",
    badges: ["Cinema Direction", "8K RAW Capture", "Studio & On-Location"],
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1518135714426-c18f5ffb6f4d?auto=format&fit=crop&w=900&q=85",
    ],
  },
  {
    number: "03",
    title: "Post & Delivery",
    description:
      "In the edit suite, we shape rhythm, sound, and color. From offline assembly and custom sound design to theatrical DaVinci Resolve color grading and multi-format delivery.",
    badges: ["Editorial & VFX", "Color Grading", "Master Delivery"],
    images: [
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=900&q=85",
    ],
  },
];

export const BRAND_LOGOS = [
  "AETHER",
  "VOGUE NOIR",
  "NORDIC PEAK",
  "SONY MUSIC",
  "LEICA LABS",
  "KAIRO",
];

export const SERVICES = [
  {
    number: "01",
    title: "Commercial Film Production",
    subtitle: "Campaigns & Brand Spots",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1000&q=85",
    description:
      "End-to-end production for brand campaigns, product launches, and television spots—from concept and casting to cinema-grade shooting and final theatrical master.",
    checklist: [
      "Hero Brand Films (30s–90s)",
      "Social Cutdowns (9:16 & 4:5)",
      "Script & Storyboard Development",
      "Full Crew & Equipment Package",
    ],
  },
  {
    number: "02",
    title: "Editorial & Brand Photography",
    subtitle: "Medium Format Stills",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85",
    description:
      "High-contrast, magazine-ready photography for fashion houses, automotive brands, and lifestyle campaigns—shot on medium format with bespoke lighting design.",
    checklist: [
      "Lookbooks & Campaign Stills",
      "Studio & Location Portraits",
      "High-End Retouching",
      "Print & Digital Licensing",
    ],
  },
  {
    number: "03",
    title: "Music Videos & Live Visuals",
    subtitle: "Narrative & Tour Films",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=85",
    description:
      "Visual storytelling for recording artists and labels. We blend narrative direction, performance lighting, and dynamic camera choreography to make tracks unforgettable.",
    checklist: [
      "Narrative Music Videos",
      "Tour & Concert Documentaries",
      "Stage Backdrop Visuals",
      "16mm & Digital Hybrid Shoots",
    ],
  },
  {
    number: "04",
    title: "Post-Production & Color Grading",
    subtitle: "DaVinci Resolve & Sound",
    image:
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1000&q=85",
    description:
      "Dedicated offline/online editing, DaVinci Resolve color grading, motion graphics, and spatial sound mixing to elevate raw footage into a cohesive cinematic piece.",
    checklist: [
      "DaVinci Resolve Color Grading",
      "Sound Design & 5.1 Mixing",
      "VFX & Clean-Up",
      "DCP & Broadcast Mastering",
    ],
  },
];

export const VISION_IMAGES = [
  "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?auto=format&fit=crop&w=1000&q=85",
];

export const STATS = [
  { value: 140, suffix: "+", label: "Commercials & Films Produced" },
  { value: 8, suffix: "K", label: "Cinema RAW Workflow" },
  { value: 18, suffix: "", label: "International Film & Photo Awards" },
  { value: 99, suffix: "%", label: "On-Time Master Delivery" },
];

export const EXPERIENCES = [
  {
    role: "Lead Production Partner",
    company: "Aether Motors",
    period: "2023 – Present",
    description:
      "Directed global launch films and nocturnal automotive stills across Tokyo, Berlin, and Los Angeles.",
  },
  {
    role: "Creative Film Studio",
    company: "Sony Music & Indie Labels",
    period: "2021 – 2024",
    description:
      "Produced 25+ music videos, album cover shoots, and live tour documentaries with over 80M combined views.",
  },
  {
    role: "Editorial Photography",
    company: "Vogue Noir & Apparel",
    period: "2020 – 2023",
    description:
      "Crafted seasonal monochrome lookbooks and studio portrait series for emerging luxury fashion houses.",
  },
];

export const EXPERIENCE_SLIDER_IMAGES = [
  "https://images.unsplash.com/photo-1518135714426-c18f5ffb6f4d?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1000&q=85",
];

export const AWARDS = [
  {
    year: "2025",
    title: "Vimeo Staff Pick",
    project: "Neon Solitude",
    org: "Vimeo",
    description:
      "Selected for standout nocturnal cinematography and anamorphic visual pacing.",
  },
  {
    year: "2024",
    title: "Best Cinematography",
    project: "Horizon Expedition",
    org: "Banff Mountain Film",
    description:
      "Recognized for extreme-weather alpine filmmaking in sub-zero Icelandic conditions.",
  },
  {
    year: "2024",
    title: "Gold — Commercial Direction",
    project: "Aether Launch",
    org: "Ciclope Festival",
    description:
      "Awarded for seamless integration of Russian Arm tracking shots and spatial sound.",
  },
  {
    year: "2023",
    title: "Editorial Series of the Year",
    project: "Monochrome Echo",
    org: "IPA Awards",
    description:
      "Honored for high-contrast medium-format fashion portraiture and darkroom craft.",
  },
];

export const PRICING_PLANS = [
  {
    name: "Studio Session",
    monthly: 2400,
    annual: 2000,
    pro: false,
    includedCount: 3,
    description:
      "Ideal for artists, founders, and lookbooks needing crisp studio photography or a focused reel.",
    features: [
      "4-Hour Studio & Lighting Setup",
      "Director of Photography + Gaffer",
      "25 Retouched High-Res Stills",
      "48-Hour Rush Preview Gallery",
    ],
  },
  {
    name: "Commercial Production",
    monthly: 7500,
    annual: 6400,
    pro: true,
    includedCount: 4,
    description:
      "Our flagship package for brands launching a product film, commercial spot, or music video.",
    features: [
      "Full 10-Hour Cinema Production",
      "ARRI / RED 8K Camera Package",
      "60s Hero Film + 3 Social Cutdowns",
      "DaVinci Resolve Color & Sound Mix",
    ],
  },
  {
    name: "Creative Retainer",
    monthly: 14000,
    annual: 11900,
    pro: false,
    includedCount: 4,
    description:
      "Ongoing visual direction, monthly shoot days, and post-production for fast-moving brands.",
    features: [
      "2 Full Shoot Days Per Month",
      "Dedicated Creative Director",
      "Unlimited Social & Ad Cutdowns",
      "Priority Edit & Color Suite Access",
    ],
  },
];

export const STACK_TOOLS = [
  {
    name: "ARRI Alexa 35",
    role: "Cinema Camera",
    metric: "4.6K RAW",
    description: "17 stops of dynamic range for unmatched skin tones and highlight roll-off.",
  },
  {
    name: "RED V-Raptor 8K",
    role: "High-Speed RAW",
    metric: "120 FPS",
    description: "8K VV sensor for ultra-sharp commercial slow motion up to 120fps.",
  },
  {
    name: "Cooke Anamorphic",
    role: "Cinema Optics",
    metric: "2.39:1",
    description: "Signature oval bokeh and organic warmth for theatrical widescreen framing.",
  },
  {
    name: "DaVinci Resolve",
    role: "Color & Finishing",
    metric: "ACEScct",
    description: "Studio-grade color grading, film emulation, and HDR mastering.",
  },
  {
    name: "Hasselblad X2D",
    role: "Medium Format",
    metric: "100 MP",
    description: "100MP medium-format stills for billboard and gallery-scale prints.",
  },
  {
    name: "Profoto Pro-11",
    role: "Studio Lighting",
    metric: "2400 Ws",
    description: "Freeze-action strobe precision for high-speed fashion and product shoots.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Klyro turned a two-line brief into the most-watched launch film in our company's history. Their eye for light and pacing is unmatched.",
    name: "Marcus Vance",
    role: "VP of Brand, Aether Motors",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=85",
    logo: "AETHER",
  },
  {
    quote:
      "From pre-production moodboards to the final DaVinci color pass, working with Klyro felt effortless. Every frame looks like a cinema still.",
    name: "Elena Rostova",
    role: "Creative Director, Vogue Noir",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=85",
    logo: "VOGUE NOIR",
  },
  {
    quote:
      "They captured our entire arena tour without ever getting in the way—and delivered a documentary that gave our fans chills.",
    name: "Kairo",
    role: "Recording Artist",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=85",
    logo: "SONY MUSIC",
  },
];

export const FAQS = [
  {
    number: "01",
    question: "How far in advance should we book a shoot with Klyro?",
    answer:
      "For commercial productions and music videos, we recommend reaching out 3–4 weeks ahead so we have time for treatments, casting, and location permits. Studio portrait sessions can often be booked within 5–7 days.",
  },
  {
    number: "02",
    question: "Do you travel for on-location shoots?",
    answer:
      "Yes. While our main studio is based in Los Angeles, our crew regularly flies worldwide with compact cinema packages for brand documentaries, automotive shoots, and destination campaigns.",
  },
  {
    number: "03",
    question: "What is included in your post-production workflow?",
    answer:
      "Every video package includes offline/online editing, custom sound design and mixing, licensed music or original score coordination, and theatrical color grading in DaVinci Resolve.",
  },
  {
    number: "04",
    question: "Can we hire Klyro for just photography or just color grading?",
    answer:
      "Absolutely. You can book us for standalone editorial photography, full-service film production, or bring us in solely for post-production and color finishing.",
  },
  {
    number: "05",
    question: "How are raw footage and usage rights handled?",
    answer:
      "Standard packages include full commercial digital usage rights. Raw 8K camera originals and project files can also be archived or licensed upon request.",
  },
];

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  callout?: string;
  images?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  shortDate: string;
  author: string;
  readTime: string;
  category: string;
  image: string;
  heroImage: string;
  alt: string;
  summary: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "trend-evolution",
    title: "Trend Evolution",
    date: "August 16, 2024",
    shortDate: "AUG 16, 2024",
    author: "William Lee",
    readTime: "3 mins",
    category: "Portfolio",
    image: "https://framerusercontent.com/images/wRW3opvzRPDYmTCnHIUuzxKrP0.jpg",
    heroImage: "https://framerusercontent.com/images/oYf9ckp5KyKuooTDqvyZA0tP8I.jpg",
    alt: "Snow Field",
    summary:
      "Explore the dynamic shifts in trends over the years, highlighting how cultural, technological, and societal changes influence the way we embrace new ideas. Discover the key drivers behind the evolution of fashion, design, and technology.",
    sections: [
      {
        heading: "The Evolution of Trends From Past to Future",
        paragraphs: [
          "Trends are constantly evolving, shaped by the ever-changing landscape of culture, technology, and society. From fashion and design to technology and entertainment, each era introduces new ideas that reflect the collective mindset of its time. As we look back at how trends have transformed over the years, we also get a glimpse of what the future holds, driven by innovation and shifting values. Understanding this evolution allows us to better anticipate what's next, embracing the future while honoring the past.",
          "Throughout history, trends have emerged as a response to changing needs, technological advancements, and social movements. What was once a groundbreaking idea can quickly become outdated, only to be reinvented years later with a fresh twist. This cyclical nature of trends demonstrates their power to adapt and stay relevant, often influencing multiple industries simultaneously. Whether it's the rise of sustainable fashion or the growing prominence of digital art, trends act as mirrors to the world around us, reflecting our collective desires and fears.",
        ],
        callout: "Know more about it on the Greyola Blogs",
        images: [
          "https://framerusercontent.com/images/5Dbe6POgfeQvL9KOqOpKKRyo.jpg",
          "https://framerusercontent.com/images/OfpRlBDs3l4HJ2goeJwo1zD5tas.jpg",
        ],
      },
      {
        heading: "How the Past Shapes the Future of Design",
        paragraphs: [
          "Trends are more than just fleeting moments of popularity—they are a reflection of our ever-changing world. From technological innovations to shifts in societal values, trends evolve in response to the needs and aspirations of each generation. By studying the cyclical nature of these trends, we see how the past influences the present and paves the way for the future. As old trends resurface with modern twists, it becomes clear that the evolution of trends is not just about change, but also about reimagining what has come before to fit new contexts. This continuous cycle shapes everything from design to culture, making it an exciting journey of transformation and reinvention.",
          "The rapid acceleration of trends today is largely fueled by globalization and digital media. With the click of a button, ideas spread across borders, creating a hyperconnected world where trends emerge and evolve faster than ever before. This gives rise to a new challenge: staying ahead in a landscape of constant change. However, this also offers immense opportunity, as individuals and brands can influence trends on a global scale, driving meaningful conversations and innovations. In a world where trends are in perpetual motion, those who understand their evolution will be best equipped to navigate the future.",
        ],
        callout: "Know more about it on the Greyola Blogs",
        images: [
          "https://framerusercontent.com/images/tVHtkwYnivvNXBtcTiKYfrJXbfw.jpg",
        ],
      },
      {
        heading: "The Constant Dance Between Innovation and Tradition",
        paragraphs: [
          "Trends are like a dance—constantly shifting between tradition and innovation, moving in and out of popularity. They are a response to both the times and the values of the people, reflecting the cultural and technological milestones of an era. Over time, trends evolve, either reinventing themselves or completely transforming into something new, all while carrying echoes of the past. As each generation shapes its identity, new trends emerge, inspired by the old but often reimagined through a fresh perspective. This ongoing motion creates a unique landscape, where the past informs the future, and the present acts as a bridge between them.",
          "The fascinating thing about trends is their cyclical nature. What once was thought to be outdated can return in a new form, showing how nostalgia and history play key roles in driving what’s popular. Whether it's the resurgence of vintage clothing or the revival of classic design elements in modern technology, the connection between old and new is undeniable. Each trend tells a story about our collective journey and the changing world around us. The evolution of trends reflects the balance between respecting tradition and embracing innovation, a delicate dance that is constantly being redefined.",
        ],
        callout: "Know more about it on the Greyola Blogs",
      },
    ],
  },
  {
    slug: "artic-gallery",
    title: "Artic Gallery",
    date: "July 12, 2025",
    shortDate: "JUL 12, 2025",
    author: "Tom Jason",
    readTime: "3 mins",
    category: "Photography",
    image: "https://framerusercontent.com/images/AAMaOnnB9aSb61chc95TeWuJwU.jpg",
    heroImage: "https://framerusercontent.com/images/AAMaOnnB9aSb61chc95TeWuJwU.jpg",
    alt: "Deer",
    summary:
      "The Arctic Gallery is a captivating exhibition space showcasing contemporary art inspired by the natural beauty and mystique of the Arctic. Through vibrant visuals and innovative installations, it explores themes of environmental change and the icy landscapes.",
    sections: [
      {
        heading: "Exploring the Majestic Beauty of the Arctic",
        paragraphs: [
          "The Arctic Gallery offers an immersive experience where art and nature converge, capturing the awe-inspiring landscapes of the Arctic. From stunning visuals of glacial ice to thought-provoking installations, the gallery presents works that reflect the region's untouched beauty and highlight the impact of climate change.",
          "Through each piece, visitors embark on a journey that not only celebrates the natural world but also raises awareness of the environmental challenges faced by this fragile ecosystem. The Arctic Gallery features both local and international artists, who capture the delicate balance between human activity and the natural environment. Whether through photography, sculpture, or digital media, each artwork invites visitors to reflect on the urgency of conservation efforts. With its diverse collection, the Arctic Gallery stands as a beacon of artistic expression, environmental consciousness, and the powerful role of art in inspiring change.",
        ],
        callout: "Know more about it on the Greyola Blogs",
        images: [
          "https://framerusercontent.com/images/FUq5n4z0bNZ7frYvnW5QqatOLcQ.jpg",
          "https://framerusercontent.com/images/sZMhJkMgGmuv4FHz9AOsK7fdGos.jpg",
        ],
      },
      {
        heading: "The Artistic Exploration of Nature’s Last Frontier",
        paragraphs: [
          "The Arctic has long captured the imaginations of artists, explorers, and environmentalists alike. Its unique blend of stunning landscapes, extreme climates, and profound solitude provides an almost mythical canvas for artistic expression. The Arctic Gallery invites visitors to embark on a visual journey that bridges the gap between the artist’s interpretation and the natural world’s raw beauty. Through carefully curated exhibitions, the gallery offers a rare opportunity to experience art in a setting that mirrors the majestic yet fragile environment of the Arctic.",
          "As visitors step into the gallery, they are greeted with an awe-inspiring collection of artworks—each piece a tribute to the beauty of the Arctic's icy expanses, rugged terrains, and snow-covered mountains. The gallery's collection draws inspiration from the distinctive polar landscapes, portraying not only the quiet serenity of the Arctic but also the dramatic, unpredictable changes driven by global warming. Artists, both indigenous and contemporary, use various media—paintings, sculptures, photography, and digital art—to communicate the complexities of the region, providing visitors with a multifaceted understanding of the Arctic.",
        ],
        images: [
          "https://framerusercontent.com/images/0XK8604sB41i0gGK1c7U8aPmss.jpg",
        ],
      },
      {
        heading: "Preserving a Fragile World Through Creative Expression",
        paragraphs: [
          "In an age where the effects of climate change are becoming increasingly evident, the Arctic stands as one of the most powerful symbols of environmental fragility. The Arctic region, once considered the remote edge of the Earth, has become a focal point for global climate discussions, representing both the majesty of untouched landscapes and the alarming reality of disappearing ecosystems. The Arctic Gallery provides a platform where the beauty and challenges of this iconic region are captured through the lens of art, inviting viewers to witness the Arctic's changing narrative through the eyes of its artists.",
          "The gallery’s mission is twofold: to celebrate the natural beauty of the Arctic and to highlight the urgency of its preservation. Through the works of artists from around the world, the Arctic Gallery explores the region's ever-changing landscapes, from the frozen expanse of the tundra to the thawing permafrost and melting glaciers.",
        ],
      },
    ],
  },
  {
    slug: "positive-energy",
    title: "Positive Energy®",
    date: "November 12, 2023",
    shortDate: "NOV 12, 2023",
    author: "David Piagure",
    readTime: "3 mins",
    category: "Business",
    image: "https://framerusercontent.com/images/Ib79gTy2MH5by2gIxs0bdviNCU.jpg",
    heroImage: "https://framerusercontent.com/images/Ib79gTy2MH5by2gIxs0bdviNCU.jpg",
    alt: "Car On Highway",
    summary:
      "Positive energy explores the power of cultivating an optimistic mindset and its transformative effects on personal growth. It highlights simple practices to attract and maintain positive vibes in daily life. The blog aims to inspire readers to harness.",
    sections: [
      {
        heading: "A Key to Unlocking Your Full Potential Energy",
        paragraphs: [
          "Positive energy is a powerful force that can help you tap into your fullest potential. It’s not just about feeling good but about creating a mindset that attracts success, happiness, and growth. In this blog, we delve deep into the science behind positive energy, exploring how your thoughts, emotions, and actions directly influence the energy you emit. Through cultivating a positive mindset, we can reshape our experiences, relationships, and even our health.",
          "The blog covers practical tips for harnessing positive energy, such as mindfulness practices, affirmations, gratitude journaling, and surrounding yourself with uplifting people. By understanding and embracing the concept of positive energy, you can break free from limiting beliefs and unlock new possibilities in every aspect of life. The blog also touches upon the role of energy in manifestation and achieving personal goals, urging readers to focus on their vision while maintaining an optimistic outlook. With actionable steps, readers are encouraged to transform their mindset to one that actively attracts success, joy, and fulfillment.",
        ],
        images: [
          "https://framerusercontent.com/images/RuWAVTAHubiEyquDuI0Rm28gyJg.jpg",
          "https://framerusercontent.com/images/QrNcooUGeHVBhMB3s7qz78EWlc4.jpg",
        ],
      },
      {
        heading: "The Ripple Effect of Positive Energy",
        paragraphs: [
          "Positive energy is contagious. When you radiate positivity, you inspire those around you to do the same, creating a ripple effect that can have lasting impacts on your personal and professional life. This blog explores the concept of the ripple effect and how small acts of kindness, gratitude, and optimism can change the energy of entire environments. The blog discusses the impact of positive energy on our mental health, relationships, and productivity, highlighting how a positive outlook can lead to greater resilience, creativity, and focus.",
          "It examines how adopting a positive attitude in the face of adversity can change the course of difficult situations, turning them into opportunities for growth and self-improvement. The article also explores how maintaining positive energy attracts abundance, good fortune, and success. Furthermore, it offers practical strategies for infusing positivity into your daily life, such as starting each day with a positive affirmation, practicing acts of kindness, and using visualization techniques to manifest your dreams. Through the power of positive energy, readers will learn how they can inspire others, make meaningful connections, and manifest their greatest desires.",
        ],
        images: [
          "https://framerusercontent.com/images/egHCKncXIaiENzHiKma3myuC6vM.jpg",
        ],
      },
      {
        heading: "Understanding Its Impact on Your Health and Well-Being",
        paragraphs: [
          "Positive energy isn’t just about feeling good emotionally—it has tangible effects on your physical and mental well-being. This blog dives into the science of positive energy, explaining how positive thoughts and emotions can influence your brain chemistry, immune system, and overall health. Research has shown that optimism and a positive mindset can reduce stress, lower blood pressure, and improve heart health. The blog explores the physiological mechanisms behind these changes, such as the release of endorphins and the activation of the parasympathetic nervous system.",
          "It also discusses the role of positive energy in combating negative emotions like anxiety, depression, and anger, showing how cultivating a positive mindset can lead to greater emotional resilience and mental clarity. Additionally, the blog emphasizes the importance of self-care practices such as exercise, nutrition, and mindfulness in sustaining positive energy.",
        ],
      },
    ],
  },
  {
    slug: "xiong-wall",
    title: "Xiong Wall",
    date: "September 12, 2025",
    shortDate: "SEP 12, 2025",
    author: "Christian Clay",
    readTime: "5 Mins",
    category: "Marketplace",
    image: "https://framerusercontent.com/images/y1cHlwuLZHiEutYKeQ9Q2x2lxg.jpg",
    heroImage: "https://framerusercontent.com/images/EXBUyoUspJUAHdHaAfYbNoZVwQg.jpg",
    alt: "Dogs Running",
    summary:
      "The Xiong Wall, an ancient Chinese architectural marvel, is a testament to the ingenuity and strength of early civilizations. This defensive structure once stood as a crucial safeguard against invaders. In this blog, we explore the history, significance, and legacy of the Xiong Wall.",
    sections: [
      {
        heading: "An Ancient Defense Masterpiece and Its Importance",
        paragraphs: [
          "The Xiong Wall stands as one of the most remarkable achievements of ancient Chinese military architecture. Built during the early centuries of China’s imperial history, it was not just a physical barrier but a symbol of the foresight and strategic brilliance of its builders. Stretching over vast distances, the wall was part of a broader network of fortifications designed to protect the early Chinese states from the frequent invasions of nomadic tribes from the north, particularly the Xiongnu, who posed a constant threat to China’s stability and prosperity.",
          "The construction of the Xiong Wall is believed to have been initiated around the 3rd century BCE, during the reign of the Qin Dynasty, but its development spanned centuries, with successive dynasties adding to its length and strength. While the Great Wall of China is more widely known today, the Xiong Wall served a similarly crucial function in the northern regions of the ancient empire. The wall was not just a simple stone structure; it was a highly sophisticated military asset that included watchtowers, garrison stations, and intricate signaling systems. The wall’s strategic importance lay in its ability to delay invasions and offer a stronghold for defending Chinese territory.",
        ],
        images: [
          "https://framerusercontent.com/images/5BxXtpIWutTHhLPefxpStGJo4nI.jpg",
          "https://framerusercontent.com/images/MqQtGvjYBN9945bIzjBrz03QE.jpg",
        ],
      },
      {
        heading: "Connecting the Past with the Present",
        paragraphs: [
          "The Xiong Wall, an ancient structure that once spanned vast stretches of northern China, is more than just a piece of military architecture. It is a symbol of the enduring connection between China’s ancient past and its present. Built primarily to ward off nomadic invaders, particularly the Xiongnu, the wall was not merely a barrier but a lifeline that helped to define the borders of Chinese civilization for centuries. In this blog, we delve into the historical significance of the Xiong Wall, its role in shaping China's national identity, and the lessons it offers to modern society.",
          "The history of the Xiong Wall is deeply entwined with the rise of the early Chinese empires. At its height, the wall stretched across much of northern China, forming a defense system that included not only the wall itself but also watchtowers, military stations, and fortresses. The primary goal of the Xiong Wall was to protect the Chinese states from the Xiongnu and other nomadic tribes who frequently raided the border regions. These tribes were formidable due to their speed and agility, making traditional military tactics ineffective. The Xiong Wall’s construction was a response to these challenges, representing the beginning of a more systematic approach to defense and warfare in ancient China.",
        ],
        images: [
          "https://framerusercontent.com/images/ufF9BN2E92sB3FiFkvM4H78c3KQ.jpg",
        ],
      },
      {
        heading: "From Ancient Protection to Modern Preservation",
        paragraphs: [
          "The Xiong Wall, a colossal defensive structure built to protect ancient China from northern invasions, is an enduring testament to the strength and ingenuity of early Chinese civilizations. Stretching over thousands of kilometers, it once served as a vital line of defense against the Xiongnu and other nomadic tribes. Today, the remnants of this magnificent wall stand as a powerful symbol of China’s military history and its cultural heritage. In this blog, we will explore the history, construction, and modern preservation efforts of the Xiong Wall.",
          "The origins of the Xiong Wall can be traced back to the early days of the Qin Dynasty, which saw the unification of the various warring states that had existed in China for centuries. Faced with the constant threat of invasion from the Xiongnu, a nomadic group from the northern steppes, the Qin Emperor decided to construct a massive barrier to defend the borders of the newly unified empire. The wall’s design and construction evolved over the centuries, with subsequent dynasties, including the Han and Tang, expanding and reinforcing it to meet the changing needs of defense. By the time of the Han Dynasty, the Xiong Wall had become a vast network of fortifications that stretched from the eastern coast to the western deserts, marking the outermost limits of Chinese civilization.",
        ],
      },
    ],
  },
  {
    slug: "hideaway",
    title: "Hideaway",
    date: "April 11, 2023",
    shortDate: "APR 11, 2023",
    author: "Lee Clinton",
    readTime: "10 Mins",
    category: "Web Design",
    image: "https://framerusercontent.com/images/clZw3cNkKiFwbuesq75z0b9dkwU.jpg",
    heroImage: "https://framerusercontent.com/images/Pqvnd0AtTkERWhgIC4HYIks6EU.jpg",
    alt: "Classic Cars",
    summary:
      "Where style meets practicality for modern living. This innovative design maximizes space while keeping your vehicles discreetly tucked away. Explore how a Hideaway Garage can transform your home’s aesthetics and functionality.",
    sections: [
      {
        heading: "Hideaway Garages That Redefine Space and Style",
        paragraphs: [
          "In today's fast-paced urban environment, maximizing space without sacrificing style has become a key consideration for homeowners and architects alike. One of the most innovative solutions to this challenge is the Hideaway Garage, a design that combines practicality with modern aesthetics. The concept of a Hideaway Garage is not just about storing vehicles; it’s about creating a seamless integration with the rest of the home, making the garage almost invisible when not in use.",
          "The Hideaway Garage is typically designed to be concealed behind large, retractable doors or hidden within a multi-functional space. These garages can be installed within basements, behind walls, or even integrated into the landscape. In many cases, they operate on a system of automated doors or lifts, allowing the garage to slide open when needed and disappear when not. This type of garage is especially popular in areas where space is limited and maintaining the visual appeal of the property is crucial.",
        ],
        images: [
          "https://framerusercontent.com/images/hA6KwYYsVEaMx6xUNOx7KogVQr8.jpg",
          "https://framerusercontent.com/images/QqC8eywqMrAjBLrnRudlbvHldvA.jpg",
        ],
      },
      {
        heading: "Hideaway Can Maximize Your Property’s Potential",
        paragraphs: [
          "When it comes to maximizing a property’s potential, few solutions are as ingenious as the Hideaway Garage. As urban spaces become more congested and land prices soar, homeowners and designers are increasingly looking for ways to make the most out of limited square footage. A Hideaway Garage offers a versatile solution by allowing you to store your vehicle in a way that preserves precious living space and adds a layer of sophistication to your home’s design.",
          "One of the primary advantages of a Hideaway Garage is its ability to blend into the home seamlessly. These garages can be designed to disappear into the background, making them perfect for homeowners who value minimalism or want to keep the external appearance of their home clean and uncluttered. For example, a retractable garage door that doubles as a sleek, modern wall when closed can hide the garage without compromising the look of the property. This makes the garage less of an eyesore and more of a hidden treasure.",
        ],
        images: [
          "https://framerusercontent.com/images/rQ9VTY8GkkFbIcUti2QgAX824g.jpg",
        ],
      },
      {
        heading: "The Secret to a Clutter-Free Home and Secure Parking",
        paragraphs: [
          "If you’re tired of cluttered driveways and unsightly garage doors dominating the front of your home, a Hideaway Garage might be the perfect solution. This cutting-edge design offers homeowners a chance to hide their vehicles out of sight, creating a cleaner, more organized exterior. Whether you live in a busy city or a quiet suburban neighborhood, Hideaway Garages can be the answer to a stylish, functional, and secure parking solution that doesn’t disrupt the harmony of your home.",
          "At the heart of the Hideaway Garage’s appeal is its ability to eliminate the unsightly presence of traditional garages. Instead of a bulky structure taking up space in your driveway or front yard, a Hideaway Garage can be integrated into your home’s architecture in a way that enhances its overall appearance. Automated lifts, retractable doors, or cleverly designed walls ensure that your garage is only visible when you need it, offering a clean and tidy exterior when the garage is closed.",
        ],
      },
    ],
  },
  {
    slug: "lighting-night-exteriors",
    title: "Lighting Night Exteriors",
    date: "February 18, 2025",
    shortDate: "FEB 18, 2025",
    author: "Klyro Studio",
    readTime: "5 Mins",
    category: "Cinematography",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=85",
    heroImage: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=85",
    alt: "Cinema camera rig on a night exterior film set",
    summary:
      "How Klyro uses wet asphalt, practical sodium-vapor lights, and negative fill to sculpt depth in nocturnal commercial shoots.",
    sections: [
      {
        heading: "Sculpting Darkness on Location",
        paragraphs: [
          "Shooting at night is less about adding light and more about controlling where darkness lives. On our recent shoot for Aether Motors, we relied on wet streets to double our practical light sources.",
          "By pairing Cooke Anamorphic/i primes with subtle 1/8 Black Pro-Mist filtration, harsh LED streetlights softened into cinematic blooms without washing out the car's body lines.",
        ],
        callout: "Read more cinematography breakdowns on Klyro Journal",
        images: [
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85",
          "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=85",
        ],
      },
    ],
  },
  {
    slug: "medium-format-campaigns",
    title: "Medium Format Campaigns",
    date: "January 29, 2025",
    shortDate: "JAN 29, 2025",
    author: "Klyro Studio",
    readTime: "4 Mins",
    category: "Photography",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85",
    heroImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=85",
    alt: "Medium format camera lens in studio lighting",
    summary:
      "Exploring tonal roll-off, shallow depth compression, and why 100MP medium format remains our go-to for editorial portraits.",
    sections: [
      {
        heading: "Beyond Megapixels: Tonal Roll-Off",
        paragraphs: [
          "Resolution is only half the story. The real magic of medium format lies in how smoothly highlights transition into shadows—giving skin tones a three-dimensional presence.",
          "In our studio sessions, pairing Hasselblad optics with Profoto hard reflectors lets us carve architectural silhouettes with zero digital harshness.",
        ],
        images: [
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
        ],
      },
    ],
  },
  {
    slug: "hybrid-16mm-8k-workflow",
    title: "16mm & 8K Hybrid Workflow",
    date: "December 12, 2024",
    shortDate: "DEC 12, 2024",
    author: "Klyro Studio",
    readTime: "6 Mins",
    category: "Post-Production",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1200&q=85",
    heroImage: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=85",
    alt: "Film reel and cinema projector beam in dark room",
    summary:
      "A breakdown of our hybrid workflow combining Kodak Vision3 500T scans with RED V-Raptor footage in DaVinci Resolve.",
    sections: [
      {
        heading: "Analog Texture Meets Digital Precision",
        paragraphs: [
          "Mixing analog 16mm grain with razor-sharp 8K digital creates an immediate emotional contrast—perfect for separating intimate backstage moments from explosive stage performances.",
          "In DaVinci Resolve, we match film-scan halation curves to our digital B-cam so every cut feels cohesive on the big screen.",
        ],
        images: [
          "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=85",
        ],
      },
    ],
  },
];
