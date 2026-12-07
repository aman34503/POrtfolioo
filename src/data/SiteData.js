export const ServicesData = [
  {
    id: 1,
    title: "full-stack web",
    description: "web apps, apis & scalable systems.",
    tools: ["react", "next.js", "node", "python"],
  },
  {
    id: 2,
    title: "ai & automations",
    description: "ai agents, workflows & internal tools.",
    tools: ["n8n", "langchain", "mcp", "fastapi"],
  },
  {
    id: 3,
    title: "crm & devops",
    description: "pipelines, ci/cd & cloud deploys.",
    tools: ["salesforce", "hubspot", "copado", "cloud run"],
  },
  {
    id: 4,
    title: "product & mobile",
    description: "scoping, shipping & mobile apps.",
    tools: ["react native", "flutter", "figma"],
  },
];

export const ProjectsData = [
  // ── Full-Time Experience ──
  {
    id: 1,
    category: "full-time",
    year: "apr 2024 – present",
    duration: "present",
    project: "salesforce developer & release engineer @ tcs",
    slug: "salesforce-platform-tcs",
    roles: ["dev", "devops", "crm"],
    description:
      "Enterprise CRM architecture, Copado CI/CD pipelines, and high-scale LWC integrations for multi-org environments.",
    highlights: [
      "Engineered mission-critical enterprise Salesforce integrations, Copado CI/CD release cycles, and modular Lightning Web Components.",
      "Established trunk-based continuous integration with Copado and Git, reducing deployment lead time by 40% and resolving merge conflicts.",
      "Built resilient REST/SOAP API endpoints and optimized complex SOQL/SOSL queries across millions of enterprise CRM records.",
    ],
    stack: ["Apex", "LWC", "Copado", "Data Cloud", "REST APIs"],
    hasCaseStudy: true,
    link: null,
    github: null,
  },
  {
    id: 2,
    category: "full-time",
    year: "may 2023 – apr 2024",
    duration: "1 yr",
    project: "full stack developer @ robro systems",
    slug: "fullstack-ai-robro",
    roles: ["dev", "pm"],
    description:
      "Industrial computer vision telemetry and edge defect inspection dashboard with real-time WebSocket feeds.",
    highlights: [
      "Elevated Machine Vision solutions through C++ and JavaScript contributions in counting and inspection projects, reducing latency.",
      "Created real-time telemetry consoles and live camera inspection dashboards with WebSocket streaming and canvas overlays.",
      "Designed intuitive user interfaces in Figma and built dynamic analytics dashboards using Chart.js, Looker Studio, and SQL/MongoDB.",
    ],
    stack: ["React", "Node.js", "AI/ML", "MongoDB", "WebSockets"],
    hasCaseStudy: true,
    link: null,
    github: null,
  },

  // ── Internship Experience ──
  {
    id: 5,
    category: "internship",
    year: "aug 2022 – sep 2022",
    duration: "2 mos",
    project: "research tool @ iit kanpur",
    slug: "iit-kanpur-research",
    roles: ["research", "dev"],
    description:
      "Automated data harvesting and statistical computation pipelines for academic research teams at IIT Kanpur.",
    highlights: [
      "Developed automated Python Flask backends coupled with custom Node.js scrapers for rapid parameter tuning and report generation.",
      "Implemented fault-tolerant web scrapers with automatic retry backoffs, accelerating research data collection speed by 10x.",
      "Delivered reproducible computational scripts and statistical data pipelines for numerical modeling.",
    ],
    stack: ["Python", "Flask", "Node.js", "Bootstrap"],
    hasCaseStudy: true,
    link: null,
    github: null,
  },
  {
    id: "payonetime-2022",
    category: "internship",
    year: "may 2022 – jul 2022",
    duration: "3 mos",
    project: "react developer @ payonetime",
    slug: null,
    roles: ["frontend", "dev"],
    description:
      "Fintech web application development, responsive payment interfaces, and client-side transaction state management.",
    highlights: [
      "Built responsive payment checkout flows, account dashboards, and interactive transaction interfaces with React.js.",
      "Integrated payment gateway REST APIs and optimized client-side state management for fast checkout experiences.",
    ],
    stack: ["React.js", "JavaScript", "Node.js", "REST APIs", "CSS3"],
    hasCaseStudy: false,
    link: null,
    github: null,
  },
  {
    id: 7,
    category: "internship",
    year: "nov 2021 – mar 2022",
    duration: "5 mos",
    project: "full stack intern @ cantilever labs",
    slug: null,
    roles: ["full-stack", "dev"],
    description:
      "Ed-tech learning platform features, user analytics, and high-performance MongoDB query optimization.",
    highlights: [
      "Evaluated structure and design of web pages, ensuring seamless cross-browser and cross-platform compatibility.",
      "Implemented interactive features on the educational platform to enhance student engagement and navigation.",
      "Collaborated with external engineering teams and integrated Google Analytics tracking to monitor user retention.",
    ],
    stack: ["React", "Node.js", "MongoDB", "Analytics"],
    hasCaseStudy: false,
    link: null,
    github: "https://github.com/aman34503",
  },
  {
    id: "tech-tomatoes-2021",
    category: "internship",
    year: "jun 2021 – aug 2021",
    duration: "3 mos",
    project: "frontend intern @ tech tomatoes",
    slug: null,
    roles: ["frontend", "dev"],
    description:
      "Modern responsive web development, UI/UX implementation, and client website redesigns with React and Bootstrap.",
    highlights: [
      "Developed modern, responsive web interfaces and reusable components using React.js and React-Bootstrap.",
      "Converted Figma UI/UX designs into pixel-perfect, accessible layouts with cross-browser compatibility.",
    ],
    stack: ["React.js", "React-Bootstrap", "JavaScript", "UI/UX Design", "CSS3"],
    hasCaseStudy: false,
    link: null,
    github: null,
  },
];

export const PersonalProjectsData = [
  {
    id: 3,
    year: "2022",
    project: "potencymate focus extension",
    slug: "potencymate-extension",
    roles: ["dev", "creator"],
    description:
      "Zero-dependency Pomodoro focus sprint browser extension with background timers and OAuth2 sync.",
    highlights: [
      "Engineered precise background interval timers that survive browser tab sleeping states.",
      "Integrated OAuth2 authentication for cross-device state synchronization.",
    ],
    stack: ["JavaScript", "Chrome API", "OAuth2", "CSS3"],
    hasCaseStudy: true,
    link: "https://github.com/aman34503/Potencymate---ChromeExtension",
    github: "https://github.com/aman34503/Potencymate---ChromeExtension",
  },
  {
    id: 4,
    year: "2022",
    project: "let's talk — peer chat app",
    slug: "lets-talk-app",
    roles: ["dev", "architect"],
    description:
      "Compassionate real-time peer chat platform and anxiety relief toolkit built with Firestore and Socket.io.",
    highlights: [
      "Implemented private peer room matchmaking with ephemeral sessions.",
      "Engineered calming micro-interactions and smooth page transitions using Framer Motion.",
    ],
    stack: ["React", "Firestore", "Socket.io", "Node.js"],
    hasCaseStudy: true,
    link: "https://github.com/aman34503/Lets-Talk/tree/master",
    github: "https://github.com/aman34503/Lets-Talk/tree/master",
  },
  {
    id: 6,
    year: "2022",
    project: "hospitality theme platform",
    slug: "restaurant-theme",
    roles: ["dev", "design"],
    description:
      "Performant, mobile-first restaurant theme and digital menu ordering system with 98+ Lighthouse scores.",
    highlights: [
      "Built responsive layout primitives with semantic HTML5 and clean CSS grid.",
      "Integrated client-side state for instantaneous dish search, filtering, and ordering.",
    ],
    stack: ["React", "CSS Grid", "Material-UI", "REST API"],
    hasCaseStudy: true,
    link: "https://github.com/aman34503/Resturant-Website",
    github: "https://github.com/aman34503/Resturant-Website",
  },
];

export const ToolsData = {
  languages: ["javascript", "typescript", "python", "apex", "sql", "c++"],
  "ai & automation": ["langchain", "n8n", "mcp", "google gemini", "fastapi"],
  frontend: ["react", "next.js", "tailwind css", "lwc", "framer motion"],
  "backend & data": ["node.js", "express", "bigquery", "postgresql", "mongodb", "turso / sqlite"],
  "cloud & crm": ["google cloud run", "salesforce", "hubspot", "copado", "docker", "vercel"],
};

export const SocialLinks = {
  github: "https://github.com/aman34503",
  linkedin: "https://www.linkedin.com/in/aman-shrivastava04/",
  twitter: "https://twitter.com/Aman_eth1",
  hashnode: "https://aman004.hashnode.dev/",
  email: "aman34503@gmail.com",
  resume: "https://drive.google.com/file/d/1C_Zgycn3VTbuVPSLMEdtiTSddM3EiT86/view?usp=sharing",
  calendar: "https://cal.com/aman-shrivastava-9g6y8y/30min",
  spotify: "https://open.spotify.com/track/1pLpEdOWbZvbX1s6gOizQC?autoplay_ok=1",
};

export const CurrentlyData = {
  status: "building & shipping",
  building: "AI-driven workflows & web apps",
  reading: "Designing Data-Intensive Applications",
  listening: "RED · Seedhe Maut, Hisab",
};

export const SeedheMautTracks = [
  {
    id: "1pLpEdOWbZvbX1s6gOizQC",
    track: "RED",
    artist: "Seedhe Maut, Hisab",
    album: "Kshama",
    year: "2024",
    albumArt: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02eb9b66dd59981e18656a7da8",
    spotifyUrl: "https://open.spotify.com/track/1pLpEdOWbZvbX1s6gOizQC?autoplay_ok=1",
    embedUri: "https://open.spotify.com/embed/track/1pLpEdOWbZvbX1s6gOizQC?utm_source=generator&theme=0",
    tag: "on repeat",
  },
  {
    id: "4xj9pCtTgyGHpeALUzgxll",
    track: "Namastute",
    artist: "Seedhe Maut",
    album: "Nayaab",
    year: "2022",
    albumArt: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02d65e2670b7176415b9d88a59",
    spotifyUrl: "https://open.spotify.com/track/4xj9pCtTgyGHpeALUzgxll",
    embedUri: "https://open.spotify.com/embed/track/4xj9pCtTgyGHpeALUzgxll?utm_source=generator&theme=0",
    tag: "wall poster",
  },
  {
    id: "2HIQKpI6qxrU8LjDLHmbSb",
    track: "11K",
    artist: "Seedhe Maut",
    album: "Lunch Break",
    year: "2023",
    albumArt: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e025721f99bbf7cb1f2438ac995",
    spotifyUrl: "https://open.spotify.com/track/2HIQKpI6qxrU8LjDLHmbSb",
    embedUri: "https://open.spotify.com/embed/track/2HIQKpI6qxrU8LjDLHmbSb?utm_source=generator&theme=0",
    tag: "banger",
  },
  {
    id: "3syqe1nnZ4eHjhsc0qM5UW",
    track: "Naksha",
    artist: "Seedhe Maut, Sez on the Beat",
    album: "Bayaan",
    year: "2018",
    albumArt: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e029750614dd177fa9137726f07",
    spotifyUrl: "https://open.spotify.com/track/3syqe1nnZ4eHjhsc0qM5UW",
    embedUri: "https://open.spotify.com/embed/track/3syqe1nnZ4eHjhsc0qM5UW?utm_source=generator&theme=0",
    tag: "classic",
  },
  {
    id: "4EwcdAAjAQT2ZjDcH9PPoB",
    track: "Khoj",
    artist: "Seedhe Maut",
    album: "Nayaab",
    year: "2022",
    albumArt: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02ad79606a0336c826eda6e592",
    spotifyUrl: "https://open.spotify.com/track/4EwcdAAjAQT2ZjDcH9PPoB",
    embedUri: "https://open.spotify.com/embed/track/4EwcdAAjAQT2ZjDcH9PPoB?utm_source=generator&theme=0",
    tag: "deep cut",
  },
];

export const SpotifyData = SeedheMautTracks[0];

