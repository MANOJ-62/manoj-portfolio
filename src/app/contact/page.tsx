import { Enquiry } from "@/components/enquiry";
import type { Metadata } from "next";
import { site } from "@/config/site";
import { ArrowUpRight } from "lucide-react";
export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Manoj R about engineering and career opportunities.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Contact | Manoj R",
    description:
      "Get in touch with Manoj R about engineering and career opportunities.",
    url: "/contact/",
  },
};
export default function Contact() {
  return (
    <div className="shell page contact-page">
      <p className="eyebrow">START A CONVERSATION / 04</p>
      <h1>
        Get in touch<span className="accent">.</span>
      </h1>
      <p className="page-intro">
        Have a question, a career opportunity or an interesting engineering
        problem to discuss? I’d be glad to hear from you.
      </p>
      <div className="contact-list">
        <a href={`mailto:${site.email}`}>
          <span>01 / EMAIL</span>
          <strong>{site.email}</strong>
          <ArrowUpRight />
        </a>
        <a href={site.linkedin}>
          <span>02 / LINKEDIN</span>
          <strong>Connect professionally</strong>
          <ArrowUpRight />
        </a>
        <a href={site.github}>
          <span>03 / GITHUB</span>
          <strong>Explore my GitHub</strong>
          <ArrowUpRight />
        </a>
      </div>
      {site.features.projectEnquiries && <Enquiry />}
    </div>
  );
}
