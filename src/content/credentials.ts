export interface Credential {
  title: string;
  issuer: string;
  date: string;
  image?: string;
  verificationUrl?: string;
}
export const credentials: Credential[] = [
  {
    title: "Infosys Certified Java Programmer",
    issuer: "Infosys",
    date: "November 2024",
    image: "/cerificates/Infosys_Certified_Java_Programmer.png",
  },
  {
    title: "Infosys Certified Spring Microservices Developer",
    issuer: "Infosys",
    date: "November 2024",
    image: "/cerificates/Infosys_Certified_Spring_Microservices_Developer.png",
  },
  {
    title: "Spring Boot",
    issuer: "Infosys",
    date: "October 2024",
    image: "/cerificates/SpringBoot.png",
  },
  {
    title: "Codex Solutions Practitioner",
    issuer: "OpenAI",
    date: "July 2026",
  },
  {
    title: "AI-Assisted Development with Claude Code",
    issuer: "Cognizant",
    date: "September 2026",
  },
];
export const recognition: Credential[] = [
  { title: "Sapphire", issuer: "Cognizant", date: "June 2026" },
  {
    title: "Going Extra Mile",
    issuer: "Infosys",
    date: "February 2023, July 2024 and August 2024",
  },
];
