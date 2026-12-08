export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  website?: string;
  summary: string;
  highlights: string[];
  skills: string[];
  associatedProjectIds?: string[];
  isDiscontinued?: boolean;
  isCurrent?: boolean;
}

export const EXPERIENCES: Experience[] = [
  {
    id: "petrong",
    company: "Petrong Software Solutions",
    role: "Junior Frontend & Mobile App Developer",
    period: "Oct 2026 – Present",
    location: "Remote · Lagos, Nigeria",
    website: "https://www.petrongsoftware.com",
    isCurrent: true,
    summary: "Developing production web and cross-platform mobile applications with React, Next.js, and React Native, integrating internal and external APIs across client software products.",
    highlights: [
      "Building responsive, user-friendly web applications using React and Next.js.",
      "Developing cross-platform mobile applications with JavaScript and React Native.",
      "Integrating internal and external REST APIs across web and mobile client architectures.",
      "Collaborating with engineering and product teams to ship new software products and enhance existing client platforms."
    ],
    skills: ["React", "Next.js", "React Native", "JavaScript", "TypeScript", "REST APIs"],
    associatedProjectIds: []
  },
  {
    id: "3dhabits",
    company: "3DHabits",
    role: "Software Engineer",
    period: "Sep 2026 – Oct 2026",
    location: "Remote",
    summary: "Engineered cross-platform mobile features, Firestore-to-PostgreSQL database migrations, and decoupled Redis/BullMQ background worker pipelines for a behavioral habit-tracking platform.",
    highlights: [
      "Developed cross-platform mobile features with React Native and Expo, integrating Firebase Cloud Messaging (FCM) for reliable push notifications and scheduled reminders.",
      "Planned and executed full schema migrations from NoSQL (Firestore) to structured PostgreSQL, designing normalized schemas and indexes to improve complex relational query performance and data integrity.",
      "Architected decoupled background task workers using Redis and BullMQ to offload scheduled jobs from the main request cycle, reducing synchronous API latency and improving backend reliability under load."
    ],
    skills: ["React Native", "Expo 54", "TypeScript", "PostgreSQL", "Drizzle ORM", "Hono", "Redis", "BullMQ", "Firebase (FCM)"],
    associatedProjectIds: ["3dhabits"]
  },
  {
    id: "jollofspace",
    company: "JollofSpace",
    role: "React Native & Full-Stack Developer",
    period: "Sep 2025 – May 2026",
    location: "Remote",
    summary: "Built and shipped the cross-platform Android and iOS customer mobile application and integrated Stripe payment gateways and third-party logistics workflows across a multi-vendor Turborepo monorepo.",
    highlights: [
      "Built and shipped cross-platform Android and iOS interfaces in React Native and Expo, focusing on responsive layouts, smooth navigation, and dependable state management.",
      "Integrated RESTful APIs, Stripe payment gateways, and third-party logistics workflows (Uber Direct) into the mobile application for end-to-end order processing.",
      "Diagnosed and resolved client-side rendering bottlenecks, reducing memory overhead and improving transactional reliability across devices."
    ],
    skills: ["React Native", "Expo 54", "TypeScript", "NestJS 10", "Turborepo", "Stripe", "MongoDB", "Socket.io"],
    associatedProjectIds: ["jollofspace"]
  },
  {
    id: "linkforte",
    company: "Linkforte Group",
    role: "Full-Stack Developer",
    period: "May 2025 – Nov 2025",
    location: "Hybrid · Lagos, Nigeria",
    website: "https://linkfortelimited.com/",
    summary: "Architected and delivered the Linkforte fintech web platform, automated loan application and KYC verification workflows, internal administrative dashboards, and client-facing digital storefronts.",
    highlights: [
      "Engineered backend RESTful APIs in Node.js and Express.js alongside responsive React.js and TypeScript web interfaces for a fintech loan processing platform and administrative dashboard.",
      "Designed scalable PostgreSQL database schemas to support financial workflows, KYC verification pipelines, and high-frequency transaction records.",
      "Automated data validation and decision-engine pipelines, reducing manual review bottlenecks.",
      "Built and deployed HappyFeet Design Store, a responsive footwear e-commerce platform using Astro, React, and Tailwind CSS."
    ],
    skills: ["React.js", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Astro", "Tailwind CSS", "REST APIs"],
    associatedProjectIds: ["linkforte-loans", "happyfeet"]
  },
  {
    id: "coocredit",
    company: "CooCredit",
    role: "Frontend Developer",
    period: "Jan 2025 – May 2025",
    location: "Remote · Nigeria",
    website: "https://www.coo-credit.com/",
    summary: "Engineered responsive corporate web interfaces for CooCredit, integrating email inquiry pipelines, regulatory policy frameworks, and mobile app download funnels.",
    highlights: [
      "Built the responsive company marketing website using React and Next.js.",
      "Implemented comprehensive Privacy Policy and Terms & Conditions compliance interfaces.",
      "Integrated SMTP-powered inquiry delivery and interactive contact forms.",
      "Connected cross-platform mobile application download funnels and app store links."
    ],
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "SMTP Integration", "Responsive Design"],
    associatedProjectIds: ["coocredit-web"]
  },
  {
    id: "banicoop",
    company: "Banicoop",
    role: "Full-Stack & Mobile Developer",
    period: "Jul 2024 – Aug 2025",
    location: "Remote · Nigeria",
    summary: "Architected secure backend financial ledgers and developed cross-platform React Native mobile and web interfaces for cooperative member accounts and financial operations.",
    highlights: [
      "Architected and maintained secure backend ledgers using Node.js, Express.js, and PostgreSQL to manage cooperative member accounts and financial operations.",
      "Implemented tokenized authentication (JWT), role-based access control (RBAC), and payload encryption across API endpoints.",
      "Built responsive React Native mobile screens and web interfaces ensuring seamless real-time data synchronization across platforms."
    ],
    skills: ["React Native", "Node.js", "Express.js", "PostgreSQL", "TypeScript", "JWT / RBAC", "REST APIs"],
    associatedProjectIds: ["banicoop-mobile"]
  },
  {
    id: "wuzitai",
    company: "WuzitAI",
    role: "Frontend Developer",
    period: "Jun 2024 – Sep 2024",
    location: "Remote · Nigeria",
    website: "https://wuzitai.com/",
    summary: "Engineered waitlist conversion funnels, session analytics instrumentation, and animated modal pipelines for an enterprise financial crime and fraud prevention startup.",
    highlights: [
      "Contributed to the production waitlist web platform with high-conversion landing flows.",
      "Integrated Amplitude browser analytics with session replay plugins for conversion tracking.",
      "Engineered animated modal architectures using Framer Motion (`src/animation/modal.ts`).",
      "Maintained strict boundaries separating public web telemetry from internal fraud models."
    ],
    skills: ["React 18", "TypeScript", "Vite", "Framer Motion", "TanStack Query", "Amplitude Analytics"],
    associatedProjectIds: ["wuzit-ai"]
  },
  {
    id: "konectin",
    company: "Konectin",
    role: "Lead Engineer",
    period: "Nov 2022 – Jun 2024",
    location: "Remote · Nigeria",
    isDiscontinued: true,
    summary: "Owned zero-to-one technical architecture for an enterprise SaaS matching platform built with React.js, Next.js, and Node.js, taking the product from initial concept to live production.",
    highlights: [
      "Owned backend architecture, RESTful API design, data routing pipelines, and middleware structure alongside web interfaces.",
      "Established automated CI/CD deployment pipelines on Vercel and Netlify, enabling rapid feature releases and maintaining high platform availability.",
      "Led sprint planning, code reviews, and modular coding standards across a remote engineering team.",
      "Note: Konectin was discontinued following its acquisition; included for verified leadership and engineering history."
    ],
    skills: ["React.js", "Next.js", "TypeScript", "Node.js", "CI/CD", "Team Leadership"],
    associatedProjectIds: []
  }
];
