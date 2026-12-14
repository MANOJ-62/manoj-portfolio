import { z } from "zod";
const schema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  problems: z.array(z.string()).min(1),
  deliverables: z.array(z.string()).min(1),
  technologies: z.array(z.string()),
  related: z.array(z.string()),
  visible: z.boolean().default(true),
});
const content = [
  {
    slug: "backend-api-development",
    title: "Backend API development",
    summary:
      "Design and build maintainable services for business applications.",
    problems: ["Disconnected data and fragile service interfaces"],
    deliverables: [
      "API design and implementation",
      "Validation and automated tests",
    ],
    technologies: ["Java", "Spring Boot", "REST"],
    related: ["merchant", "banking"],
  },
  {
    slug: "full-stack-applications",
    title: "Full-stack applications",
    summary: "Develop focused applications around business workflows.",
    problems: ["Manual processes and fragmented tools"],
    deliverables: ["Application interface", "Backend workflows"],
    technologies: ["React", "Java", "Node.js"],
    related: ["unifiedops"],
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce development",
    summary: "Develop tailored commerce applications.",
    problems: ["Business needs that do not fit existing workflows"],
    deliverables: ["Custom application development"],
    technologies: ["Java", "React"],
    related: ["commerce"],
  },
  {
    slug: "enterprise-integrations",
    title: "Enterprise integrations",
    summary:
      "Connect services and business systems with dependable interfaces.",
    problems: ["Systems that cannot exchange information reliably"],
    deliverables: ["Integration design", "Data validation"],
    technologies: ["REST", "Kafka", "Apache Camel"],
    related: ["integrations", "merchant"],
  },
  {
    slug: "application-modernization",
    title: "Application modernization",
    summary: "Improve maintainability of existing applications incrementally.",
    problems: ["Aging dependencies and difficult changes"],
    deliverables: ["Compatibility assessment", "Targeted upgrades"],
    technologies: ["Java", "Spring Boot"],
    related: ["integrations"],
  },
  {
    slug: "engineering-automation",
    title: "Engineering and deployment automation",
    summary: "Reduce repetitive application operations.",
    problems: ["Manual maintenance and release workflows"],
    deliverables: ["Workflow automation", "Operational documentation"],
    technologies: ["Jenkins", "Shell", "Node.js"],
    related: ["unifiedops"],
  },
];
export const services = z
  .array(schema)
  .parse(content)
  .filter((service) => service.visible);
