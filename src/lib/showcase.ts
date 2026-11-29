/** Editorial summaries derived from the project and career records in data.ts. */
export const projectStories = [
  {
    title: "GraphMind",
    kind: "graph" as const,
    label: "01 / AI & developer tools",
    headline: "Find the answer. Follow the code.",
    problem: "Understanding a codebase takes more than keyword search.",
    built: "A self-hosted GraphRAG workspace combining symbol graphs and hybrid retrieval.",
    outcome: "Answers grounded in file-and-line citations. Retrieval works without an API key.",
    proof: "4 retrieval signals. One grounded answer.",
  },
  {
    title: "Cross-Tool Sync",
    kind: "sync" as const,
    label: "02 / Distributed systems",
    headline: "Two tools. One reliable workflow.",
    problem: "Tasks drift when a local app and GitHub Issues change independently.",
    built:
      "Bidirectional sync with durable queues, webhook ingestion, and explicit conflict resolution.",
    outcome: "Changes can be recovered, inspected, and reconciled after an offline window.",
    proof: "Durable by design. Conflicts made visible.",
  },
  {
    title: "ShipStream TMS",
    kind: "transport" as const,
    label: "03 / Full stack applications",
    headline: "Complex operations. Clear decisions.",
    problem: "Shipment data is only useful when operators can act on it.",
    built: "A React operations console backed by a typed GraphQL API and role-based access.",
    outcome: "An explorable demo with 6,000 seeded shipments, timelines, and track-and-trace maps.",
    proof: "6,000 demo shipments · 46 US lanes",
  },
];

export const careerStories: Record<
  string,
  { summary: string; metrics: { value: string; label: string }[] }
> = {
  "Security Impossible": {
    summary: "Building CTF experiences and cybersecurity labs, frontend to backend.",
    metrics: [],
  },
  WisewayTec: {
    summary: "Moved slow work into queues. Built payments and real-time systems for production.",
    metrics: [
      { value: "97%", label: "lower request latency" },
      { value: "100+", label: "daily payments" },
      { value: "20K+", label: "monthly active users" },
    ],
  },
  "Wiselogics Digital Solutions": {
    summary: "Connected banking, CRM, and logistics interfaces to reliable backend services.",
    metrics: [
      { value: "20+ hrs", label: "manual work saved / week" },
      { value: "10K+", label: "monthly users served" },
    ],
  },
  "Livinart Technologies": {
    summary:
      "Built APIs, authentication, and real-time communication for ride-booking and loan platforms.",
    metrics: [],
  },
};

export const systemLayers = [
  {
    id: "frontend",
    label: "Frontend",
    symbol: "01",
    tools: "React · Next.js",
    title: "Make complexity usable.",
    description:
      "Interfaces that turn backend capabilities into clear workflows. Typed clients, responsive views, and live updates.",
    evidence: "See the ShipStream operations console",
    href: "#project-transport",
  },
  {
    id: "backend",
    label: "Backend",
    symbol: "02",
    tools: "Node.js · TypeScript · FastAPI",
    title: "Keep the request path lean.",
    description:
      "APIs coordinate the work. Redis and BullMQ move long-running jobs off the request path, with retries and reconciliation.",
    evidence: "97% latency reduction at WisewayTec",
    href: "#experience",
  },
  {
    id: "ai",
    label: "AI",
    symbol: "03",
    tools: "GraphRAG · OpenAI · Anthropic",
    title: "Ground the answer in evidence.",
    description:
      "Combine graph and vector retrieval, then connect answers to their sources. Keep deterministic logic in charge of business rules.",
    evidence: "Explore GraphMind’s retrieval architecture",
    href: "#project-graph",
  },
  {
    id: "data",
    label: "Databases",
    symbol: "04",
    tools: "PostgreSQL · Redis · Neo4j",
    title: "Choose storage for the problem.",
    description:
      "Relational data for application state, Redis for queues and caching, Neo4j and Qdrant for connected knowledge and retrieval.",
    evidence: "Explore the Cross-Tool Sync case study",
    href: "#project-sync",
  },
  {
    id: "infra",
    label: "Infrastructure",
    symbol: "05",
    tools: "AWS · Docker · GitHub Actions",
    title: "Shipping is the starting point.",
    description:
      "Repeatable deployments and production visibility, with Prometheus and Grafana to understand what happens after release.",
    evidence: "Read about my production work",
    href: "#experience",
  },
] as const;
