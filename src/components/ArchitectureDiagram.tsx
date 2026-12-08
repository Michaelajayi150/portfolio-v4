import React from "react";

interface ArchNode {
  id: string;
  col: number; // 0, 1, 2
  row: number; // 0, 1, 2
  title: string;
  lines: [string, string];
  owned?: boolean; // true = personally authored/owned by Ajayi Michael
  badge?: string;
}

interface ArchEdge {
  from: string;
  to: string;
  label: string;
  owned?: boolean;
  dashed?: boolean;
}

interface BlueprintSpec {
  subtitle: string;
  nodes: ArchNode[];
  edges: ArchEdge[];
  footnote?: string;
}

const BLUEPRINTS: Record<string, BlueprintSpec> = {
  jollofspace: {
    subtitle: "Turborepo Multi-Vendor Delivery & Split-Settlement Architecture",
    nodes: [
      {
        id: "mobile",
        col: 0,
        row: 0,
        title: "Customer Mobile App",
        lines: ["React Native · Expo 54", "Auth · Cart · Wallet · PIN"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "portals",
        col: 0,
        row: 1,
        title: "Web / Vendor / Admin",
        lines: ["Shared Turborepo Apps", "Merchant & Ops Portals"],
      },
      {
        id: "api",
        col: 1,
        row: 0,
        title: "NestJS 10 Core API",
        lines: ["Delivery & Tax Controllers", "Order & Payment Logic"],
        owned: true,
        badge: "CONTRIBUTED",
      },
      {
        id: "socket",
        col: 1,
        row: 1,
        title: "Socket.io Gateway",
        lines: ["Real-Time Order Events", "Live Courier Coordinates"],
      },
      {
        id: "stripe",
        col: 2,
        row: 0,
        title: "Stripe Connect",
        lines: ["Multi-Party Checkout", "Automated Vendor Payouts"],
      },
      {
        id: "uber",
        col: 2,
        row: 1,
        title: "Uber Direct & MongoDB",
        lines: ["Courier Dispatch Protocol", "Multi-Tenant Store Ledger"],
      },
    ],
    edges: [
      { from: "mobile", to: "api", label: "REST · JWT / OAuth", owned: true },
      { from: "mobile", to: "socket", label: "Live Tracking + PIN", owned: true },
      { from: "portals", to: "api", label: "Shared Workspace API" },
      { from: "api", to: "stripe", label: "Payment & Tax Split", owned: true },
      { from: "api", to: "uber", label: "Dispatch + Persistence", owned: true },
    ],
    footnote: "180+ authored commits spanning Expo 54 mobile flows, NestJS delivery/tax controllers, and Stripe/logistics integration.",
  },

  trace: {
    subtitle: "Zero-Cloud Voice Pipeline & Deterministic Financial Graph Engine",
    nodes: [
      {
        id: "speech",
        col: 0,
        row: 0,
        title: "Web Speech API",
        lines: ["Browser-Native Capture", "en-NG / en-GB Locale"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "records",
        col: 0,
        row: 1,
        title: "Financial Streams",
        lines: ["POS · Invoices · Bank", "Delivery Batch Records"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "normalizer",
        col: 1,
        row: 0,
        title: "Phonetic Normalizer",
        lines: ["Currency → Spoken Words", "Pre-TTS Disambiguation"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "dag",
        col: 1,
        row: 1,
        title: "DAG Graph Reconciler",
        lines: ["Sub-ms Entity Tracing", "Drift & Duplicate Rules"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "store",
        col: 2,
        row: 0,
        title: "Zustand Event Store",
        lines: ["Timeline Event Sourcing", "Reactive Audit UI"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "verdict",
        col: 2,
        row: 1,
        title: "Hypothesis Classifier",
        lines: ["Supported / Refuted", "Confidence Scoring"],
        owned: true,
        badge: "BUILT",
      },
    ],
    edges: [
      { from: "speech", to: "normalizer", label: "Transcript + ₦ Parsing", owned: true },
      { from: "records", to: "dag", label: "Entity Graph Build", owned: true },
      { from: "normalizer", to: "store", label: "Voice Query Events", owned: true },
      { from: "dag", to: "verdict", label: "Deterministic Proof", owned: true },
      { from: "verdict", to: "store", label: "Audit Trail Update", owned: true },
    ],
    footnote: "Sole architect & engineer: built the full client-edge reconciliation engine, phonetic currency normalizer, and reactive state layer.",
  },

  "3dhabits": {
    subtitle: "Mobile FCM Push, Firestore → PostgreSQL Migration & BullMQ Workers",
    nodes: [
      {
        id: "rn",
        col: 0,
        row: 0,
        title: "Expo 54 Mobile App",
        lines: ["React Native Features", "FCM Push & Reminders"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "native",
        col: 0,
        row: 1,
        title: "OS Telemetry Modules",
        lines: ["ScreenTime · UsageStats", "HealthKit / Health Connect"],
      },
      {
        id: "hono",
        col: 1,
        row: 0,
        title: "Hono API (Node 22)",
        lines: ["Low-Latency Endpoints", "Client Data Sync"],
      },
      {
        id: "bullmq",
        col: 1,
        row: 1,
        title: "Redis + BullMQ Queue",
        lines: ["Decoupled Async Workers", "Scheduled Job Offload"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "postgres",
        col: 2,
        row: 0,
        title: "PostgreSQL + Drizzle",
        lines: ["Normalized Schemas", "Migrated from Firestore"],
        owned: true,
        badge: "MIGRATED",
      },
      {
        id: "fcm",
        col: 2,
        row: 1,
        title: "Firebase Messaging",
        lines: ["Server Push Pipeline", "Scheduled Habit Alerts"],
        owned: true,
        badge: "BUILT",
      },
    ],
    edges: [
      { from: "rn", to: "hono", label: "Habit Sync API", owned: true },
      { from: "native", to: "rn", label: "Verified Device Proof" },
      { from: "hono", to: "postgres", label: "Relational Queries", owned: true },
      { from: "hono", to: "bullmq", label: "Enqueue Async Jobs", owned: true },
      { from: "bullmq", to: "fcm", label: "Dispatch Reminders", owned: true },
    ],
    footnote: "Personally led the Firestore → PostgreSQL schema migration, Redis/BullMQ worker architecture, and FCM mobile notification pipeline.",
  },

  mamaguide: {
    subtitle: "Full-Stack Maternal Health Chat & Deep Learning Intent Pipeline",
    nodes: [
      {
        id: "chat",
        col: 0,
        row: 0,
        title: "React.js Chat Client",
        lines: ["Responsive Maternal UI", "Async Query Feedback"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "admin",
        col: 0,
        row: 1,
        title: "Admin Analytics UI",
        lines: ["Live Usage Metrics", "System Health Monitor"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "express",
        col: 1,
        row: 0,
        title: "Node.js / Express API",
        lines: ["Intent Routing & Auth", "Fallback Contracts"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "logger",
        col: 1,
        row: 1,
        title: "Telemetry & Logging",
        lines: ["Structured Query Logs", "Analytics Aggregation"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "use",
        col: 2,
        row: 0,
        title: "Deep Learning Engine",
        lines: ["Universal Sentence", "Encoder + Intent Triage"],
        owned: true,
        badge: "INTEGRATED",
      },
      {
        id: "kb",
        col: 2,
        row: 1,
        title: "Guidance Contracts",
        lines: ["Trimester Milestones", "Safe Fallback Answers"],
        owned: true,
        badge: "BUILT",
      },
    ],
    edges: [
      { from: "chat", to: "express", label: "REST Query Stream", owned: true },
      { from: "express", to: "use", label: "Real-Time Inference", owned: true },
      { from: "use", to: "kb", label: "Classified Intent", owned: true },
      { from: "express", to: "logger", label: "Audit & Metrics", owned: true },
      { from: "logger", to: "admin", label: "Live Dashboard Feed", owned: true },
    ],
    footnote: "End-to-end full-stack implementation connecting Universal Sentence Encoder inference to Node.js/Express APIs, React UI, and analytics.",
  },

  "linkforte-loans": {
    subtitle: "Fintech Loan Origination, KYC Validation & Admin Underwriting Flow",
    nodes: [
      {
        id: "portal",
        col: 0,
        row: 0,
        title: "Borrower Loan Portal",
        lines: ["React + TypeScript UI", "Calculator & Document UI"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "console",
        col: 0,
        row: 1,
        title: "Admin Officer Console",
        lines: ["Approval & Risk Flags", "Disbursement Tracking"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "api",
        col: 1,
        row: 0,
        title: "Node.js / Express API",
        lines: ["Encrypted Payloads", "Bearer Auth & Routing"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "kyc",
        col: 1,
        row: 1,
        title: "KYC & Decision Engine",
        lines: ["Automated Validation", "Underwriting Rules"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "db",
        col: 2,
        row: 0,
        title: "Database Ledger",
        lines: ["Loan Lifecycle States", "Repayment Schedules"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "audit",
        col: 2,
        row: 1,
        title: "Compliance Records",
        lines: ["KYC Verification Tiers", "High-Freq Transactions"],
        owned: true,
        badge: "BUILT",
      },
    ],
    edges: [
      { from: "portal", to: "api", label: "Encrypted Loan Submit", owned: true },
      { from: "console", to: "api", label: "Officer Actions", owned: true },
      { from: "api", to: "kyc", label: "Auto-Validation", owned: true },
      { from: "api", to: "db", label: "State Transitions", owned: true },
      { from: "kyc", to: "audit", label: "Verified KYC Log", owned: true },
    ],
    footnote: "Full-stack ownership across customer loan origination UI, administrative review dashboard, REST APIs, and automated KYC validation.",
  },

  "wuzit-ai": {
    subtitle: "Public Web Funnel, Modal Motion & Amplitude Replay Telemetry",
    nodes: [
      {
        id: "web",
        col: 0,
        row: 0,
        title: "Wuzit Web Platform",
        lines: ["React 18 + Vite 5", "Waitlist Landing Flows"],
      },
      {
        id: "modal",
        col: 1,
        row: 0,
        title: "Modal Animation Layer",
        lines: ["Framer Motion Orchestr.", "Responsive Dialog UX"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "query",
        col: 1,
        row: 1,
        title: "Waitlist State Pipeline",
        lines: ["TanStack Query Flows", "Submission Feedback"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "amp",
        col: 2,
        row: 0,
        title: "Amplitude Analytics",
        lines: ["Session Replay Plugin", "Unique User Telemetry"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "private",
        col: 2,
        row: 1,
        title: "Internal Fraud Models",
        lines: ["Confidential Core IP", "Strictly Segregated"],
      },
    ],
    edges: [
      { from: "web", to: "modal", label: "Waitlist Triggers", owned: true },
      { from: "web", to: "query", label: "Form Mutations", owned: true },
      { from: "modal", to: "amp", label: "Interaction Events", owned: true },
      { from: "query", to: "amp", label: "Conversion Replay", owned: true },
      { from: "amp", to: "private", label: "Isolated Boundary", dashed: true },
    ],
    footnote: "12 verified authored commits scoped strictly to public waitlist UI, Framer Motion modal pipelines, and Amplitude session replay.",
  },

  "banicoop-mobile": {
    subtitle: "Cooperative Mobile Client & Encrypted Financial Ledger API",
    nodes: [
      {
        id: "app",
        col: 0,
        row: 0,
        title: "React Native Client",
        lines: ["Modular Financial UI", "Offline Error States"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "api",
        col: 1,
        row: 0,
        title: "Ledger REST API",
        lines: ["Node.js / Express", "JWT · RBAC · Encryption"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "pg",
        col: 2,
        row: 0,
        title: "PostgreSQL Ledger",
        lines: ["Member Savings & Loans", "Disbursement Tracking"],
        owned: true,
        badge: "BUILT",
      },
    ],
    edges: [
      { from: "app", to: "api", label: "Encrypted JSON + JWT", owned: true },
      { from: "api", to: "pg", label: "ACID Ledger Writes", owned: true },
    ],
    footnote: "Built both the React Native cooperative mobile screens and the Node.js/PostgreSQL ledger endpoints with JWT, RBAC, and payload encryption.",
  },

  happyfeet: {
    subtitle: "Astro 5 Islands Storefront & Low-JS Mobile Commerce Delivery",
    nodes: [
      {
        id: "astro",
        col: 0,
        row: 0,
        title: "Astro 5 SSR Shell",
        lines: ["Static Catalog Pages", "Automated SEO Meta"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "islands",
        col: 1,
        row: 0,
        title: "React 19 Islands",
        lines: ["Swiper Touch Gallery", "Filterable Product UI"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "cdn",
        col: 2,
        row: 0,
        title: "Edge Storefront",
        lines: ["happyfeetdesign.com", "Fast Cellular Loads"],
        owned: true,
        badge: "DEPLOYED",
      },
    ],
    edges: [
      { from: "astro", to: "islands", label: "Selective Hydration", owned: true },
      { from: "islands", to: "cdn", label: "Optimized Production", owned: true },
    ],
    footnote: "Architected and deployed from scratch at happyfeetdesign.com for fast mobile-first e-commerce ergonomics.",
  },

  "coocredit-web": {
    subtitle: "Next.js Corporate Platform, Compliance Pages & SMTP Routing",
    nodes: [
      {
        id: "next",
        col: 0,
        row: 0,
        title: "Next.js / React Site",
        lines: ["Corporate UI & Legal", "Privacy & Terms Pages"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "smtp",
        col: 1,
        row: 0,
        title: "SMTP Inquiry Router",
        lines: ["Server Validation", "Anti-Spam Contact Flow"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "stores",
        col: 2,
        row: 0,
        title: "App Store Funnels",
        lines: ["iOS & Android Links", "coo-credit.com Live"],
        owned: true,
        badge: "BUILT",
      },
    ],
    edges: [
      { from: "next", to: "smtp", label: "Validated Inquiries", owned: true },
      { from: "next", to: "stores", label: "Mobile Deep Links", owned: true },
    ],
    footnote: "Built the responsive Next.js marketing platform, compliance pages, SMTP contact routing, and app download funnels.",
  },

  lupar: {
    subtitle: "Client-Side Geospatial Buffering & Automated PDF Reporting",
    nodes: [
      {
        id: "mapbox",
        col: 0,
        row: 0,
        title: "Mapbox Vector Tiles",
        lines: ["Custom Road & Building", "GeoJSON Map Layers"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "turf",
        col: 1,
        row: 0,
        title: "Turf.js + Tilequery",
        lines: ["Click-to-Buffer Polygon", "Perimeter Density Count"],
        owned: true,
        badge: "BUILT",
      },
      {
        id: "pdf",
        col: 2,
        row: 0,
        title: "Canvas → PDF Export",
        lines: ["html2canvas Snapshot", "Automated jsPDF Report"],
        owned: true,
        badge: "BUILT",
      },
    ],
    edges: [
      { from: "mapbox", to: "turf", label: "Click Coordinates", owned: true },
      { from: "turf", to: "pdf", label: "Polygon + Counts", owned: true },
    ],
    footnote: "Implemented the full spatial query pipeline in-browser without requiring desktop GIS tooling.",
  },
};

export const ArchitectureDiagram: React.FC<{ projectId: string }> = ({ projectId }) => {
  const spec = BLUEPRINTS[projectId];
  if (!spec) return null;

  const nodeW = 216;
  const nodeH = 82;
  const colGap = 148;
  const rowGap = 44;
  const padX = 24;
  const padY = 24;

  const maxCol = Math.max(...spec.nodes.map((n) => n.col));
  const maxRow = Math.max(...spec.nodes.map((n) => n.row));

  const svgW = padX * 2 + (maxCol + 1) * nodeW + maxCol * colGap;
  const svgH = padY * 2 + (maxRow + 1) * nodeH + maxRow * rowGap;

  const posOf = (n: ArchNode) => ({
    x: padX + n.col * (nodeW + colGap),
    y: padY + n.row * (nodeH + rowGap),
  });

  const nodeMap = new Map(spec.nodes.map((n) => [n.id, n]));

  return (
    <div className="editorial-panel p-5 sm:p-7 rounded-2xl">
      {/* Header + Ownership Legend */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-borderSubtle">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold block">
            System Architecture &amp; Ownership Blueprint
          </span>
          <span className="text-xs font-mono text-inkMuted">{spec.subtitle}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
          <span className="inline-flex items-center gap-1.5 text-ink">
            <span className="w-2.5 h-2.5 rounded-sm border-2 border-accent bg-surface2" />
            <span>Personally Built / Owned</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-inkMuted">
            <span className="w-2.5 h-2.5 rounded-sm border border-borderStrong bg-surface2" />
            <span>Platform / External</span>
          </span>
        </div>
      </div>

      {/* Responsive SVG Canvas */}
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          role="img"
          aria-label={`System architecture blueprint: ${spec.subtitle}`}
          className="w-full min-w-[740px] h-auto block"
        >
          <defs>
            <marker
              id={`arrow-owned-${projectId}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-primary)" />
            </marker>
            <marker
              id={`arrow-ext-${projectId}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
            </marker>
          </defs>

          {/* Directed Labeled Edges */}
          {spec.edges.map((edge, idx) => {
            const fromNode = nodeMap.get(edge.from);
            const toNode = nodeMap.get(edge.to);
            if (!fromNode || !toNode) return null;

            const p1 = posOf(fromNode);
            const p2 = posOf(toNode);

            let pathD = "";
            let labelX = 0;
            let labelY = 0;

            if (fromNode.col === toNode.col) {
              // Vertical connection within same column
              const goingDown = toNode.row > fromNode.row;
              const x = p1.x + nodeW / 2;
              const y1 = goingDown ? p1.y + nodeH : p1.y;
              const y2 = goingDown ? p2.y - 4 : p2.y + nodeH + 4;
              pathD = `M ${x} ${y1} L ${x} ${y2}`;
              labelX = x + 6;
              labelY = (y1 + y2) / 2 + 4;
            } else {
              // Left-to-right smooth cubic bezier across columns
              const x1 = p1.x + nodeW;
              const y1 = p1.y + nodeH / 2;
              const x2 = p2.x - 4;
              const y2 = p2.y + nodeH / 2;
              const midX = (x1 + x2) / 2;
              pathD = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
              if (fromNode.row === toNode.row) {
                labelX = midX;
                labelY = y1 - 10;
              } else {
                // Separate downward vs upward diagonal labels so crossing edges never overlap
                const goingDown = toNode.row > fromNode.row;
                labelX = midX;
                labelY = goingDown ? y2 - 14 : y1 - 14;
              }
            }

            const strokeColor = edge.owned ? "var(--accent-primary)" : "var(--text-muted)";
            const markerId = edge.owned
              ? `url(#arrow-owned-${projectId})`
              : `url(#arrow-ext-${projectId})`;

            return (
              <g key={`edge-${idx}`}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={edge.owned ? "1.6" : "1.2"}
                  strokeDasharray={edge.dashed ? "4 4" : undefined}
                  markerEnd={markerId}
                />
                {/* Pill background for edge label readability */}
                <rect
                  x={labelX - (edge.label.length * 3.1 + 6)}
                  y={labelY - 10}
                  width={edge.label.length * 6.2 + 12}
                  height={16}
                  rx="4"
                  fill="var(--bg-surface)"
                />
                <text
                  x={labelX}
                  y={labelY + 1}
                  textAnchor="middle"
                  fill={edge.owned ? "var(--text-primary)" : "var(--text-muted)"}
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight={edge.owned ? "600" : "400"}
                >
                  {edge.label}
                </text>
              </g>
            );
          })}

          {/* Architecture Nodes */}
          {spec.nodes.map((node) => {
            const { x, y } = posOf(node);
            return (
              <g key={node.id}>
                <rect
                  x={x}
                  y={y}
                  width={nodeW}
                  height={nodeH}
                  rx="12"
                  fill="var(--bg-surface-2)"
                  stroke={node.owned ? "var(--accent-primary)" : "var(--border-strong)"}
                  strokeWidth={node.owned ? "1.75" : "1"}
                />

                {/* Ownership Badge (Top Right inside node) */}
                {node.badge && (
                  <g>
                    <rect
                      x={x + nodeW - (node.badge.length * 5.8 + 16)}
                      y={y + 8}
                      width={node.badge.length * 5.8 + 10}
                      height={16}
                      rx="4"
                      fill="var(--bg-surface)"
                      stroke="var(--accent-primary)"
                      strokeWidth="0.75"
                    />
                    <text
                      x={x + nodeW - (node.badge.length * 5.8 + 16) + (node.badge.length * 5.8 + 10) / 2}
                      y={y + 19}
                      textAnchor="middle"
                      fill="var(--accent-primary)"
                      fontSize="8.5"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                    >
                      {node.badge}
                    </text>
                  </g>
                )}

                <text
                  x={x + 14}
                  y={y + 34}
                  fill="var(--text-primary)"
                  fontSize="13"
                  fontFamily="Archivo, sans-serif"
                  fontWeight="700"
                >
                  {node.title}
                </text>
                <text
                  x={x + 14}
                  y={y + 53}
                  fill="var(--text-secondary)"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.lines[0]}
                </text>
                <text
                  x={x + 14}
                  y={y + 68}
                  fill="var(--text-muted)"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.lines[1]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Ownership Footnote */}
      {spec.footnote && (
        <p className="mt-4 pt-3 border-t border-borderSubtle text-xs font-mono text-inkSecondary leading-relaxed">
          <strong className="text-ink">Scope Note:</strong> {spec.footnote}
        </p>
      )}
    </div>
  );
};
