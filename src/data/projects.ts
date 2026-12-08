export type ProjectCategory =
  | "all"
  | "featured"
  | "mobile"
  | "fullstack"
  | "ai"
  | "web-ecommerce"
  | "professional"
  | "experiments";

export interface ProjectStorySection {
  heading: string;
  paragraphs: string[];
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  urlLabel: string;
}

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
  showArchitectureDiagram?: boolean;
  screenshot?: ProjectScreenshot;
  summary: string;
  problem: string;
  solution: string;
  story: ProjectStorySection[];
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
    companyUrl: "https://jollofspace.com/",
    liveUrl: "https://jollofspace.com/",
    screenshot: {
      src: "/screenshots/jollofspace.png",
      alt: "JollofSpace African food and grocery delivery marketplace website",
      caption: "Live platform at jollofspace.com, connecting diaspora customers with local African restaurants and grocery vendors.",
      urlLabel: "jollofspace.com"
    },
    summary: "A production-grade multi-vendor marketplace connecting African diaspora grocery stores and restaurants with customers, featuring real-time rider tracking, delivery PIN hand-offs, and automated vendor payouts.",
    problem: "African grocery stores and ethnic food vendors in the diaspora struggle with fragmented ordering, lack of real-time courier visibility, and complex multi-vendor checkout logistics.",
    solution: "Engineered cross-platform customer mobile flows in React Native / Expo 54 and contributed backend payment, tax, and delivery API workflows inside a shared TypeScript monorepo.",
    story: [
      {
        heading: "Shipping Reliable Mobile Commerce Across iOS & Android",
        paragraphs: [
          "On JollofSpace, my core focus was turning a multi-vendor marketplace into a responsive, dependable mobile experience that customers could trust during live food and grocery orders. When a user is tracking an active delivery or paying across multiple vendors, small UI glitches or stale cart state immediately break trust.",
          "I worked primarily in React Native and Expo 54, owning customer-facing journeys including authentication, cart state transitions, wallet interactions, and live order tracking with delivery PIN hand-offs. Rather than letting screen-level state fragment across nested navigators, I focused on predictable state flow and clean API boundaries."
        ]
      },
      {
        heading: "Payments, Logistics Integration & Rendering Performance",
        paragraphs: [
          "Beyond the UI layer, I integrated RESTful endpoints, Stripe payment flows, and third-party courier dispatch workflows so orders moved cleanly from checkout to fulfillment. I also contributed backend delivery and tax calculation logic within the shared NestJS workspace.",
          "A major part of my day-to-day engineering work involved profiling and fixing client-side rendering bottlenecks across lower-end Android and iOS devices: trimming unnecessary re-renders, reducing memory overhead during list browsing, and hardening edge-case network recovery during checkout."
        ]
      }
    ],
    architectureNotes: [
      "Shared TypeScript monorepo coordinating mobile, web, vendor, admin, and API workspaces.",
      "Cross-platform mobile client built on React Native & Expo 54 with NativeWind styling and EAS build profiles.",
      "Stripe Connect payment integration paired with third-party courier dispatch and real-time order updates.",
      "Focus on predictable client state, graceful network recovery, and low memory overhead across devices."
    ],
    keyContributions: [
      "Over 180 verified authored commits across the monorepo.",
      "Built customer mobile flows: authentication, cart state management, wallet management, and live order tracking with delivery PIN hand-offs.",
      "Integrated Stripe payment workflows, third-party logistics APIs, and contributed backend delivery and tax logic.",
      "Diagnosed and resolved client-side rendering bottlenecks to improve transactional reliability across Android and iOS devices."
    ],
    technicalHighlights: [
      { label: "Authored Commits", detail: "180+ Commits by Ajayi Michael" },
      { label: "Mobile Framework", detail: "React Native / Expo 54 / NativeWind" },
      { label: "Payments & Logistics", detail: "Stripe Connect & Courier Dispatch" },
      { label: "Focus Area", detail: "Mobile UX, State & Checkout Reliability" }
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
    showArchitectureDiagram: true,
    summary: "An autonomous financial audit and investigation tool designed to resolve transactional drift across POS records, deliveries, invoices, and bank settlements through deterministic graph tracing and conversational speech AI.",
    problem: "When merchant payments, POS terminal batches, and bank deposits desynchronize, human accountants spend hours manually reconciling spreadsheets. Timing delays and partial charges often trigger false fraud alarms.",
    solution: "Built a client-side deterministic graph investigation engine with automated hypothesis evaluation and an offline-first browser-native voice pipeline adapted for West African business dialects.",
    story: [
      {
        heading: "Why Deterministic Tracing Beats Black-Box Guessing",
        paragraphs: [
          "TRACE started from a practical observation: financial discrepancies in real merchant operations rarely look like textbook fraud. More often, a POS batch settles 24 hours late, a rider delivers a partial order, or two invoices reference the same bank transfer. Sending raw ledgers to a black-box LLM without deterministic verification introduces hallucination risk.",
          "I designed TRACE around a deterministic client-side graph engine in TypeScript. Every customer, order, invoice, POS slip, and bank deposit is modeled as a traceable node, and discrepancies are evaluated through an explicit state machine that classifies each anomaly as missing, duplicate, partial, misattributed, or a false alarm, with transparent supporting evidence."
        ]
      },
      {
        heading: "Solving Phonetic Currency Speech for Nigerian Business Contexts",
        paragraphs: [
          "To make investigations fast and hands-free, I built a zero-cloud voice layer using the browser-native Web Speech API configured for Nigerian and British English locales ('en-NG' / 'en-GB').",
          "One subtle bug surfaced immediately during testing: standard browser speech synthesizers misread currency strings like ₦310,000 or abbreviations. I wrote a phonetic currency normalization layer that converts raw financial figures into natural spoken phrasing before TTS playback, keeping the entire investigation loop responsive at sub-millisecond client latency."
        ]
      }
    ],
    architectureNotes: [
      "Graph investigation engine evaluating entity relationships across customer, order, invoice, delivery, POS, and banking layers.",
      "Formal state machine classifying discrepancies (missing, duplicate, partial, misattributed, false_alarm) with confidence scoring.",
      "Phonetic currency normalization: algorithmically converts currency notation (e.g. ₦310,000) to natural spoken language before TTS invocation.",
      "Browser-native Web Speech API with Nigerian locale accent adaptation ('en-NG' / 'en-GB') and fallback support."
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
    liveUrl: "https://linkfortelimited.com/",
    tags: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Tailwind CSS", "REST APIs"],
    screenshot: {
      src: "/screenshots/linkforte-loans.png",
      alt: "Linkforte Micro-Lending public web platform homepage",
      caption: "Live public web presence at linkfortelimited.com, serving as the customer entry point into the digital loan application workflow.",
      urlLabel: "linkfortelimited.com"
    },
    summary: "A production loan origination platform comprising a customer-facing loan application portal, automated underwriting workflows, and an internal loan administration console.",
    problem: "Manual loan applications resulted in paperwork delays, incomplete KYC verification, and opaque underwriting reviews for prospective borrowers.",
    solution: "Delivered a centralized digital loan processing experience combining structured client-side validation, RESTful backend workflows, and internal officer review dashboards.",
    story: [
      {
        heading: "Replacing Paperwork Bottlenecks with Structured Digital Flows",
        paragraphs: [
          "At Linkforte Group, borrowers previously had to navigate slow manual reviews where missing KYC documents or inconsistent application fields stalled approvals. My role spanned both the frontend web interfaces and the backend Node.js/Express services powering loan intake.",
          "On the client side, I built responsive React and TypeScript interfaces for the public web presence, borrower loan application flow, and internal administrative dashboard, focusing on clear step-by-step validation so incomplete submissions were caught before ever reaching review officers."
        ]
      },
      {
        heading: "Backend Validation & Reliable Transaction Workflows",
        paragraphs: [
          "On the server side, I engineered modular RESTful APIs and structured database schemas to track onboarding, KYC verification states, and loan lifecycle transitions cleanly. Automating validation checks reduced manual back-and-forth for the operations team while keeping error handling transparent and predictable."
        ]
      }
    ],
    architectureNotes: [
      "Responsive React and TypeScript web interfaces for public onboarding, borrower portals, and officer review dashboards.",
      "Modular Node.js and Express REST APIs handling loan origination, KYC validation, and status transitions.",
      "Structured database schemas supporting financial workflows and high-frequency transaction records.",
      "Strict client- and server-side payload validation with bearer token authentication."
    ],
    keyContributions: [
      "Built the public Linkforte web presence, customer loan application portal, and internal admin dashboard.",
      "Engineered backend REST APIs, authentication, and automated data validation pipelines.",
      "Designed structured schemas supporting KYC verification and loan lifecycle tracking."
    ],
    technicalHighlights: [
      { label: "Application Type", detail: "Loan Origination & Admin Dashboard" },
      { label: "Frontend Stack", detail: "React / TypeScript / Tailwind CSS" },
      { label: "Backend Services", detail: "Node.js / Express / PostgreSQL" },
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
    screenshot: {
      src: "/screenshots/happyfeet.png",
      alt: "HappyFeet Design Store live e-commerce storefront",
      caption: "Live production storefront at happyfeetdesign.com built with Astro 5 Islands and React 19.",
      urlLabel: "happyfeetdesign.com"
    },
    summary: "A modern, responsive e-commerce storefront for an artisanal footwear brand, engineered for fast page loads, interactive product showcases, and seamless checkout ergonomics.",
    problem: "Traditional heavy e-commerce templates suffered from slow mobile load times and clunky catalog navigation on cellular networks.",
    solution: "Built a content-optimized storefront combining Astro 5 server-rendered pages with React 19 interactive islands, touch-friendly product galleries, and responsive checkout ergonomics.",
    story: [
      {
        heading: "Prioritizing Mobile Speed Without Sacrificing Visual Craft",
        paragraphs: [
          "Footwear e-commerce lives or dies on mobile visual presentation. Shoppers expect crisp product galleries, smooth swipe gestures, and instant category browsing even on slower cellular connections. Heavy single-page store templates often ship hundreds of kilobytes of JavaScript before the first product photo becomes interactive.",
          "I chose Astro 5 with React 19 Islands so static catalog pages, SEO metadata, and layout shells render with minimal client JavaScript, while interactive product galleries and catalog filters hydrate selectively only where users actually interact."
        ]
      },
      {
        heading: "From Design System to Live Production Deployment",
        paragraphs: [
          "I took the storefront from initial architecture to live deployment at happyfeetdesign.com, implementing responsive product discovery, touch-calibrated Swiper carousels, and clean Tailwind CSS design tokens that scale smoothly from small phones to wide desktop displays."
        ]
      }
    ],
    architectureNotes: [
      "Astro 5 Islands Architecture ensuring minimal client-side JavaScript overhead.",
      "React 19 interactive product gallery with touch-friendly carousel gestures.",
      "Tailwind CSS v4 with custom responsive design tokens.",
      "Automated SEO meta tag generation and mobile-first browsing ergonomics."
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
    screenshot: {
      src: "/screenshots/coocredit-web.png",
      alt: "CooCredit corporate digital finance website",
      caption: "Live corporate website at coo-credit.com featuring mobile app download funnels and compliance pages.",
      urlLabel: "coo-credit.com"
    },
    summary: "The official web presence for CooCredit, featuring responsive product overviews, mobile application download funnels, SMTP inquiry routing, and regulatory compliance disclosures.",
    problem: "CooCredit needed an authoritative, responsive corporate website to establish institutional credibility, direct users to mobile apps, and securely capture customer inquiries.",
    solution: "Engineered a performant Next.js web application with structured product overviews, legal policy frameworks, and direct SMTP communication pipelines.",
    story: [
      {
        heading: "Building Trust for a Digital Finance Brand",
        paragraphs: [
          "For a fintech product, the corporate website is the first trust checkpoint before a user installs the mobile app. My focus on CooCredit was delivering a clean, fast, cross-browser Next.js web presence that communicates clarity and compliance.",
          "I built the responsive landing and product pages, implemented the Privacy Policy and Terms & Conditions compliance pages required for app store review and user transparency, and connected direct app download funnels for mobile visitors."
        ]
      },
      {
        heading: "Reliable Inquiry Routing & Cross-Browser Polish",
        paragraphs: [
          "I also integrated the SMTP-powered contact form with clean validation and feedback states so customer inquiries reach the team reliably without third-party form friction, while verifying layout stability across desktop and mobile browsers."
        ]
      }
    ],
    architectureNotes: [
      "Next.js and React architecture with mobile-optimized responsive breakpoints.",
      "Direct SMTP contact form routing with validation and reliable feedback states.",
      "Dedicated legal and regulatory pages (Privacy Policy, Terms & Conditions).",
      "Cross-platform mobile application download funnels."
    ],
    keyContributions: [
      "Built the full responsive web presence aligned with brand visual standards.",
      "Implemented Privacy Policy, Terms & Conditions, and compliance documentation pages.",
      "Integrated secure SMTP contact form handling and mobile application download hubs."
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
    role: "Full-Stack & Mobile Developer",
    timeline: "Jul 2024 – Aug 2025",
    company: "Banicoop",
    tags: ["React Native", "Node.js", "PostgreSQL", "TypeScript", "JWT / RBAC", "REST APIs"],
    summary: "A cross-platform React Native financial application and backend ledger layer delivering cooperative banking features, loan account tracking, and secure transaction workflows for member users.",
    problem: "Cooperative members required a dependable mobile interface to monitor savings, request credit, and manage repayments without visiting physical branch offices.",
    solution: "Developed modular React Native mobile screens paired with secure Node.js/PostgreSQL backend ledger services enforcing tokenized authentication, RBAC, and payload encryption.",
    story: [
      {
        heading: "Designing Predictable Mobile Banking Interfaces",
        paragraphs: [
          "Cooperative finance users often check balances and loan schedules on intermittent mobile networks. On Banicoop, I built reusable React Native screens and modular UI components for balances, transaction histories, and loan status tracking, paying close attention to loading states and graceful offline error feedback."
        ]
      },
      {
        heading: "Hardening Backend Financial Ledgers",
        paragraphs: [
          "On the server side, I worked with Node.js, Express.js, and PostgreSQL to maintain secure financial ledgers for member accounts and operations, implementing tokenized JWT authentication, role-based access control (RBAC), and payload encryption across API endpoints to safeguard sensitive financial data."
        ]
      }
    ],
    architectureNotes: [
      "React Native cross-platform codebase targeting Android and iOS devices.",
      "Modular design system with reusable inputs, transaction lists, and balance cards.",
      "Secure Node.js, Express.js, and PostgreSQL financial ledger services with JWT and RBAC.",
      "Client-side caching and graceful error handling for varying network conditions."
    ],
    keyContributions: [
      "Built and maintained responsive React Native mobile interfaces and reusable component libraries.",
      "Architected and maintained secure backend financial ledgers using Node.js, Express.js, and PostgreSQL.",
      "Implemented tokenized authentication (JWT), RBAC, and payload encryption across API endpoints."
    ],
    technicalHighlights: [
      { label: "Platform", detail: "React Native Cross-Platform Mobile" },
      { label: "Backend Ledger", detail: "Node.js / Express / PostgreSQL" },
      { label: "Security", detail: "JWT Auth, RBAC & Payload Encryption" },
      { label: "Role", detail: "Full-Stack & Mobile Developer" }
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
    screenshot: {
      src: "/screenshots/wuzit-ai.png",
      alt: "WuzitAI public marketing and onboarding website",
      caption: "Public web platform at wuzitai.com where I engineered waitlist modal interactions and Amplitude analytics telemetry.",
      urlLabel: "wuzitai.com"
    },
    featuredOrder: 3,
    tags: ["React 18", "TypeScript", "Vite 5", "TanStack Query", "Framer Motion", "Amplitude Analytics"],
    isPrivateRepo: true,
    summary: "Production marketing and compliance onboarding platform for an enterprise anti-fraud and financial crime intelligence startup.",
    problem: "Financial institutions require high-trust, responsive web interfaces to evaluate fraud detection tooling and onboard cleanly while giving the product team visibility into conversion drop-offs.",
    solution: "Contributed event-driven Amplitude session replay analytics, fluid Framer Motion modal transitions, and structured TanStack Query waitlist flows on the public web frontend.",
    story: [
      {
        heading: "Focused Frontend Ownership: Analytics & Interaction Polish",
        paragraphs: [
          "On Wuzit AI, my contributions were tightly scoped to the public-facing React 18 / Vite web platform, cleanly separated from the company's internal fraud detection models. The goal was to make waitlist onboarding feel crisp and give the product team actionable visibility into user journeys.",
          "Across 12 verified commits, I instrumented Amplitude browser analytics with session replay and unique-user tracking around waitlist conversion events, and refined modal dialog choreography using Framer Motion so interactions stayed fluid across desktop and mobile viewports."
        ]
      }
    ],
    architectureNotes: [
      "Vite 5 + React 18 single-page application with strict TypeScript typing.",
      "Amplitude browser analytics integration with session replay plugins for conversion analysis.",
      "Framer Motion animation orchestration for modal dialogs and responsive viewports.",
      "TanStack Query for asynchronous waitlist submission state management."
    ],
    keyContributions: [
      "12 verified authored commits focusing on analytics instrumentation and interaction systems.",
      "Implemented Amplitude session replay and unique user telemetry pipelines for waitlist submissions.",
      "Engineered animated modal architectures and enhanced waitlist conversion flows.",
      "Maintained strict separation between public web telemetry and confidential institutional models."
    ],
    technicalHighlights: [
      { label: "Analytics Stack", detail: "Amplitude Analytics & Session Replay" },
      { label: "Authored Commits", detail: "12 Commits across analytics & motion" },
      { label: "UI Architecture", detail: "Framer Motion modals & TanStack Query" },
      { label: "Scope Boundary", detail: "Public web frontend & conversion telemetry" }
    ],
    verificationStatus: "Verified Commits"
  },
  {
    id: "3dhabits",
    title: "3DHabits",
    tagline: "Cross-Platform Habit Tracking, PostgreSQL Migration & Async Worker Pipelines",
    category: "mobile",
    categories: ["all", "featured", "mobile", "fullstack", "professional"],
    role: "Software Engineer",
    timeline: "Sep 2026 – Oct 2026",
    company: "3DHabits",
    featuredOrder: 4,
    tags: ["Expo 54", "React Native", "PostgreSQL", "Drizzle ORM", "Redis", "BullMQ", "Firebase (FCM)"],
    isPrivateRepo: true,
    summary: "Cross-platform behavioral habit-tracking platform where I built React Native / Expo push notification workflows, executed a full Firestore-to-PostgreSQL schema migration, and architected Redis/BullMQ background workers.",
    problem: "Habit trackers suffer from churn when scheduled reminders arrive unreliably, and relational analytics become slow and error-prone when queried directly against a document-oriented NoSQL store.",
    solution: "Shipped Firebase Cloud Messaging (FCM) mobile reminder workflows, migrated the data layer from Firestore to normalized PostgreSQL schemas, and moved scheduled workloads into decoupled Redis + BullMQ workers.",
    story: [
      {
        heading: "Migrating from NoSQL (Firestore) to Structured PostgreSQL",
        paragraphs: [
          "One of my highest-impact engineering responsibilities at 3DHabits was planning and executing a full schema migration from Firestore to structured PostgreSQL. As behavioral logs and relational queries grew more complex, document-store workarounds made integrity checks and multi-entity queries brittle.",
          "I designed normalized PostgreSQL tables and targeted indexes using Drizzle ORM, ensuring clean relational integrity and faster query performance without disrupting client synchronization."
        ]
      },
      {
        heading: "Decoupling Scheduled Jobs & Push Notifications",
        paragraphs: [
          "Habit reminders and recurring background checks should never block synchronous API requests. I architected decoupled background task workers using Redis and BullMQ to offload scheduled jobs from the main request cycle, significantly improving API responsiveness and reliability under load.",
          "On the mobile side in React Native and Expo, I built cross-platform features and integrated Firebase Cloud Messaging (FCM) end-to-end with the server-side notification pipeline so scheduled reminders land reliably on user devices."
        ]
      }
    ],
    architectureNotes: [
      "Cross-platform React Native & Expo mobile features integrated with Firebase Cloud Messaging (FCM) for scheduled reminders.",
      "Full schema migration from NoSQL (Firestore) to normalized PostgreSQL tables and indexes.",
      "Decoupled background task workers powered by Redis and BullMQ to reduce synchronous API latency.",
      "Server-side notification pipelines synchronized cleanly with client-side mobile state."
    ],
    keyContributions: [
      "Developed cross-platform mobile features with React Native and Expo, integrating Firebase Cloud Messaging (FCM) for reliable push notifications and scheduled reminders.",
      "Planned and executed full schema migrations from NoSQL (Firestore) to structured PostgreSQL, improving complex relational query performance and data integrity.",
      "Architected decoupled background task workers using Redis and BullMQ to reduce synchronous API latency and improve backend reliability under load."
    ],
    technicalHighlights: [
      { label: "Data Migration", detail: "Firestore NoSQL → Structured PostgreSQL" },
      { label: "Async Workers", detail: "Redis + BullMQ Decoupled Job Queues" },
      { label: "Mobile & Push", detail: "Expo / React Native + Firebase FCM" },
      { label: "Engineering Focus", detail: "Data Integrity & Low-Latency Backends" }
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
    showArchitectureDiagram: true,
    summary: "A full-stack conversational AI maternal health education platform connecting real-time Deep Learning intent classification (Universal Sentence Encoder) to a Node.js/Express backend, responsive React.js web interface, and administrative analytics dashboard.",
    problem: "Expectant mothers in underserved areas face medical misinformation and barriers to accessing immediate, reliable educational answers for trimester symptoms.",
    solution: "Built a full-stack intent-classification conversational web platform connecting real-time Deep Learning inferences (Universal Sentence Encoder) to a Node.js/Express REST API, responsive React.js client, and live analytics dashboard.",
    story: [
      {
        heading: "Bridging Deep Learning Inference with Real-World Web UX",
        paragraphs: [
          "MamaGuide was built to give expectant mothers fast, structured maternal health education without exposing them to unverified open-ended text generation. Instead of free-form hallucinations, incoming questions are classified in real time using a Deep Learning intent model powered by Universal Sentence Encoder.",
          "I built the full-stack application connecting those real-time inferences to a Node.js and Express.js REST API and a responsive React.js conversational interface with clean asynchronous state handling and safe fallback responses for unclassified queries."
        ]
      },
      {
        heading: "Observability & Administrative Analytics",
        paragraphs: [
          "To understand what expectant mothers ask most and monitor model performance over time, I designed structured data logging endpoints and an administrative analytics dashboard surfacing real-time usage metrics and query trends."
        ]
      }
    ],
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
    showArchitectureDiagram: true,
    summary: "An interactive civil engineering tool running real-time spatial buffer queries against custom vector tilesets with in-browser automated PDF reporting.",
    problem: "Civil planners and real estate assessors require instant spatial density and road network evaluations without operating heavy desktop GIS software.",
    solution: "Engineered a client-side geospatial web application combining Mapbox GL vector tilesets with Turf.js geometric buffering and canvas snapshot rendering.",
    story: [
      {
        heading: "Bringing Spatial Buffer Analysis Into the Browser",
        paragraphs: [
          "Desktop GIS tools are powerful but slow to share with stakeholders. With Lupar, I explored how far client-side geospatial computing could go inside a standard browser using Mapbox GL JS and Turf.js.",
          "Clicking any coordinate on the map dynamically computes a geometric radius buffer polygon, queries the perimeter building count via Mapbox Tilequery against custom vector tilesets, and exports a clean canvas-captured PDF report directly in the browser with jsPDF."
        ]
      }
    ],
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
