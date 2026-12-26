export const site = {
  name: "Manoj R",
  url: "https://mrmanoj.in",
  email: "manoraj1107@gmail.com",
  title: "Senior Software Engineer",
  identity: "Senior Java Backend Engineer",
  description:
    "Senior Software Engineer specializing in Java, Spring Boot, microservices, Kafka, distributed systems and enterprise payment applications.",
  github: "https://github.com/MANOJ-62",
  linkedin: "https://www.linkedin.com/in/mrmanoj/",
  resume: "/Manoj_R_Java_Backend_Resume.pdf" as string | null,
  resumeDrive:
    "https://drive.google.com/file/d/1OIefDwNuYwQ_9bhwrF0wZNj0DHWb6sQO/view?usp=drive_link",
  portrait: "/profile-optimized.webp",
  features: {
    resume: true,
    services: process.env.NEXT_PUBLIC_PORTFOLIO_TEST_FEATURES === "true",
    projectEnquiries:
      process.env.NEXT_PUBLIC_PORTFOLIO_TEST_FEATURES === "true",
    articles: process.env.NEXT_PUBLIC_PORTFOLIO_TEST_FEATURES === "true",
    projectFilters: true,
  },
  homeSections: [
    "journey",
    "work",
    "capabilities",
    "entrepreneurship",
    "projects",
    "learning",
    "contact",
  ] as const,
};
export const navigation = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work/" },
  { label: "Experience", href: "/experience/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];
