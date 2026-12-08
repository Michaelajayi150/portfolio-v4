import React from "react";

interface NodeSpec {
  title: string;
  subtitle: string;
  accent?: boolean;
}

interface DiagramSpec {
  label: string;
  columns: {
    heading: string;
    nodes: NodeSpec[];
  }[];
}

const DIAGRAMS: Record<string, DiagramSpec> = {
  jollofspace: {
    label: "Turborepo Multi-Vendor Platform Topology",
    columns: [
      {
        heading: "CLIENT APPS",
        nodes: [
          { title: "Expo 54 Mobile", subtitle: "React Native · Stripe SDK", accent: true },
          { title: "Web & Vendor Apps", subtitle: "Customer + Merchant UI" },
          { title: "Admin Console", subtitle: "Ops & Payout Control" },
        ],
      },
      {
        heading: "CORE BACKEND",
        nodes: [
          { title: "NestJS 10 API", subtitle: "Auth · Orders · Webhooks", accent: true },
          { title: "Socket.io Gateway", subtitle: "Live Order & Rider Events" },
        ],
      },
      {
        heading: "DATA & INTEGRATIONS",
        nodes: [
          { title: "MongoDB", subtitle: "Multi-Tenant Store Ledger" },
          { title: "Stripe Connect", subtitle: "Split Vendor Settlements", accent: true },
          { title: "Uber Direct API", subtitle: "Real-Time Courier Dispatch" },
        ],
      },
    ],
  },
  trace: {
    label: "Client-Edge Forensic Reconciliation Pipeline",
    columns: [
      {
        heading: "VOICE & INPUT",
        nodes: [
          { title: "Web Speech API", subtitle: "Zero-Cloud Capture", accent: true },
          { title: "Phonetic Normalizer", subtitle: "Nigerian Currency Parser" },
        ],
      },
      {
        heading: "GRAPH ENGINE",
        nodes: [
          { title: "DAG Reconciler", subtitle: "Deterministic Sub-ms Match", accent: true },
          { title: "Anomaly Detector", subtitle: "Unmatched Flow Flags" },
        ],
      },
      {
        heading: "AUDIT OUTPUT",
        nodes: [
          { title: "Interactive Graph", subtitle: "Traceable Node Inspection" },
          { title: "Verification Trail", subtitle: "Deterministic Audit Log", accent: true },
        ],
      },
    ],
  },
  "3dhabits": {
    label: "Mobile Telemetry, PostgreSQL Migration & Worker Queue",
    columns: [
      {
        heading: "MOBILE CLIENT",
        nodes: [
          { title: "Expo 54 / RN 0.81", subtitle: "Cross-Platform App", accent: true },
          { title: "Native Bridges", subtitle: "ScreenTime · HealthKit" },
          { title: "Firebase FCM", subtitle: "Scheduled Push Reminders" },
        ],
      },
      {
        heading: "API & WORKERS",
        nodes: [
          { title: "Hono (Node 22)", subtitle: "Low-Latency REST API", accent: true },
          { title: "Redis + BullMQ", subtitle: "Decoupled Async Jobs" },
        ],
      },
      {
        heading: "DATA LAYER",
        nodes: [
          { title: "PostgreSQL", subtitle: "Normalized Drizzle Schema", accent: true },
          { title: "Firestore Migration", subtitle: "NoSQL → Relational ETL" },
        ],
      },
    ],
  },
  mamaguide: {
    label: "Full-Stack Deep Learning Intent Classification Flow",
    columns: [
      {
        heading: "WEB INTERFACES",
        nodes: [
          { title: "React.js Chat UI", subtitle: "Live Maternal Guidance", accent: true },
          { title: "Admin Analytics", subtitle: "Usage Metrics & Logs" },
        ],
      },
      {
        heading: "API ORCHESTRATION",
        nodes: [
          { title: "Node.js / Express", subtitle: "REST API & Validation", accent: true },
          { title: "Telemetry Logger", subtitle: "Structured Query Audit" },
        ],
      },
      {
        heading: "AI INFERENCE",
        nodes: [
          { title: "Universal Sentence", subtitle: "Encoder (Deep Learning)", accent: true },
          { title: "Intent Classifier", subtitle: "Trimester & Triage Mapping" },
        ],
      },
    ],
  },
  "linkforte-loans": {
    label: "Fintech Loan Origination & KYC Processing Flow",
    columns: [
      {
        heading: "WEB PORTALS",
        nodes: [
          { title: "Loan Portal", subtitle: "React + TypeScript", accent: true },
          { title: "Admin Dashboard", subtitle: "Review & Approvals" },
        ],
      },
      {
        heading: "BACKEND SERVICES",
        nodes: [
          { title: "Node.js / Express", subtitle: "REST APIs & Auth", accent: true },
          { title: "Decision Engine", subtitle: "Validation & KYC Pipelines" },
        ],
      },
      {
        heading: "PERSISTENCE",
        nodes: [
          { title: "PostgreSQL", subtitle: "High-Frequency Transactions", accent: true },
          { title: "Audit Records", subtitle: "KYC & Workflow State" },
        ],
      },
    ],
  },
  "wuzit-ai": {
    label: "Public Web Funnel & Session Telemetry Boundary",
    columns: [
      {
        heading: "FRONTEND APP",
        nodes: [
          { title: "React 18 + Vite 5", subtitle: "Strict TypeScript UI", accent: true },
          { title: "Framer Motion", subtitle: "Modal Animation Pipeline" },
        ],
      },
      {
        heading: "STATE & TELEMETRY",
        nodes: [
          { title: "TanStack Query", subtitle: "Async Waitlist State" },
          { title: "Amplitude Replay", subtitle: "Conversion Instrumentation", accent: true },
        ],
      },
      {
        heading: "BOUNDARY",
        nodes: [
          { title: "Public Onboarding", subtitle: "Waitlist & Lead Capture" },
          { title: "Internal Models", subtitle: "Strictly Segregated (Private)" },
        ],
      },
    ],
  },
};

export const ArchitectureDiagram: React.FC<{ projectId: string }> = ({ projectId }) => {
  const spec = DIAGRAMS[projectId];
  if (!spec) return null;

  const colCount = spec.columns.length;
  const colW = 240;
  const colGap = 70;
  const padX = 28;
  const padY = 48;
  const nodeH = 66;
  const nodeGap = 18;
  const maxNodes = Math.max(...spec.columns.map((c) => c.nodes.length));

  const svgW = padX * 2 + colCount * colW + (colCount - 1) * colGap;
  const svgH = padY + maxNodes * nodeH + (maxNodes - 1) * nodeGap + 30;

  return (
    <div className="editorial-panel p-5 sm:p-7 rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-borderSubtle">
        <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold">
          System Topology // SVG Blueprint
        </span>
        <span className="text-xs font-mono text-inkMuted">{spec.label}</span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          role="img"
          aria-label={`Architecture diagram: ${spec.label}`}
          className="w-full min-w-[640px] h-auto block"
        >
          <defs>
            <marker
              id={`arrow-${projectId}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-primary)" />
            </marker>
          </defs>

          {/* Connecting horizontal arrows between columns */}
          {spec.columns.slice(0, -1).map((col, cIdx) => {
            const nextCol = spec.columns[cIdx + 1];
            const x1 = padX + cIdx * (colW + colGap) + colW;
            const x2 = padX + (cIdx + 1) * (colW + colGap) - 4;
            const yMid =
              padY + ((Math.min(col.nodes.length, nextCol.nodes.length) * (nodeH + nodeGap) - nodeGap) / 2);

            return (
              <g key={`conn-${cIdx}`}>
                <line
                  x1={x1}
                  y1={yMid}
                  x2={x2}
                  y2={yMid}
                  stroke="var(--accent-primary)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  markerEnd={`url(#arrow-${projectId})`}
                />
              </g>
            );
          })}

          {/* Columns & Nodes */}
          {spec.columns.map((col, cIdx) => {
            const x = padX + cIdx * (colW + colGap);
            return (
              <g key={col.heading}>
                <text
                  x={x + 4}
                  y={26}
                  fill="var(--text-muted)"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                  letterSpacing="0.08em"
                >
                  {col.heading}
                </text>

                {col.nodes.map((node, nIdx) => {
                  const y = padY + nIdx * (nodeH + nodeGap);
                  return (
                    <g key={node.title}>
                      <rect
                        x={x}
                        y={y}
                        width={colW}
                        height={nodeH}
                        rx="12"
                        fill="var(--bg-surface-2)"
                        stroke={node.accent ? "var(--accent-primary)" : "var(--border-strong)"}
                        strokeWidth={node.accent ? "1.5" : "1"}
                      />
                      <text
                        x={x + 16}
                        y={y + 27}
                        fill="var(--text-primary)"
                        fontSize="13.5"
                        fontFamily="Archivo, sans-serif"
                        fontWeight="700"
                      >
                        {node.title}
                      </text>
                      <text
                        x={x + 16}
                        y={y + 47}
                        fill="var(--text-secondary)"
                        fontSize="11.5"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {node.subtitle}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
