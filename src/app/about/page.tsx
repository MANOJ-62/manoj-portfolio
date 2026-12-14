import Image from "next/image";
import type { Metadata } from "next";
import { about, education, learning } from "@/content/profile";
import { credentials, recognition } from "@/content/credentials";
import { site } from "@/config/site";
export const metadata: Metadata = {
  title: "About",
  description: "Background, education and professional interests of Manoj R.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About | Manoj R",
    description: "Background and engineering interests of Manoj R.",
    url: "/about/",
  },
};
export default function About() {
  return (
    <div className="shell page">
      <p className="eyebrow">THE PERSON BEHIND THE CODE / 03</p>
      <h1>
        About me<span className="accent">.</span>
      </h1>
      <div className="about-layout">
        <div className="about-prose">
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <aside className="about-aside">
          <Image
            className="about-photo"
            src={site.portrait}
            width="450"
            height="450"
            alt="Portrait of Manoj R"
          />
          <p className="mono">CURRENTLY LEARNING</p>
          <p>{learning}</p>
        </aside>
      </div>
      <div className="about-details">
        <section>
          <h2>Education</h2>
          <ul>
            {education.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Certifications</h2>
          <ul>
            {credentials.map((c) => (
              <li key={c.title}>
                <strong>{c.title}</strong>
                <br />
                {c.issuer} · {c.date}
                {"image" in c && c.image && (
                  <>
                    {" "}
                    ·{" "}
                    <a className="text-link" href={c.image}>
                      View credential ↗
                    </a>
                  </>
                )}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Awards</h2>
          <ul>
            {recognition.map((a) => (
              <li key={a.title}>
                <strong>{a.title}</strong>
                <br />
                {a.issuer} · {a.date}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
