import { z } from "zod";
const projectSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  category: z.enum([
    "Professional",
    "Client",
    "Personal",
    "Academic",
    "Open source",
  ]),
  status: z.enum([
    "Completed",
    "In development",
    "Launch pending",
    "Maintained",
    "Archived",
  ]),
  organization: z.string().optional(),
  technologies: z.array(z.string()),
  featured: z.boolean(),
  published: z.boolean(),
  order: z.number(),
  confidentiality: z.string(),
  problem: z.string(),
  contribution: z.string(),
  implementation: z.string(),
  considerations: z.string(),
  outcome: z.string(),
  architecture: z.array(z.string()).min(2),
  seoDescription: z.string(),
  links: z
    .object({
      source: z.string().url().optional(),
      demo: z.string().url().optional(),
      demoLabel: z.string().min(1).optional(),
      documentation: z.string().url().optional(),
    })
    .optional(),
  images: z
    .array(
      z.object({
        src: z.string().startsWith("/"),
        alt: z.string().min(1),
        caption: z.string().optional(),
      }),
    )
    .optional(),
  related: z.array(z.string()).optional(),
});
export type Project = z.infer<typeof projectSchema>;
const raw: Project[] = [
  {
    id: "merchant",
    slug: "event-driven-merchant-servicing",
    title: "Event-driven merchant servicing",
    summary:
      "Asynchronous workflows for merchant updates and downstream service communication.",
    category: "Professional",
    status: "Maintained",
    organization: "Cognizant",
    technologies: ["Java", "Spring Boot", "Kafka", "OpenFeign", "REST APIs"],
    featured: true,
    published: true,
    order: 1,
    confidentiality:
      "Illustrative architecture — generalized for public presentation.",
    problem:
      "Merchant servicing updates need reliable asynchronous processing and communication with downstream services.",
    contribution:
      "Developed event processors, schema mappings, validation, business logic, OpenFeign integrations, response events and automated tests.",
    implementation:
      "Kafka events are processed and validated before service logic coordinates downstream API calls and publishes response events.",
    considerations:
      "Validation, error handling and integration testing help make asynchronous workflows easier to operate and maintain.",
    outcome:
      "Delivered capabilities supporting merchant lifecycle updates and downstream communication.",
    architecture: [
      "Upstream events",
      "Kafka",
      "Event processor",
      "Service layer",
      "Downstream API",
      "Response events",
    ],
    seoDescription:
      "Event-driven merchant servicing with Java, Spring Boot and Kafka.",
    related: ["banking", "integrations"],
  },
  {
    id: "banking",
    slug: "core-banking-reporting",
    title: "Core banking financial reporting",
    summary:
      "Financial statements and transaction reporting across multiple formats.",
    category: "Professional",
    status: "Completed",
    organization: "Infosys",
    technologies: [
      "Java",
      "Spring Boot",
      "Apache Camel",
      "JasperReports",
      "PostgreSQL",
    ],
    featured: true,
    published: true,
    order: 2,
    confidentiality:
      "Illustrative architecture — generalized for public presentation.",
    problem:
      "Financial statement and transaction information needed to be available in multiple reporting formats.",
    contribution:
      "Built REST APIs, Camel routes, report templates and PostgreSQL data retrieval.",
    implementation:
      "Integration routes coordinate data retrieval and report generation for PDF, XLS, CSV, TXT and QBO output.",
    considerations:
      "Consistent data retrieval and format-specific output are essential to maintainable financial reporting.",
    outcome:
      "Delivered multi-format statement and transaction reporting capabilities.",
    architecture: [
      "REST API",
      "Camel integration",
      "Data retrieval",
      "Report generation",
      "PDF / XLS / CSV / TXT / QBO",
    ],
    seoDescription:
      "Core banking reporting with Apache Camel, JasperReports and PostgreSQL.",
    related: ["merchant", "unifiedops"],
  },
  {
    id: "unifiedops",
    slug: "unifiedops-automation",
    title: "UnifiedOps automation platform",
    summary:
      "A centralized portal for repeatable application and database operations.",
    category: "Professional",
    status: "Completed",
    organization: "Infosys",
    technologies: ["React", "Node.js", "Jenkins", "SSH"],
    featured: true,
    published: true,
    order: 3,
    confidentiality:
      "Illustrative architecture — generalized for public presentation.",
    problem:
      "Maintenance, patching and restart operations were repeated across multiple environments.",
    contribution:
      "Independently developed a centralized React and Node.js portal integrating Jenkins and SSH workflows.",
    implementation:
      "The portal coordinates automation through Jenkins and remote operational workflows.",
    considerations:
      "Operational access and clear workflow boundaries are important for repeatable maintenance.",
    outcome: "Supported workflows across 20+ applications and databases.",
    architecture: [
      "React portal",
      "Node.js API",
      "Jenkins",
      "Remote workflows",
    ],
    seoDescription:
      "UnifiedOps: centralized engineering operations automation.",
    related: ["banking", "integrations"],
  },
  {
    id: "integrations",
    slug: "enterprise-integrations",
    title: "Enterprise application integrations",
    summary:
      "Application development, data validation and integration across enterprise systems.",
    category: "Professional",
    status: "Completed",
    organization: "SRM Technologies",
    technologies: [
      "Java",
      "Spring Boot",
      "Salesforce",
      "JasperReports",
      "Angular",
    ],
    featured: false,
    published: true,
    order: 4,
    confidentiality:
      "Illustrative architecture — generalized for public presentation.",
    problem:
      "Enterprise applications required dependable data exchange, reporting and maintenance across different technologies.",
    contribution:
      "Worked on manufacturing data validation and reporting, Salesforce and scheduled synchronization, and legacy application workflows.",
    implementation:
      "Built and maintained APIs, CSV import workflows, reports and integration processes across the applications.",
    considerations:
      "Validation and compatibility matter when connecting modern services with scheduled and legacy systems.",
    outcome:
      "Delivered and supported application features, integrations and reports.",
    architecture: [
      "Business applications",
      "Validation and integration",
      "External systems",
      "Reporting",
    ],
    seoDescription:
      "Enterprise application development and system integrations.",
    related: ["merchant", "unifiedops"],
  },
  {
    id: "devstart",
    slug: "devstart",
    title: "DevStart",
    summary:
      "An AI-assisted first-run project setup diagnosis and recovery assistant.",
    category: "Academic",
    status: "In development",
    technologies: ["React", "Vite", "Node.js", "Express", "MongoDB"],
    featured: false,
    published: true,
    order: 5,
    confidentiality: "Conceptual architecture for a project under development.",
    problem:
      "Students encounter dependency, runtime and configuration issues when setting up unfamiliar projects.",
    contribution:
      "Developing a local academic application that combines project profiles, setup checklists and evidence-based diagnosis.",
    implementation:
      "The supplied project README describes a React and Vite client, Express API, MongoDB and Mongoose, a rule engine, read-only public GitHub configuration import, and optional Gemini explanations. It does not execute suggested commands.",
    considerations:
      "The documented pipeline includes secret redaction, environment checks, evidence verification, unsafe command filtering and fallback when AI is unavailable. Independent evaluation and additional security verification remain planned.",
    outcome:
      "The project runs locally and remains in development. The README reports initial tests and fixture evaluation; these results were not independently reproduced for this portfolio.",
    architecture: [
      "React client",
      "Express REST API",
      "Diagnostic rule engine",
      "MongoDB",
    ],
    seoDescription:
      "DevStart, an academic project for first-run setup diagnosis.",
    images: [
      {
        src: "/devStart/homepage.png",
        alt: "DevStart application homepage showing its first-run setup assistant",
      },
      ...(process.env.NEXT_PUBLIC_PORTFOLIO_TEST_FIXTURES === "true"
        ? [
            {
              src: "/favicon.svg",
              alt: "Local gallery test fixture",
              caption: "Local test fixture",
            },
          ]
        : []),
    ],
    links: {},
    related: ["banking", "unifiedops"],
  },
  {
    id: "commerce",
    slug: "custom-ecommerce-platform",
    title: "Custom e-commerce platform",
    summary:
      "A custom application developed independently for a client; launch is pending.",
    category: "Client",
    status: "Launch pending",
    technologies: [],
    featured: false,
    published: true,
    order: 6,
    confidentiality:
      "Client project; development preview shared with owner approval.",
    problem: "A client needed a custom e-commerce application.",
    contribution: "Developed the application independently.",
    implementation: "",
    considerations: "",
    outcome: "Developed; client launch pending.",
    architecture: ["Client requirements", "Custom application"],
    seoDescription:
      "A custom client e-commerce application, with launch pending.",
    related: ["devstart", "expense"],
    links: {
      demo: "https://ecom-demo-fe.vercel.app/",
      demoLabel: "View development preview",
    },
    images: [
      {
        src: "/projects/ecommerce/development-preview.png",
        alt: "Development preview of the Divaksha e-commerce storefront",
        caption: "E-commerce storefront — development preview",
      },
    ],
  },
  {
    id: "expense",
    slug: "expense-tracker",
    title: "Expense Tracker",
    summary:
      "A personal expense management and tracking mini project developed during MCA studies.",
    category: "Academic",
    status: "Completed",
    technologies: [],
    featured: false,
    published: true,
    order: 7,
    confidentiality: "Implementation details are awaiting verification.",
    problem: "A personal project exploring expense management and tracking.",
    contribution: "Developed as an MCA mini project.",
    implementation: "",
    considerations: "",
    outcome: "Completed academic mini project.",
    architecture: ["User", "Expense tracking application"],
    seoDescription: "Expense Tracker, an MCA academic mini project.",
    related: ["devstart", "commerce"],
    links: {},
    images: [],
  },
];
export function validateProjects(input: unknown): Project[] {
  const items = z.array(projectSchema).parse(input);
  for (const field of ["id", "slug"] as const)
    if (new Set(items.map((p) => p[field])).size !== items.length)
      throw new Error(`Duplicate project ${field}`);
  const ids = new Set(items.map((p) => p.id));
  for (const p of items)
    for (const id of p.related ?? [])
      if (!ids.has(id) || id === p.id)
        throw new Error(`Invalid related project ${id}`);
  return items.sort((a, b) => a.order - b.order);
}
export const projects = validateProjects(raw).filter((p) => p.published);
export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
