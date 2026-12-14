import type { Metadata } from "next";
import { CompanyLogo } from "@/components/company-logo";
const { experience } = localContent.getProfile();
import Link from "next/link";
import { localContent } from "@/lib/content/provider";
export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience in backend engineering, banking and payments.",
  alternates: { canonical: "/experience/" },
  openGraph: {
    title: "Experience | Manoj R",
    description:
      "Professional experience in backend engineering, banking and payments.",
    url: "/experience/",
  },
};
export default function Experience() {
  return (
    <div className="shell page">
      <p className="eyebrow">CAREER / 02</p>
      <h1>
        Experience<span className="accent">.</span>
      </h1>
      <p className="page-intro">
        Building software professionally since 2021, with a focus on backend
        systems, integrations and dependable delivery.
      </p>
      <div className="experience-list">
        {experience.map((e, i) => (
          <section className="experience-entry" key={e.company}>
            <div>
              <span className="mono">
                0{i + 1} / {e.period}
              </span>
              <h2>{e.company}</h2>
              <p>{e.location}</p>
              {e.logo && <CompanyLogo src={e.logo} darkSrc={e.logoDark} />}
            </div>
            <div>
              <h3>{e.role}</h3>
              <p className="accent">{e.focus}</p>
              <ul>
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="experience-related">
                {localContent
                  .getProjects()
                  .filter((p) => p.organization === e.company)
                  .map((p) => (
                    <Link key={p.id} href={`/work/${p.slug}/`}>
                      {p.title} ↗
                    </Link>
                  ))}
              </div>
              <div className="tags experience-tech">
                {[
                  ...new Set(
                    localContent
                      .getProjects()
                      .filter((p) => p.organization === e.company)
                      .flatMap((p) => p.technologies),
                  ),
                ].map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
