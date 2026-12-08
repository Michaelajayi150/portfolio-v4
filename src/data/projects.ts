export type ProjectCategory =
  | "all"
  | "featured"
  | "mobile"
  | "fullstack"
  | "ai"
  | "web-ecommerce"
  | "professional"
  | "experiments";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: "mobile" | "fullstack" | "ai" | "web-ecommerce" | "professional" | "experiments";
  categories: ProjectCategory[];
  role: string;
  timeline: string;
  company?: string;
  companyUrl?: string;
  isFlagship?: boolean;
  featuredOrder?: number;
  tags: string[];
  repoUrl?: string;
  isPrivateRepo?: boolean;
  liveUrl?: string;
  summary: string;
  problem: string;
  solution: string;
  architectureNotes: string[];
  keyContributions: string[];
  technicalHighlights: { label: string; detail: string }[];
  verificationStatus: "Verified Codebase" | "Verified Commits" | "Verified Artifacts" | "Professional Experience";
}

export const PROJECTS: Project[] = [
  {
    id: "jollofspace",
    title: "JollofSpace",
    tagline: "Enterprise Multi-Vendor Food & Grocery Delivery Ecosystem",
    category: "mobile",
    categories: ["all", "featured", "mobile", "fullstack"],
    role: "React Native & Full-Stack Software Engineer",
    timeline: "Sep 2025 – May 2026",
    company: "JollofSpace",
    isFlagship: true,
    featuredOrder: 1,
    tags: ["React Native", "Expo 54", "NestJS 10", "Turborepo", "MongoDB", "Stripe Connect", "Socket.io"],
    isPrivateRepo: true,
    summary: "A production-grade multi-vendor marketplace connecting African diaspora grocery stores and restaurants with customers, featuring real-time rider tracking, delivery PIN hand-offs, and automated vendor payouts.",
    problem: "African grocery stores and ethnic food vendors in the diaspora struggle with fragmented ordering, lack of real-time courier visibility, and complex multi-vendor checkout logistics.",
    solution: "Engineered an end-to-end multi-tenant platform spanning five applications inside a Turborepo monorepo, pairing an Expo 54 customer mobile app with a high-throughput NestJS 10 backend and Stripe Connect automated settlement flows.",
    architectureNotes: [
      "pnpm + Turborepo monorepo managing 5 applications (mobile, backend, web storefront, vendor portal, admin panel) and 3 shared internal packages.",
      "Mobile client built on React Native 0.81.5 & Expo 54 with NativeWind styling, React Navigation 7, and EAS build automation.",
      "Backend micro-monolith on NestJS 10 with MongoDB/Mongoose 8, Passport JWT/Apple/Google OAuth, and Sentry performance profiling.",
      "Real-time dispatch alerts and courier coordinates streamed over Socket.io."
    ],
    keyContributions: [
      "Over 180 verified authored commits by Ajayi Michael across the monorepo.",
      "Authored primary customer mobile flows: authentication, cart state machine, wallet management, and live order tracking with secure delivery PIN verification.",
      "Implemented backend delivery controllers, multi-tier automated tax calculation logic, and Stripe payment processing.",
      "Configured multi-stage Docker deployment pipelines and Metro bundler NativeWind interop."
    ],
    technicalHighlights: [
      { label: "Monorepo Scale", detail: "5 Apps + 3 Shared Packages across pnpm workspaces" },
      { label: "Authored Commits", detail: "180+ Commits by Ajayi Michael" },
      { label: "Mobile Framework", detail: "React Native 0.81.5 / Expo 54 / NativeWind" },
      { label: "Payments & Payouts", detail: "Stripe Connect multi-party vendor settlement" }
    ],
    verificationStatus: "Verified Codebase"
  },
  {
    id: "trace",
    title: "TRACE",
    tagline: "Forensic Financial Reconciliation & Voice-Native Investigation Engine",
    category: "ai",
    categories: ["all", "featured", "ai", "fullstack"],
    role: "System Architect & Lead Engineer",
    timeline: "2026",
    isFlagship: true,
    featuredOrder: 2,
    tags: ["React 18", "TypeScript 5.9", "Vite 7", "Tailwind CSS v4", "Web Speech API", "Zustand 5"],
    repoUrl: "https://github.com/Michaelajayi150/Trace",
    summary: "An autonomous financial audit and investigation tool designed to resolve transactional drift across POS records, deliveries, invoices, and bank settlements through deterministic graph tracing and conversational speech AI.",
    problem: "When merchant payments, POS terminal batches, and bank deposits desynchronize, human accountants spend hours manually reconciling spreadsheets. Timing delays and partial charges often trigger false fraud alarms.",
    solution: "Built a client-side deterministic graph investigation engine with automated hypothesis evaluation and an offline-first browser-native voice pipeline adapted for West African business dialects.",
    architectureNotes: [
      "Graph investigation engine evaluating entity relationships across customer, order, invoice, delivery, POS, and banking layers.",
      "Formal state machine classifying discrepancies (missing, duplicate, partial, misattributed, false_alarm) with confidence scoring.",
      "Phonetic currency normalization: algorithmically converts currency notation (e.g. ₦310,000) to natural spoken language before TTS invocation to prevent speech synthesizer errors.",
      "Browser-native Web Speech API with Nigerian locale accent adaptation ('en-NG' / 'en-GB') and AssemblyAI fallback."
    ],
    keyContributions: [
      "Architected the complete investigation engine in `/src/engine/investigator.ts`.",
      "Designed the voice pipeline in `/src/speech/speech.ts` with natural currency pre-formatting.",
      "Built the modular reactive Zustand store coordinating real-time timeline event sourcing."
    ],
    technicalHighlights: [
      { label: "Reconciliation Speed", detail: "Sub-millisecond client-side graph tracing" },
      { label: "Voice Processing", detail: "Phonetic currency normalization before TTS" },
      { label: "Locale Adaptation", detail: "Native en-NG / en-GB speech recognition" },
      { label: "Verification Engine", detail: "Hypothesis testing: Supported / Refuted / Untestable" }
    ],
    verificationStatus: "Verified Codebase"
  },
  {
    id: "linkforte-loans",
    title: "Linkforte Loan Management Platform",
    tagline: "End-to-End Automated Loan Application & Administrative Processing System",
    category: "fullstack",
    categories: ["all", "fullstack", "professional"],
    role: "Full-Stack Developer",
    timeline: "May 2025 – Nov 2025",
    company: "Linkforte Group",
    companyUrl: "https://linkfortelimited.com/",
    tags: ["React 19", "Vite", "Node.js", "Express", "MongoDB", "Mongoose", "Tailwind CSS 4", "REST APIs"],
    summary: "A production loan origination platform comprising a customer-facing loan application portal, automated underwriting workflows, and an internal loan administration console.",
    problem: "Manual loan applications resulted in paperwork delays, incomplete KYC verification, and opaque underwriting reviews for prospective borrowers.",
    solution: "Delivered a centralized digital loan processing engine combining client-side validation, secure document uploading, backend status tracking, and internal officer dashboards.",
    architectureNotes: [
      "Frontend built with React 19, Vite, and Tailwind CSS v4 for rapid loan calculation and submission.",
      "Node.js + Express REST API handling loan origination, document verification, and status transitions.",
      "MongoDB database modeling multi-stage loan lifecycles, user KYC tiers, and repayment schedules.",
      "Client-side payload encryption and secure bearer token authentication."
    ],
    keyContributions: [
      "Designed and developed the responsive loan application flow and customer account portal.",
      "Built the internal administrative dashboard for loan approval, risk flagging, and disbursement tracking.",
      "Implemented automated validation pipelines preventing incomplete or fraudulent loan submissions."
    ],
    technicalHighlights: [
      { label: "Application Type", detail: "Loan Origination & Admin Dashboard" },
      { label: "Frontend Stack", detail: "React 19 / Vite / Tailwind CSS 4" },
      { label: "Backend Services", detail: "Node.js / Express / MongoDB / Mongoose" },
      { label: "Role", detail: "Full-Stack Developer at Linkforte Group" }
    ],
    verificationStatus: "Verified Codebase"
  },
  {
    id: "happyfeet",
    title: "HappyFeet Design Store",
    tagline: "Modern High-Performance Footwear E-Commerce Storefront",
    category: "web-ecommerce",
    categories: ["all", "web-ecommerce", "professional"],
    role: "Full-Stack Developer",
    timeline: "2025",
    company: "Linkforte Group",
    companyUrl: "https://happyfeetdesign.com/",
    liveUrl: "https://happyfeetdesign.com/",
    tags: ["Astro 5", "React 19", "Tailwind CSS 4", "Swiper", "Responsive E-Commerce"],
    summary: "A modern, responsive e-commerce storefront for an artisanal footwear brand, engineered for fast page loads, interactive product showcases, and seamless checkout ergonomics.",
    problem: "Traditional heavy e-commerce templates suffered from slow mobile load times and clunky catalog navigation on cellular networks.",
    solution: "Built a content-optimized storefront combining Astro 5 server-rendered pages with React 19 interactive components, modern image carousels, and responsive checkout funnels.",
    architectureNotes: [
      "Astro 5 Islands Architecture ensuring minimal client-side JavaScript overhead.",
      "React 19 interactive product gallery with Swiper 12 touch gestures.",
      "Tailwind CSS v4 with custom responsive design tokens.",
      "Automated SEO meta tag generation and mobile-first checkout flows."
    ],
    keyContributions: [
      "Architected the frontend storefront from concept to live deployment at happyfeetdesign.com.",
      "Engineered responsive product discovery, filterable catalog layouts, and review sections.",
      "Optimized assets and page speed for mobile shopping ergonomics."
    ],
    technicalHighlights: [
      { label: "Framework", detail: "Astro 5 + React 19 Islands" },
      { label: "Styling", detail: "Tailwind CSS 4 / Modern Tokens" },
      { label: "Live Domain", detail: "https://happyfeetdesign.com/" },
      { label: "Performance", detail: "Server-rendered lightweight catalog" }
    ],
    verificationStatus: "Verified Codebase"
  },
  {
    id: "coocredit-web",
    title: "CooCredit Corporate Web Platform",
    tagline: "Corporate Financial Services Website & Mobile App Funnel",
    category: "professional",
    categories: ["all", "professional", "web-ecommerce"],
    role: "Frontend Developer",
    timeline: "Jan 2025 – May 2025",
    company: "CooCredit",
    companyUrl: "https://www.coo-credit.com/",
    liveUrl: "https://www.coo-credit.com/",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "SMTP Integration", "Legal Compliance"],
    summary: "The official web presence for CooCredit, featuring interactive loan calculators, mobile application download funnels, SMTP inquiry routing, and regulatory compliance disclosures.",
    problem: "CooCredit needed an authoritative, responsive corporate website to establish institutional credibility, direct users to mobile apps, and securely capture customer inquiries.",
    solution: "Engineered a performant Next.js web application with structured product overviews, legal policy frameworks, and direct SMTP communication pipelines.",
    architectureNotes: [
      "Next.js and React architecture with mobile-optimized responsive breakpoints.",
      "Direct SMTP contact form routing with server-side validation and anti-spam protection.",
      "Dedicated legal and regulatory pages (Privacy Policy, Terms of Service).",
      "Dynamic routing and mobile deep-linking for Google Play and Apple App Store downloads."
    ],
    keyContributions: [
      "Built the full responsive web presence aligned with brand visual standards.",
      "Implemented Privacy Policy, Terms & Conditions, and compliance documentation pages.",
      "Integrated secure contact form handling and mobile application download hubs."
    ],
    technicalHighlights: [
      { label: "Live Website", detail: "https://www.coo-credit.com/" },
      { label: "Technologies", detail: "React / Next.js / Tailwind CSS" },
      { label: "Inquiry System", detail: "SMTP-powered secure contact routing" },
      { label: "Role", detail: "Frontend Developer at CooCredit" }
    ],
    verificationStatus: "Professional Experience"
  },
  {
    id: "banicoop-mobile",
    title: "Banicoop Mobile Application",
    tagline: "Cross-Platform Cooperative Banking & Loan Service Client",
    category: "mobile",
    categories: ["all", "mobile", "professional"],
    role: "Frontend Developer (React Native)",
    timeline: "Nov 2024 – Jan 2025",
    company: "Banicoop",
    tags: ["React Native", "TypeScript", "REST APIs", "Financial UI", "Mobile Performance"],
    summary: "A cross-platform React Native financial application delivering cooperative banking features, loan account tracking, and secure transaction workflows for member users.",
    problem: "Cooperative members required a dependable mobile interface to monitor savings, request credit, and manage repayments without visiting physical branch offices.",
    solution: "Developed modular React Native mobile screens and reusable component architectures connected to secure backend loan and member account APIs.",
    architectureNotes: [
      "React Native cross-platform codebase targeting Android and iOS devices.",
      "Modular design system with reusable inputs, transaction lists, and balance cards.",
      "Integration with backend loan microservices (`banicoop-server` / `loan-gateway`).",
      "Client-side caching and graceful error handling for varying network conditions."
    ],
    keyContributions: [
      "Built and maintained responsive mobile interfaces and reusable component libraries.",
      "Integrated authentication endpoints, balance inquiries, and loan disbursement tracking.",
      "Worked on app performance, device compatibility, and offline feedback states."
    ],
    technicalHighlights: [
      { label: "Platform", detail: "React Native Cross-Platform Mobile" },
      { label: "Services Integrated", detail: "Banicoop Loan & Account Services" },
      { label: "Language", detail: "TypeScript strict typing" },
      { label: "Role", detail: "Frontend Developer at Banicoop" }
    ],
    verificationStatus: "Professional Experience"
  },
  {
    id: "wuzit-ai",
    title: "Wuzit AI",
    tagline: "Financial Crime & Fraud Prevention Platform Frontend",
    category: "ai",
    categories: ["all", "featured", "ai", "professional"],
    role: "Frontend Developer",
    timeline: "Jun 2024 – Sep 2024",
    company: "WuzitAI",
    companyUrl: "https://wuzitai.com/",
    liveUrl: "https://wuzitai.com/",
    featuredOrder: 3,
    tags: ["React 18", "TypeScript", "Vite 5", "TanStack Query", "Framer Motion", "Amplitude Analytics"],
    isPrivateRepo: true,
    summary: "Production marketing and compliance onboarding platform for an enterprise anti-fraud and financial crime intelligence startup.",
    problem: "Financial institutions require high-trust, responsive web interfaces to evaluate fraud detection tooling and access compliance telemetry.",
    solution: "Delivered a clean, high-performance web platform featuring event-driven session replay analytics, fluid modal transitions, and structured onboarding funnels.",
    architectureNotes: [
      "Vite 5 + React 18 single-page application with TypeScript strict typing.",
      "Amplitude browser analytics integration with session replay plugins for conversion analysis.",
      "Framer Motion animation orchestration for modal dialogs and responsive viewports.",
      "TanStack Query for asynchronous client state management."
    ],
    keyContributions: [
      "12 verified authored commits by Ajayi Michael focusing on analytics and interaction systems.",
      "Implemented Amplitude session replay and unique user telemetry pipelines.",
      "Engineered animated modal architectures in `src/animation/modal.ts` and enhanced waitlist conversion flows.",
      "Preserved confidentiality of internal institutional detection models and proprietary scoring algorithms."
    ],
    technicalHighlights: [
      { label: "Analytics Stack", detail: "Amplitude Analytics & Session Replay Plugin" },
      { label: "Authored Commits", detail: "12 Commits across analytics & animations" },
      { label: "UI Architecture", detail: "Framer Motion modal pipelines & TanStack Query" },
      { label: "Confidentiality", detail: "Enterprise proprietary models cleanly segregated" }
    ],
    verificationStatus: "Verified Commits"
  },
  {
    id: "3dhabits",
    title: "3DHabits",
    tagline: "Cross-Platform Habit Tracking with Hardware, HealthKit & BullMQ Architecture",
    category: "mobile",
    categories: ["all", "featured", "mobile", "fullstack", "professional"],
    role: "Software Engineer",
    timeline: "Sep 2026 – Oct 2026",
    company: "3DHabits",
    featuredOrder: 4,
    tags: ["Expo 54", "React Native", "PostgreSQL", "Drizzle ORM", "Hono", "Redis", "BullMQ", "Firebase (FCM)", "HealthKit"],
    isPrivateRepo: true,
    summary: "A cross-platform mobile behavioral app pairing React Native / Expo, Firebase Cloud Messaging (FCM), native OS ScreenTime and HealthKit APIs with a PostgreSQL, Redis, and BullMQ backend.",
    problem: "Habit trackers frequently experience high churn due to manual logging fatigue, unreliable push reminders, and query bottlenecks when scaling relational behavioral records on NoSQL stores.",
    solution: "Built cross-platform mobile features with Expo and FCM push notifications, migrated the data layer from Firestore to normalized PostgreSQL, and offloaded scheduled jobs to decoupled Redis + BullMQ workers.",
    architectureNotes: [
      "Expo 54 cross-platform mobile client (`threedhabits-mobile` v1.0.5) with React Native 0.81.5 and Firebase Cloud Messaging (FCM) for scheduled reminders.",
      "Full schema migration from NoSQL (Firestore) to structured PostgreSQL with Drizzle ORM, normalized schemas, and indexes.",
      "Decoupled background task workers powered by Redis and BullMQ on a Node 22 / Hono backend to reduce synchronous API latency.",
      "Custom native Swift & Kotlin modules interfacing with Apple ScreenTime, Android UsageStats, HealthKit, and Google Health Connect."
    ],
    keyContributions: [
      "Developed cross-platform mobile features with React Native and Expo, integrating Firebase Cloud Messaging (FCM) for reliable push notifications and scheduled reminders.",
      "Planned and executed full schema migrations from NoSQL (Firestore) to structured PostgreSQL, improving complex relational query performance and data integrity.",
      "Architected decoupled background task workers using Redis and BullMQ to reduce synchronous API latency and improve backend reliability under load."
    ],
    technicalHighlights: [
      { label: "Data Migration", detail: "Firestore NoSQL → Structured PostgreSQL" },
      { label: "Async Workers", detail: "Redis + BullMQ Decoupled Job Queues" },
      { label: "Mobile & Push", detail: "Expo 54 / React Native + Firebase FCM" },
      { label: "Native Modules", detail: "ScreenTime, UsageStats & HealthKit" }
    ],
    verificationStatus: "Verified Artifacts"
  },
  {
    id: "mamaguide",
    title: "MamaGuide",
    tagline: "Full-Stack Maternal Health Education & Deep Learning Intent Classification Platform",
    category: "ai",
    categories: ["all", "featured", "ai", "fullstack"],
    role: "Full-Stack & Applied AI Developer",
    timeline: "2026",
    featuredOrder: 5,
    tags: ["React.js", "Node.js", "Express.js", "Python", "Universal Sentence Encoder", "Deep Learning / NLP", "REST API"],
    summary: "A full-stack conversational AI maternal health education platform connecting real-time Deep Learning intent classification (Universal Sentence Encoder) to a Node.js/Express backend, responsive React.js web interface, and administrative analytics dashboard.",
    problem: "Expectant mothers in underserved areas face medical misinformation and barriers to accessing immediate, reliable educational answers for trimester symptoms.",
    solution: "Built a full-stack intent-classification conversational web platform connecting real-time Deep Learning inferences (Universal Sentence Encoder) to a Node.js/Express REST API, responsive React.js client, and live analytics dashboard.",
    architectureNotes: [
      "Real-time Deep Learning intent-classification pipeline powered by Universal Sentence Encoder.",
      "Node.js and Express.js REST API bridging model inference with asynchronous frontend query handling.",
      "Responsive React.js conversational web interface for live user queries and clean interactive feedback.",
      "Administrative analytics dashboard with real-time usage metrics and structured data logging to monitor system performance."
    ],
    keyContributions: [
      "Built the full-stack intent-classification conversational web platform connecting Deep Learning inferences to Node.js/Express APIs and React.js.",
      "Designed structured data logging and analytics endpoints to monitor system health and live usage metrics.",
      "Implemented asynchronous state handling and administrative dashboards for tracking platform performance."
    ],
    technicalHighlights: [
      { label: "AI Inference", detail: "Deep Learning (Universal Sentence Encoder)" },
      { label: "Full-Stack Web", detail: "React.js + Node.js / Express.js REST APIs" },
      { label: "Observability", detail: "Admin Analytics Dashboard & Structured Logging" },
      { label: "Domain Focus", detail: "Maternal Health Education & Intent Triage" }
    ],
    verificationStatus: "Verified Artifacts"
  },
  {
    id: "lupar",
    title: "Lupar",
    tagline: "Geospatial Land-Use Planning & Building Density Analysis Engine",
    category: "experiments",
    categories: ["all", "experiments"],
    role: "Frontend / Spatial Systems Developer",
    timeline: "2023",
    tags: ["Mapbox GL JS", "Turf.js", "React 18", "Vector Tiles", "jsPDF"],
    repoUrl: "https://github.com/Michaelajayi150/lupar",
    summary: "An interactive civil engineering tool running real-time spatial buffer queries against custom vector tilesets with in-browser automated PDF reporting.",
    problem: "Civil planners and real estate assessors require instant spatial density and road network evaluations without operating heavy desktop GIS software.",
    solution: "Engineered a client-side geospatial web application combining Mapbox GL vector tilesets with Turf.js geometric buffering and canvas snapshot rendering.",
    architectureNotes: [
      "Custom vector tileset sources for roads (`lupar_road`) and buildings (`lupar_wgs84`).",
      "Dynamic polygon buffer generation (`turf.buffer(point, radius)`) rendered on a custom GeoJSON map layer.",
      "Client-side canvas capture (`map.getCanvas().toDataURL()`) combined with automated PDF report generation via jsPDF and html2canvas."
    ],
    keyContributions: [
      "Implemented the vector tile rendering and click-to-buffer pipeline in `/src/component/map.jsx`.",
      "Integrated Mapbox Tilequery API for instant perimeter building counts."
    ],
    technicalHighlights: [
      { label: "Spatial Engine", detail: "Turf.js geometric polygon buffering" },
      { label: "Rendering", detail: "Mapbox GL JS custom vector tiles" },
      { label: "Report Generation", detail: "Client-side Canvas capture to PDF" }
    ],
    verificationStatus: "Verified Codebase"
  }
];

export interface Contribution {
  id: string;
  project: string;
  title: string;
  role: string;
  status: "Closed (Unmerged)" | "Merged" | "Published";
  date: string;
  url: string;
  summary: string;
  technicalDetails: string;
  lessonsLearned: string;
}

export const CONTRIBUTIONS: Contribution[] = [
  {
    id: "odk-central-1346",
    project: "ODK Central (getodk/central-frontend)",
    title: "Upstream Pull Request #1346: Entities Filter Label Refinement",
    role: "Open-Source Contributor",
    status: "Closed (Unmerged)",
    date: "Sep 2025 – Oct 2025",
    url: "https://github.com/getodk/central-frontend/pull/1346",
    summary: "Participated in upstream open-source development on ODK Central (the premier digital data collection system for global epidemiology and humanitarian research) addressing issue #1360.",
    technicalDetails: "Proposed changing the entities filter label from 'At' to 'Created at' across the Vue.js + TypeScript frontend. Engaged in detailed code reviews with core maintainers regarding the internationalization (Transifex) pipeline.",
    lessonsLearned: "Discovered that text modifications in enterprise open-source software automatically trigger translator workloads. Learned to inspect translation catalogs (`strings_en.json`) to reuse existing localized keys (`header.createdAt`) rather than adding duplicate strings, and gained firsthand experience navigating CircleCI test requirements."
  }
];
