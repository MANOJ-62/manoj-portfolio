import type { Project } from "@/content/projects";
const descriptions: Record<string, string> = {
  merchant:
    "Upstream events arrive on Kafka. An event processor validates and maps them, then invokes a service layer. The service calls a downstream API and publishes response events.",
  banking:
    "A REST API sends requests through Apache Camel to PostgreSQL data retrieval and JasperReports generation, producing financial documents.",
  unifiedops:
    "The React portal calls a Node.js API. Jenkins coordinates SSH-based workflows for applications and databases.",
  integrations:
    "Business applications exchange validated information with external services and generate reports through integration workflows.",
  devstart:
    "A React client calls the Express API. The backend retrieves read-only project information from GitHub, checks the environment and runs diagnostic rules. Results are stored in MongoDB. An optional Gemini explanation passes through validation before returning to the client.",
};
const visuals: Record<
  string,
  { label: string; x: number; y: number; kind?: string }[]
> = {
  merchant: [
    { label: "Upstream event", x: 15, y: 55 },
    { label: "Kafka", x: 175, y: 55, kind: "queue" },
    { label: "Processor", x: 335, y: 55 },
    { label: "Service", x: 495, y: 55 },
    { label: "Downstream API", x: 655, y: 55 },
    { label: "Response event", x: 495, y: 155, kind: "queue" },
  ],
  banking: [
    { label: "REST API", x: 15, y: 65 },
    { label: "Apache Camel", x: 175, y: 65 },
    { label: "PostgreSQL", x: 335, y: 65, kind: "db" },
    { label: "JasperReports", x: 495, y: 65 },
    { label: "PDF / XLS / CSV", x: 655, y: 65 },
  ],
  unifiedops: [
    { label: "React portal", x: 15, y: 65 },
    { label: "Node.js API", x: 175, y: 65 },
    { label: "Jenkins", x: 335, y: 65 },
    { label: "SSH workflows", x: 495, y: 65 },
    { label: "Apps / databases", x: 655, y: 65, kind: "db" },
  ],
  integrations: [
    { label: "Applications", x: 15, y: 65 },
    { label: "Validation", x: 175, y: 65 },
    { label: "Integration", x: 335, y: 65 },
    { label: "External systems", x: 495, y: 65 },
    { label: "Reporting", x: 655, y: 65 },
  ],
  devstart: [
    { label: "React client", x: 15, y: 100 },
    { label: "Express API", x: 175, y: 100 },
    { label: "Diagnostic rules", x: 335, y: 35 },
    { label: "MongoDB", x: 495, y: 35, kind: "db" },
    { label: "GitHub read-only", x: 335, y: 165 },
    { label: "Gemini (optional)", x: 495, y: 165 },
  ],
};
export function CaseDiagram({ project }: { project: Project }) {
  const nodes = visuals[project.id];
  if (!nodes) return null;
  const paths =
    project.id === "devstart"
      ? [
          "M145 125 H175",
          "M305 125 H320 V60 H335",
          "M465 60 H495",
          "M305 125 H320 V190 H335",
          "M400 85 V125 H560 V165",
        ]
      : project.id === "merchant"
        ? [
            "M145 80 H175",
            "M305 80 H335",
            "M465 80 H495",
            "M625 80 H655",
            "M720 105 V180 H625",
          ]
        : ["M145 90 H175", "M305 90 H335", "M465 90 H495", "M625 90 H655"];
  return (
    <figure
      className="diagram architecture"
      tabIndex={0}
      aria-label="Architecture diagram; scroll horizontally if needed"
    >
      <figcaption>{project.confidentiality}</figcaption>
      <svg
        viewBox="0 0 800 235"
        role="img"
        aria-labelledby={`diagram-${project.id}`}
      >
        <title id={`diagram-${project.id}`}>{descriptions[project.id]}</title>
        <defs>
          <marker
            id={`arrow-${project.id}`}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 Z" fill="currentColor" />
          </marker>
        </defs>
        {paths.map((d) => (
          <path
            key={d}
            d={d}
            className="diagram-line"
            markerEnd={`url(#arrow-${project.id})`}
          />
        ))}
        {nodes.map((n) => (
          <g key={n.label}>
            <rect
              x={n.x}
              y={n.y}
              width="130"
              height="50"
              rx="7"
              className="diagram-node"
            />
            <text
              x={n.x + 65}
              y={n.y + 30}
              textAnchor="middle"
              className="diagram-text"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      <p className="diagram-description">{descriptions[project.id]}</p>
    </figure>
  );
}
export function ProjectIllustration({ id }: { id: string }) {
  const labels: Record<string, string[]> = {
    merchant: ["EVENT", "KAFKA", "SERVICE"],
    banking: ["DATA", "REPORT", "PDF"],
    unifiedops: ["PORTAL", "JENKINS", "SYSTEMS"],
    integrations: ["APP", "API", "PARTNER"],
    expense: ["EXPENSE", "CATEGORY", "SUMMARY"],
    commerce: ["CATALOG", "APPLICATION", "ORDER"],
    devstart: ["INPUT", "DIAGNOSE", "GUIDE"],
  };
  const items = labels[id] || ["INPUT", "PROCESS", "OUTPUT"];
  return (
    <div
      className={`illustration illustration-${id}`}
      aria-label={`Illustrative ${items.join(" to ")} workflow`}
    >
      <span className="illustration-tag">
        ILLUSTRATIVE / {id.toUpperCase()}
      </span>
      <div className="illustration-flow">
        {items.map((item, i) => (
          <span key={item}>
            <b>{item}</b>
            {i < items.length - 1 && <i>→</i>}
          </span>
        ))}
      </div>
      <div className="illustration-grid" aria-hidden="true" />
    </div>
  );
}
