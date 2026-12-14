export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  focus: string;
  bullets: string[];
  logo?: string;
  logoDark?: string;
};
export const experience: Experience[] = [
  {
    company: "Cognizant",
    logo: "/logos/cognizant-light.png",
    logoDark: "/logos/cognizant-dark.png",
    role: "Senior Software Engineer",
    period: "February 2026 – Present",
    location: "Chennai, India",
    focus: "Enterprise payments · Merchant servicing · POS integrations",
    bullets: [
      "Implemented Kafka-driven merchant servicing enhancements for SoftPOS, contact information, payment types and terminal management.",
      "Built event processors, validation, schema mappings and downstream integrations with OpenFeign.",
      "Contributed to Spring Boot 4.x migration, dependency upgrades, security remediation and integration simulators.",
      "Enhanced testing, exception handling and token validation; troubleshot AWS and Kubernetes configuration.",
    ],
  },
  {
    company: "SRM Technologies",
    logo: "/logos/srm-light.png",
    logoDark: "/logos/srm-dark.png",
    role: "Java Developer",
    period: "March 2025 – February 2026",
    location: "Chennai, India",
    focus: "Enterprise applications · Integrations · Reporting",
    bullets: [
      "Developed Spring Boot APIs, Angular enhancements, CSV validation and JasperReports for a manufacturing application.",
      "Maintained Salesforce REST integrations and scheduled FTP and Samba synchronization for a media application.",
      "Supported legacy Java and Spring XML workflows and Ant-based builds for a legacy enterprise application.",
    ],
  },
  {
    company: "Infosys",
    logo: "/logos/infosys.svg",
    role: "Java Developer",
    period: "December 2021 – February 2025",
    location: "Chennai, India",
    focus: "Core banking · Financial reporting · Automation",
    bullets: [
      "Built Spring Boot APIs and Apache Camel routes for banking statements and transaction reporting.",
      "Developed JasperReports and PostgreSQL workflows for multiple report formats.",
      "Independently developed UnifiedOps, an automation portal supporting 20+ applications and databases.",
      "Worked on Jenkins, Docker, Vault, logging and Pentaho ETL workflows.",
    ],
  },
];
export const capabilities = [
  [
    "Backend engineering",
    "Java, Spring Boot, Spring MVC, Spring Data JPA, Hibernate, Spring Security",
  ],
  [
    "Distributed systems & integration",
    "Microservices, Apache Kafka, REST APIs, OpenFeign, Apache Camel, Redis, event-driven architecture",
  ],
  ["Data & persistence", "PostgreSQL, Oracle SQL, MySQL, SQL, JasperReports"],
  [
    "Cloud-native engineering",
    "AWS, Docker, Kubernetes, Jenkins, Git, Maven, Gradle",
  ],
  [
    "Quality & reliability",
    "JUnit, Mockito, WireMock, Datadog, OpenSearch, Micrometer, Prometheus, Log4j2",
  ],
  [
    "Additional experience",
    "React, Angular, Node.js, Salesforce REST APIs, shell scripting, Pentaho",
  ],
];
export const learning =
  "Spring AI, LLM integration, RAG, embeddings, vector databases, AI agents, MCP and advanced system design";
export const about = [
  "I'm Manoj R, a Senior Software Engineer specializing in Java backend development, enterprise integrations and microservices.",
  "My professional journey began at Infosys in December 2021, where I worked on core banking applications, financial reporting systems and engineering automation. At SRM Technologies, I expanded my experience across enterprise application development, global system integrations and independent software delivery.",
  "Currently, at Cognizant, I work on enterprise payment systems involving merchant servicing, event-driven workflows, application modernization and cloud-native environments.",
  "I'm particularly interested in the challenges that emerge when software systems grow beyond a single application: distributed communication, data consistency, fault tolerance, integration reliability and maintainability.",
  "My long-term goal is to become a software architect capable of designing reliable, scalable and intelligent systems that solve meaningful problems.",
  "Outside engineering, I enjoy motorcycle touring, photography, chess and exploring new places.",
];
export const education = [
  "Master of Computer Applications — SRM University Sikkim · Pursuing",
  "Bachelor’s degree in Computer Science — Muthayammal College of Arts and Science · 2018–2021",
];
export const certifications = [
  "Infosys Certified Java Programmer",
  "Infosys Certified Spring Microservices Developer",
  "Spring Boot — Infosys",
  "Codex Solutions Practitioner — OpenAI",
  "AI-Assisted Development with Claude Code — Cognizant",
];
export const awards = [
  "Sapphire — Cognizant · June 2026",
  "Going Extra Mile — Infosys · February 2023, July 2024 and August 2024",
];
