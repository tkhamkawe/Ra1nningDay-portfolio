// All site copy lives here. Edit this file to change text, links, jobs or projects.

// The name, wordmark, account links and contact address below are the only copies in the code.
export const profile = {
    name: "Tossaporn (Palm) Khamkawe",
    nameLines: ["Tossaporn (Palm)", "Khamkawe"],
    wordmark: "PTK",
    description: "Software engineer connecting systems, data and AI.",
    location: "Thailand",
    study: "Bangkok University, IT & Innovation",
    about: "I build software that connects systems, data and intelligence into scalable solutions. My goal is to simplify complexity, so people and organizations can achieve more with fewer resources.",
};

// Contact form messages go here. Only the server reads it; do not show it on a page.
export const contactRecipient = "tkhamkawe@gmail.com";

// Only link accounts that are live.
export const socials = [
    { label: "GitHub", href: "https://github.com/tkhamkawe" },
    { label: "Facebook", href: "https://www.facebook.com/tossaporn.khamkawe" },
];

export const experience = [
    {
        role: "Software Engineer",
        company: "Agriligence",
        type: "Full-time",
        period: "Oct 2026 – Present",
        summary:
            "Led the design and development of a kratom supply chain traceability platform that supports export compliance, now in development. Designed manufacturing software with AI integration for 2 processing factories, and developed a POS platform for a scrap metal recycling company with 7 locations.",
        skills: [],
    },
    {
        role: "AI Engineer",
        company: "EDDI LIMITED",
        type: "Part-time",
        period: "Sep 2026 – Present",
        summary:
            "User research and AI proofs of concept for digital learning. Built conversational AI agents for the eddi learning platform, addressing about 2,000 monthly inquiries previously handled manually.",
        skills: [],
    },
    {
        role: "Geospatial Software Engineer",
        company: "Indragate Mission Co., Ltd.",
        type: "Full-time",
        period: "Jul 2026 – Present",
        summary:
            "Integrated agricultural data from 6 database systems into the Rubber Authority of Thailand (RAOT) traceability platform for EUDR compliance. Built its GIS services, and worked on infrastructure and load testing against a target of 1,000 concurrent users.",
        skills: ["PostGIS", "GeoServer", "Sentinel-2", "GDAL", "PostgreSQL", "Docker"],
    },
    {
        role: "Full Stack Engineer",
        company: "OCTOTECH Co., Ltd.",
        type: "Part-time",
        period: "May 2025 – Present",
        summary:
            "Built AI booking agents that work with Labmove's back office for home blood collection. Delivered FazWaz's onboarding platform with AppMan, and an AI assistant for Eyequila eye care guidance.",
        skills: ["Next.js", "NestJS", "FastAPI", "PostgreSQL", "RAG", "LangGraph"],
    },
    {
        // Company and dates come from the previous site; owner to confirm.
        role: "Assistant Tutor",
        company: "Robot’s Child Chumphon",
        period: "May 2023 – Sep 2024",
        summary:
            "Helped children learn programming fundamentals and robot control, including sequencing, conditions and loops, with hands-on troubleshooting in class.",
        skills: [],
    },
];

export const education = [
    {
        title: "Bangkok University",
        detail: "Information Technology and Innovation. BU DNA Scholarship for proposing an AI agent that centralizes fragmented university information and integrates campus services.",
    },
    {
        title: "Chumphon Vocational College",
        detail: "Digital Business Technology. Led a three-member team in a business website competition, delivering an e-commerce platform within 8 hours.",
    },
];

export const awards = [
    {
        title: "Bronze Medal - National Young Inventors Competition 2025 (OVEC, Thailand)",
        subtitle: "Care Bridge: Caregiver Matching Platform | Lead Developer",
        href: "/project/carebridge",
        detail: "Led a 5-member team in designing and developing a full-stack caregiver matching platform, including system architecture, database design, matching logic, and caregiver verification.",
    },
    {
        title: "Gold Medal - Future Vocational Professionals of Thailand (FVPT)",
        subtitle: "National Level 2025 | Southern Regional Level 2023",
        detail: "Worked as the Backend & Database Developer in both competitions, designing database structures and implementing backend logic and data workflows within an 8-hour development challenge.",
    },
];

// Order here is the order on the page. `featured` also shows the project on home.
// `href` links to a public site; `detail` gives the project its own page at /project/<slug>.
export const projects = [
    {
        slug: "bu-tram",
        title: "BU Tram",
        year: "2026",
        featured: true,
        href: "https://campus.bu.ac.th",
        summary:
            "Real-time campus tram tracking for Bangkok University, built through an industry-university collaboration with faculty and a UX/UI designer.",
        tags: ["Next.js", "MapLibre"],
    },
    {
        slug: "labmove",
        title: "Labmove",
        year: "2025",
        featured: true,
        summary:
            "AI booking agents that work with the back office to support up to 100 daily appointments for home blood collection.",
        tags: ["AI agents", "Back office"],
    },
    {
        slug: "scrap-yard",
        title: "Scrap-yard platform",
        year: "2026",
        featured: true,
        summary:
            "Point of sale, customers and back office in one platform for a scrap metal recycling company with 7 locations.",
        tags: ["POS", "CRM"],
    },
    {
        slug: "tee-la-kon",
        title: "Tee La Kon",
        year: "2026",
        featured: true,
        href: "https://ywc-teelakon.vercel.app",
        summary:
            "Debt management platform built during a four-day hackathon at Young Webmaster Camp 21, themed “Rehumanization”. I led its development.",
        tags: ["Next.js", "Hackathon"],
    },
    {
        slug: "agriligence",
        title: "Agriligence traceability",
        year: "2026",
        href: "https://frontend-weld-gamma-99.vercel.app",
        summary:
            "Supply chain traceability platform for kratom, designed to support export compliance.",
        tags: ["In development", "Traceability"],
    },
    {
        slug: "raot-gis",
        title: "RAOT GIS services",
        year: "2026",
        summary:
            "Satellite imagery retrieval, polygon validation and spatial overlap analysis for the Rubber Authority of Thailand, within a national registry of 2.2 million plots.",
        tags: ["GIS", "EUDR compliance"],
    },
    {
        slug: "eddi",
        title: "EDDI support AI and AI tutor",
        year: "2026",
        summary:
            "Conversational agents addressing about 2,000 monthly inquiries previously handled manually, and an AI tutor proof of concept for digital learning.",
        tags: ["AI agents", "Proof of concept"],
    },
    {
        slug: "bu-studymate",
        title: "BU StudyMate",
        year: "2026",
        summary:
            "AI assistant that helps Bangkok University students find campus information on LINE and the web.",
        tags: ["LINE", "RAG"],
    },
    {
        slug: "medlab",
        title: "Medlab",
        year: "2026",
        summary:
            "Care routing and caregiver coordination app with booking, caregiver matching, route planning, staff messaging and AI chat.",
        tags: ["Next.js", "PostgreSQL"],
    },
    {
        slug: "monday-nails",
        title: "Monday Nails",
        year: "2025",
        href: "https://monday-nails.vercel.app",
        summary:
            "Public website and operations dashboard for a nail studio, with work tickets and revenue summaries.",
        tags: ["Next.js", "PostgreSQL"],
    },
    {
        slug: "smart-waste-detective",
        title: "Smart Waste Detective",
        year: "2026",
        summary:
            "Bangkok University course project that identifies waste types from photos in the browser.",
        tags: ["YOLO", "CLIP"],
    },
    {
        slug: "carebridge",
        title: "CareBridge",
        year: "2024",
        summary:
            "A platform connecting elderly individuals with caregivers through GPS-based search, health assessments and a caregiving knowledge forum.",
        tags: ["PHP", "Laravel", "MySQL"],
        detail: {
            description:
                "CareBridge is designed to connect elderly individuals with suitable caregivers. It features a self-health assessment tool and stores health data from village health volunteers, making it easier to track health status and review historical records.",
            images: [
                { src: "/projects/carebridge.png", width: 956, height: 536, caption: "Home page" },
                { src: "/projects/about.png", width: 1081, height: 442, caption: "About the project" },
                { src: "/projects/caregiver.png", width: 1078, height: 448, caption: "Caregiver list" },
                { src: "/projects/notify.png", width: 1919, height: 962, caption: "Caregiver search and message notifications" },
                { src: "/projects/chat.png", width: 1915, height: 911, caption: "Chat with a caregiver" },
                { src: "/projects/profile.png", width: 1078, height: 436, caption: "Member profile and posts" },
                { src: "/projects/ref/3.jpg", width: 1477, height: 1108, caption: "Presenting the project at a competition" },
                { src: "/projects/ref/1.jpg", width: 1079, height: 1514, caption: "Certificate from the provincial round" },
                { src: "/projects/ref/2.jpg", width: 1079, height: 1523, caption: "Certificate from the southern regional round" },
            ],
        },
    },
];
