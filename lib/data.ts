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
    slug: "seventy-seven",
    title: "Seventy Seven",
    category: "Portfolio",
    year: "2022",
    date: "February 12, 2022",
    client: "Clive Quinn",
    duration: "3 - 4 Weeks",
    summary:
      "Seventy Seven is a bold, minimal garage portfolio showcasing projects with striking visuals. Ideal for designers and creators seeking a sleek, impactful presence.",
    coverImage:
      "https://framerusercontent.com/images/dDIcbbzjaYqXw6P9Sb6Y8Lvpjg.jpg",
    heroImage:
      "https://framerusercontent.com/images/Hta1mS2iTa9a0rYeUimvtVtKd8.jpg",
    gallery: [
      "https://framerusercontent.com/images/Nk305ZRev9eujha7nvG5txFErmc.jpg",
      "https://framerusercontent.com/images/SYJRU2VMW72qgR0VAyaK809FE.jpg",
      "https://framerusercontent.com/images/whGGMkC3B05I3SAJQADG55bj5kE.jpg",
    ],
    research:
      "Research is the cornerstone of innovation and progress, involving the systematic investigation of questions, problems, or phenomena to uncover new knowledge or insights. It enables us to validate theories, develop solutions, and deepen our understanding of the world.",
    design:
      "Design plays a crucial role in shaping perceptions and creating memorable experiences. A well-crafted design not only communicates ideas effectively but also evokes emotions, captures attention, and builds trust. From striking visuals to thoughtful layouts, every element of design contributes to telling a unique story.",
    development:
      "Seventy Seven is meticulously crafted with cutting-edge web technologies to ensure a seamless user experience. The portfolio is built for speed, responsiveness, and adaptability across devices, making it accessible to all audiences. Every detail, from interactive elements to smooth animations, has been carefully optimized to create an engaging and modern digital showcase.",
    concept:
      "The concept centers around minimalist brutalism paired with high-contrast automotive photography, letting each build breathe inside a structured architectural grid.",
  },
  {
    slug: "scrambler",
    title: "Scrambler",
    category: "Photography",
    year: "2024",
    date: "September 12, 2024",
    client: "Tom Jason",
    duration: "3 - 4 Weeks",
    summary:
      "A bold and dynamic portfolio showcasing the rugged charm of custom-built motorcycles. Perfect for riders and enthusiasts looking to highlight their unique journey.",
    coverImage:
      "https://framerusercontent.com/images/JgEpdaKOH8MWK0dsFYloEuWQA.jpg",
    heroImage:
      "https://framerusercontent.com/images/hbdmndImoYRamsih9aVwm77Jjo.jpg",
    gallery: [
      "https://framerusercontent.com/images/PID3UX0yBb4HZClWjOsWEZBUiM.jpg",
      "https://framerusercontent.com/images/ZAKn66pOGyVPy2CB0Epj5oVc4.jpg",
      "https://framerusercontent.com/images/lP1dGbCumt2R9f9YpF5PFW5Jhs.jpg",
    ],
    research:
      "The Scrambler portfolio project delves into the essence of rugged design, drawing inspiration from the adventurous spirit of off-road motorcycling. Extensive research includes studying vintage and modern scrambler bike aesthetics, understanding the preferences of riding enthusiasts, and analyzing trends in motorcycle culture.",
    design:
      "With bold typography, a raw color palette, and immersive visuals, the layout is tailored to highlight custom motorcycles, showcase craftsmanship, and evoke a sense of thrill. Its intuitive navigation and responsive design ensure an engaging experience across all devices, making it ideal for riders who want their portfolio to leave a lasting impression.",
    development:
      "The design integrates high-quality imagery, detailed project descriptions, and interactive elements to bring the rider's journey to life. From showcasing unique designs and modifications to sharing personal stories of each build, the portfolio is tailored to make a lasting impact.",
    concept:
      "Every project within the portfolio tells a unique story, from the design process to the final ride. The layout focuses on showcasing the craftsmanship, detailing, and innovation behind each bike, offering a powerful visual experience for riders, builders, and enthusiasts alike.",
  },
  {
    slug: "zudio-garage",
    title: "Zudio Garage®",
    category: "Business",
    year: "2023",
    date: "April 3, 2023",
    client: "David Piagure",
    duration: "3 - 4 Weeks",
    summary:
      "Zudio is a sleek and modern garage portfolio showcasing innovative automotive designs. With its bold layout, it's the perfect space for enthusiasts and builders to display their work.",
    coverImage:
      "https://framerusercontent.com/images/h3KeQCZx6YUlMZeOcfLNerruCyU.jpg",
    heroImage:
      "https://framerusercontent.com/images/h3KeQCZx6YUlMZeOcfLNerruCyU.jpg",
    gallery: [
      "https://framerusercontent.com/images/eRPppYR9YKt0AHg3XrfefL5FqDM.jpg",
      "https://framerusercontent.com/images/lP99x5yXsIyvtBT5kNvxYh7iwU.jpg",
      "https://framerusercontent.com/images/2Uqr6hRCAWJYsUEnVkP4na7yQ.jpg",
    ],
    research:
      "Zudio explores the intersection of automotive design and innovation, providing a platform to research cutting-edge garage projects, custom builds, and engineering solutions. This portfolio serves as a hub for those passionate about the evolution of car culture, from conceptual designs to functional masterpieces.",
    design:
      "The visual language combines dark industrial surfaces, crisp technical typography, and full-bleed studio photography that highlights every curve and mechanical detail.",
    development:
      "Engineered for ultra-fast load times and fluid scroll transitions, Zudio Garage® delivers a seamless browsing experience across desktop and mobile viewports.",
    concept:
      "Built as a digital showroom for bespoke automotive engineering, balancing technical credibility with editorial storytelling.",
  },
  {
    slug: "flakestake",
    title: "Flakestake",
    category: "Marketplace",
    year: "2023",
    date: "July 1, 2023",
    client: "Christian Clay",
    duration: "3 - 4 Weeks",
    summary:
      "Flakestake is a dynamic basketball team portfolio showcasing player stats, and match highlights. It blends sleek visuals with interactive features for an immersive experience.",
    coverImage:
      "https://framerusercontent.com/images/7hPo6r1ptuNISyOzYBdu8c3owo.jpg",
    heroImage:
      "https://framerusercontent.com/images/HoecnF4hmRparmVSn8hZFirvSgk.jpg",
    gallery: [
      "https://framerusercontent.com/images/7FCMY4QkZYvVhYoPrEf06kzfOg.jpg",
      "https://framerusercontent.com/images/S7B4wvwD1JICr12tpPUX1zySYc.jpg",
      "https://framerusercontent.com/images/7hPo6r1ptuNISyOzYBdu8c3owo.jpg",
    ],
    research:
      "Deep dive into sports fan engagement, real-time stat visualization, and high-energy editorial layouts tailored for athletic brands and marketplaces.",
    design:
      "Flakestake's design is built to emphasize the energy and passion of the game. The homepage features bold visuals with an action-packed aesthetic, capturing the essence of basketball through high-quality imagery and dynamic animations. Interactive player profiles highlight key stats and milestones.",
    development:
      "Flakestake is a cutting-edge portfolio designed to elevate the online presence of a basketball team. The platform integrates dynamic features such as real-time player statistics, team achievements, match highlights, and upcoming events, offering an engaging experience for fans, sponsors, and media.",
    concept:
      "Flakestake is a cutting-edge basketball team portfolio designed to highlight the essence of a team's performance, history, and future aspirations.",
  },
  {
    slug: "rural-arena",
    title: "Rural Arena",
    category: "Web Design",
    year: "2022",
    date: "September 16, 2025",
    client: "Lee Clinton",
    duration: "3 - 4 Weeks",
    summary:
      "Rural Arena is a personal portfolio showcasing creative work inspired by rural arena and aesthetics. It blends modern design with natural elements to highlight unique projects.",
    coverImage:
      "https://framerusercontent.com/images/Bw2AqEPPasNjK5QoYFfYTYHloU.jpg",
    heroImage:
      "https://framerusercontent.com/images/PPssE0HbvnXXorVRGVDToZ7pVg.jpg",
    gallery: [
      "https://framerusercontent.com/images/QnZBPof5vfv0uXP4j5rwc5Lum4.jpg",
      "https://framerusercontent.com/images/priUeRgHog6g0xcVriYGaUjeM.jpg",
      "https://framerusercontent.com/images/Bw2AqEPPasNjK5QoYFfYTYHloU.jpg",
    ],
    research:
      "Exploring organic textures, rural architectural forms, and calm editorial pacing to create a grounded digital portfolio.",
    design:
      "Rural Arena is a space where creativity meets simplicity, inspired by the beauty of rural environments. The design focuses on clean, minimal layouts that emphasize natural textures, earthy tones, and authentic craftsmanship.",
    development:
      "Rural Arena is a personal portfolio project that celebrates the beauty and simplicity of rural life through modern design principles. With a focus on blending rustic charm with contemporary aesthetics, this portfolio highlights the creator's diverse skill set.",
    concept:
      "By fusing natural elements, earthy tones, and traditional aesthetics with contemporary layouts, this portfolio aims to bridge the gap between nature and digital creativity.",
  },
];

export const APPROACH_PHASES = [
  {
    number: "01",
    title: "Discover and Analysis",
    description: "Discover opportunities and refine strategies for decisions.",
    images: [
      "https://framerusercontent.com/images/My7SNbGqP7RXWC7NQ2gn0m4yxl8.png",
      "https://framerusercontent.com/images/lQJ6q0QJYyTWboBcFRZQhAcixR4.png",
      "https://framerusercontent.com/images/30SgNEcdoaIQjP9SX778MdNs1o.png",
    ],
  },
  {
    number: "02",
    title: "Design and Implement",
    description: "Design and implement solutions to transform ideas.",
    images: [
      "https://framerusercontent.com/images/GsvUhduUuKpqabW4bstAZkXg2I.png",
      "https://framerusercontent.com/images/mdHohhCEac2dy5qj6Hz8xLx3o.png",
      "https://framerusercontent.com/images/3l7cpJjfC1VLeRWLg54tkWCEA.png",
    ],
  },
  {
    number: "03",
    title: "Deliver and Monitor",
    description: "Ensure efficient execution and performance tracking.",
    images: [
      "https://framerusercontent.com/images/dfa6kXeZNdp07AUexK86lC0Av1Q.png",
      "https://framerusercontent.com/images/aBDs4HUqRid8nL96E0hRXrwJBRg.png",
      "https://framerusercontent.com/images/uNKtEHPNTpmZAxn4jjdzE9O6BU.png",
    ],
  },
];

export const BRAND_LOGOS = [
  "https://framerusercontent.com/images/zIfO5g3DDZMw5Q5JWjdwdOwGvQ.svg",
  "https://framerusercontent.com/images/XCIjgkXQSAL2tBuBCVl0iCQ3f8.svg",
  "https://framerusercontent.com/images/cvEnno2qDLY6UgjGdgWBYcOEjI.svg",
  "https://framerusercontent.com/images/41dUtJptsfP9sTgFNyEieWCEWQ.svg",
  "https://framerusercontent.com/images/0PuWrOCAFF5wN7gQqRHuJPItGM.svg",
];

export const SERVICES = [
  {
    title: "Full Website Sprint",
    subtitle: "Effortless Execution, Rapid Results",
    image: "https://framerusercontent.com/images/h3KeQCZx6YUlMZeOcfLNerruCyU.jpg?scale-down-to=512",
    checklist: [
      "PRICING STARTS AT $3,999",
      "KICKOFF & PLANNING",
      "DESIGN & PROTOTYPING",
      "DEVELOPMENT & TESTING",
      "LAUNCH & OPTIMIZATION",
    ],
  },
  {
    title: "Motion Design",
    subtitle: "Interaction Design, Usability Audits",
    image: "https://framerusercontent.com/images/JgEpdaKOH8MWK0dsFYloEuWQA.jpg?scale-down-to=512",
    checklist: [
      "PRICING STARTS AT $1,999",
      "MOTION STORYBOARDING",
      "MICRO-INTERACTIONS",
      "SCROLL CHOREOGRAPHY",
      "PERFORMANCE TUNING",
    ],
  },
  {
    title: "Full Design Package",
    subtitle: "Logo creation, typography, materials",
    image: "https://framerusercontent.com/images/dDIcbbzjaYqXw6P9Sb6Y8Lvpjg.jpg?scale-down-to=512",
    checklist: [
      "PRICING STARTS AT $2,999",
      "BRAND DISCOVERY",
      "LOGO & WORDMARK",
      "TYPOGRAPHY & COLORS",
      "BRAND GUIDELINES",
    ],
  },
  {
    title: "React Development",
    subtitle: "Full Website Development",
    image: "https://framerusercontent.com/images/7hPo6r1ptuNISyOzYBdu8c3owo.jpg?scale-down-to=512",
    checklist: [
      "PRICING STARTS AT $4,499",
      "NEXT.JS ARCHITECTURE",
      "RESPONSIVE UI BUILD",
      "CMS INTEGRATION",
      "SEO & DEPLOYMENT",
    ],
  },
  {
    title: "Web Design",
    subtitle: "Figma File, Sketch File",
    image: "https://framerusercontent.com/images/Bw2AqEPPasNjK5QoYFfYTYHloU.jpg?scale-down-to=512",
    checklist: [
      "PRICING STARTS AT $1,499",
      "WIREFRAMING & UX",
      "COMPONENT LIBRARY",
      "RESPONSIVE BREAKPOINTS",
      "FIGMA / SKETCH HANDOFF",
    ],
  },
];

export const VISION_IMAGES = [
  "https://framerusercontent.com/images/R84IjjWIM9LGPSTUT6xDg5XHh4.jpg",
  "https://framerusercontent.com/images/OATXG2GnXto6ab0AfvxOG7cKU.jpg",
  "https://framerusercontent.com/images/tFHhhUtMBpyKrQOMIiUcurylcQ.jpg",
  "https://framerusercontent.com/images/4GeZH9tDnTqh21vfDk8tqPUurU.jpg",
  "https://framerusercontent.com/images/5Vg5yv5EupF47u9k0JSlIej05kk.jpg",
  "https://framerusercontent.com/images/TwPnCUkRbYkKlfJL4ZCaWKgdY.jpg",
];

export const STATS = [
  { value: 120, suffix: "+", label: "Global Clients" },
  { value: 14, suffix: "+", label: "years of experience" },
  { value: 24, suffix: "+", label: "Awards Won" },
  { value: 99, suffix: "%", label: "Success Rate" },
];

export const EXPERIENCES = [
  {
    company: "Clavmen Studio",
    role: "Senior UX Designer",
    period: "2022 - Present",
    description:
      "Clavmen inspires creativity and makes learning piano fun. The sleek, lightweight body fits easily into gig bags for portability.",
  },
  {
    company: "Losify",
    role: "Lead Product Designer",
    period: "2013 – 2022",
    description:
      "Fitness and well-being with personalized coaching and innovative wellness solutions.",
  },
  {
    company: "Gamadias",
    role: "Junior Ux Designer",
    period: "2012 – 2013",
    description:
      "Gaming Experiences with Innovative Technology and Unparalleled Performance.",
  },
  {
    company: "Freelance",
    role: "Web Designer",
    period: "2010 - 2012",
    description:
      "Bringing creativity, technical expertise, and a passion for design to every project.",
  },
];

export const EXPERIENCE_SLIDER_IMAGES = [
  "https://framerusercontent.com/images/xcxQQ1waNtZJqJFNv1uOoAOs.jpg",
  "https://framerusercontent.com/images/CkRGbZ3Tef83yc5ibFgim9s6w.jpg",
  "https://framerusercontent.com/images/JwJTxroeEh0a7U32iDMSI6d6R8.jpg",
  "https://framerusercontent.com/images/VX1rSkalWuRIsRIh7yoySMaSpWU.jpg",
];

export const AWARDS = [
  {
    org: "CSS DESIGN AWARD",
    title: "Honourable Mention",
    year: "2024",
    description:
      "This portfolio won a award for its unique classic makintosh style theme it is one of the digital portfolio.",
  },
  {
    org: "AWWWARDS",
    title: "Site of the day",
    year: "2023",
    description:
      "Epic is a creative portfolio built by framer and it is very futuristic horizontal scrolling portfolio have its different character.",
  },
  {
    org: "FRAMER",
    title: "Site of the year",
    year: "2025",
    description:
      "I built a site for one of the world class watch brand it is featured in framer awards and won a minimal style award.",
  },
];

export const PRICING_PLANS = [
  {
    name: "Starter Plan",
    monthly: 499,
    annual: 399,
    pro: false,
    includedCount: 4,
    description:
      "Our basic pricing plan is designed to offer extra-ordinary value and features.",
    features: [
      "All templates unlocked",
      "Unlimited requests",
      "Unlimited revisions",
      "Project management",
      "Access to all services",
      "Pause or cancel anytime",
      "Email support",
    ],
  },
  {
    name: "Growth Plan",
    monthly: 799,
    annual: 649,
    pro: true,
    includedCount: 5,
    description:
      "Our pro pricing plan is designed for a businesses with advanced features.",
    features: [
      "All templates unlocked",
      "Unlimited requests",
      "Unlimited revisions",
      "Project management",
      "Access to all services",
      "Pause or cancel anytime",
      "Email support",
    ],
  },
  {
    name: "Premium Plan",
    monthly: 1299,
    annual: 999,
    pro: false,
    includedCount: 7,
    description:
      "Our plus pricing plan is designed for a corporate with premium support.",
    features: [
      "All templates unlocked",
      "Unlimited requests",
      "Unlimited revisions",
      "Project management",
      "Access to all services",
      "Pause or cancel anytime",
      "Email support",
    ],
  },
];

export const STACK_TOOLS = [
  {
    name: "FRAMER",
    role: "Web design platform",
    metric: "95%",
    description:
      "The internet is your canvas. Framer is where design and publish stunning sites based in Amsterdam.",
    image:
      "https://framerusercontent.com/images/xcxQQ1waNtZJqJFNv1uOoAOs.jpg",
  },
  {
    name: "Figma",
    role: "Design Tool",
    metric: "98%",
    description:
      "Figma is a collaborative web application for design with additional offline features for macOS and Windows.",
    image:
      "https://framerusercontent.com/images/CkRGbZ3Tef83yc5ibFgim9s6w.jpg",
  },
  {
    name: "Javascript",
    role: "front end development",
    metric: "92%",
    description:
      "JavaScript, often abbreviated as JS, is a programming language and technology alongside HTML and CSS.",
    image:
      "https://framerusercontent.com/images/JwJTxroeEh0a7U32iDMSI6d6R8.jpg",
  },
  {
    name: "Apple",
    role: "Macbook Pro",
    metric: "M4",
    description:
      "Apple Inc. is an American multinational tech company headquartered in California, in Silicon Valley.",
    image:
      "https://framerusercontent.com/images/VX1rSkalWuRIsRIh7yoySMaSpWU.jpg",
  },
];

export const TESTIMONIALS = [
  {
    name: "Rick O'connell",
    role: "Gameplay Programmer, Microsoft",
    quote:
      '"I was amazed by how intuitive and user-friendly everything felt. It\'s clear their designers obsess over every pixel, every transition, to create experiences that delight"',
    avatar:
      "https://framerusercontent.com/images/seEwpz5cPd217YXOWnnDJmEN9cc.jpg",
    logo: "https://framerusercontent.com/images/rbyah1KfFILgSyqkvSCP7m1lENA.svg",
  },
  {
    name: "Ellie sattler",
    role: "Visual Designer, Bose",
    quote:
      '"I hired grey to redesign my company\'s website. The process was smooth and easy. They listened to all my needs and delivered a site that exceeded my ideas"',
    avatar:
      "https://framerusercontent.com/images/wmM20qqnTjuC9hBR1y7Xi8ytm58.jpg",
    logo: "https://framerusercontent.com/images/oVQPH2n9oBquHCMZ5yHXKwTyg.svg",
  },
  {
    name: "Kate Mccalilster",
    role: "Home Advisor, Apple Inc.",
    quote:
      '"With grey user-friendly CRM, our sales team can now work smarter, not harder. Deal tracking, reports, traffic - it\'s all automated and accessible in one place."',
    avatar:
      "https://framerusercontent.com/images/4uPwYzqbqkMg9GbWQ1AtACS0bTA.jpg",
    logo: "https://framerusercontent.com/images/N2H1r9tJg4F3PScC9UjipDKeY.svg",
  },
  {
    name: "Anne Weying",
    role: "Cloud Sales Executive, AMD",
    quote:
      '"we\'ve seen increase in site traffic, lead generation, and sales. I can\'t recommend greyola enough. he truly transformed our website and design!"',
    avatar:
      "https://framerusercontent.com/images/3H1oi68O9SQYJGq1kE0qE33ld0.jpg",
    logo: "https://framerusercontent.com/images/3gzDWkIG22A2aDGPS4ZXeuAQI.svg",
  },
  {
    name: "Eddie Brock",
    role: "Design Manager, HBO",
    quote:
      '"Grey expert developer took my Photoshop files and turned them into pixel-perfect, responsive websites. The clean, made my designs really shine."',
    avatar:
      "https://framerusercontent.com/images/d0DzUOBxnGSgNE2puaQMBmYLES4.jpg",
    logo: "https://framerusercontent.com/images/ecbXILYBAqm21sFw8tVAdzIcQ.svg",
  },
  {
    name: "John Fitzgerald",
    role: "Division Manager, Airbus",
    quote:
      '"I was impressed by His designer\'s ability to grasp my vision and bring it to digital life. The site they optimizing user experience and functionality."',
    avatar:
      "https://framerusercontent.com/images/3tl4gUvQLRwiy11mMw4kJOopYGQ.jpg",
    logo: "https://framerusercontent.com/images/y9qvzXJ2h4DEQFWsFecqhD90Q.svg",
  },
];

export const FAQS = [
  {
    number: "01",
    question: "What do I need to get started?",
    answer:
      "Simply share your project goals, brand assets (if any), and timeline via the contact form. We will kick off with a discovery call to align on scope and deliverables.",
  },
  {
    number: "02",
    question: "What kind of customization is available?",
    answer:
      "Every layout, typography scale, color token, interaction, and CMS collection can be tailored to match your brand identity and business needs.",
  },
  {
    number: "03",
    question: "How easy is it to edit for beginners?",
    answer:
      "Everything is structured with clean, modular components and intuitive content fields so updating text, images, and case studies takes only a few clicks.",
  },
  {
    number: "04",
    question: "Let me know more about moneyback guarantee?",
    answer:
      "If we haven't started custom sprint work or you're not satisfied with the initial concept direction, we offer a transparent refund policy within the first 7 days.",
  },
  {
    number: "05",
    question: "Do I need to know how to code?",
    answer:
      "Not at all. For Framer builds you can edit visually, and for custom Next.js builds we provide clean content data files and full documentation.",
  },
  {
    number: "06",
    question: "What will I get after purchasing the template?",
    answer:
      "You receive the complete responsive site architecture, all reusable components, smooth animations, and lifetime updates.",
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  image: string;
  alt: string;
  summary: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "trend-evolution",
    title: "Trend Evolution",
    date: "August 16, 2024",
    image: "https://framerusercontent.com/images/wRW3opvzRPDYmTCnHIUuzxKrP0.jpg",
    alt: "Woman",
    summary:
      "How minimalist Swiss typography, editorial grids, and subtle motion shaped modern digital portfolios over the past decade.",
    content: [
      "Digital design has shifted from decorative skeuomorphism toward quiet confidence—where negative space, typographic hierarchy, and intentional pacing do the heavy lifting.",
      "Across brand systems and interactive web experiences, the strongest work balances restraint with moments of tactile delight: crisp hairline dividers, smooth scroll-linked reveals, and high-contrast editorial layouts.",
      "Rather than chasing every visual fad, durable creative direction focuses on clarity, rhythm, and emotional resonance that ages gracefully.",
    ],
  },
  {
    slug: "artic-gallery",
    title: "Artic Gallery",
    date: "July 12, 2025",
    image: "https://framerusercontent.com/images/AAMaOnnB9aSb61chc95TeWuJwU.jpg",
    alt: "Deer",
    summary:
      "Curating visual stories from northern landscapes with an emphasis on natural light, stillness, and atmospheric framing.",
    content: [
      "Working in cold, overcast climates strips away visual noise and leaves only form, texture, and subtle tonal shifts.",
      "For Artic Gallery, the goal was to mirror that quiet atmosphere online—letting full-bleed photography breathe inside an unhurried grid.",
      "Every frame is sequenced to guide the viewer's eye naturally from wide environmental shots to intimate portraits.",
    ],
  },
  {
    slug: "positive-energy",
    title: "Positive Energy®",
    date: "November 12, 2023",
    image: "https://framerusercontent.com/images/Ib79gTy2MH5by2gIxs0bdviNCU.jpg",
    alt: "Car On Highway",
    summary:
      "Designing a kinetic brand identity and web flagship built around momentum, clean energy, and forward motion.",
    content: [
      "Positive Energy® needed a digital presence that felt fast without feeling chaotic. We anchored the visual language on bold condensed headlines paired with crisp monochrome surfaces.",
      "By combining editorial storytelling with real-time motion cues, the experience captures the feeling of open-road velocity.",
    ],
  },
  {
    slug: "xiong-wall",
    title: "Xiong Wall",
    date: "September 12, 2025",
    image: "https://framerusercontent.com/images/y1cHlwuLZHiEutYKeQ9Q2x2lxg.jpg",
    alt: "Dog",
    summary:
      "Exploring tactile photography, warm human-animal portraits, and stripped-back gallery layouts that put emotion first.",
    content: [
      "Great portraiture happens in the unscripted seconds between poses. Xiong Wall celebrates candid expressions captured on medium-format digital and film.",
      "On the web, removing unnecessary chrome ensures nothing competes with the warmth and immediacy of each photograph.",
    ],
  },
  {
    slug: "hideaway",
    title: "Hideaway",
    date: "April 11, 2023",
    image: "https://framerusercontent.com/images/clZw3cNkKiFwbuesq75z0b9dkwU.jpg",
    alt: "Classic Cars",
    summary:
      "A visual study of vintage automotive silhouettes, analog craftsmanship, and timeless industrial design.",
    content: [
      "Classic automobiles carry a sculptural honesty that still inspires contemporary product design—clean proportions, tactile controls, and unmistakable stance.",
      "Hideaway documents restored icons in quiet coastal light, pairing archival typography with generous framing.",
    ],
  },
];
