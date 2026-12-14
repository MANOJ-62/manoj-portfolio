import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/content/projects";
import { Diagram, ProjectCard } from "@/components/ui";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p
    ? {
        title: p.title,
        description: p.seoDescription,
        alternates: { canonical: `/work/${p.slug}/` },
        openGraph: {
          title: p.title,
          description: p.seoDescription,
          url: `/work/${p.slug}/`,
        },
      }
    : { title: "Not found" };
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const related = projects.filter((x) => p.related?.includes(x.id)).slice(0, 2);
  return (
    <article className="shell page case-study">
      <Link href="/work/" className="back-link">
        ← All work
      </Link>
      <p className="eyebrow">
        {p.category} / {p.organization || p.status}
      </p>
      <h1>
        {p.title}
        <span className="accent">.</span>
      </h1>
      <p className="page-intro">{p.summary}</p>
      <div className="case-meta">
        <div>
          <span>CONTEXT</span>
          <strong>{p.organization || p.category}</strong>
        </div>
        <div>
          <span>STATUS</span>
          <strong>{p.status}</strong>
        </div>
        <div>
          <span>TECHNOLOGIES</span>
          <strong>{p.technologies.join(" · ") || p.category}</strong>
        </div>
      </div>
      <div className="case-body">
        <div className="case-section">
          <span className="mono">01 / THE PROBLEM</span>
          <div>
            <h2>The challenge</h2>
            <p>{p.problem}</p>
          </div>
        </div>
        <div className="case-section">
          <span className="mono">02 / MY CONTRIBUTION</span>
          <div>
            <h2>What I worked on</h2>
            <p>{p.contribution}</p>
          </div>
        </div>
        {p.category !== "Client" && p.slug !== "expense-tracker" && (
          <Diagram steps={p.architecture} label={p.confidentiality} />
        )}
        <div className="case-section">
          <span className="mono">03 / THE APPROACH</span>
          <div>
            {p.implementation && (
              <>
                <h2>Implementation</h2>
                <p>{p.implementation}</p>
              </>
            )}
            {p.considerations && (
              <>
                <h3>Engineering considerations</h3>
                <p>{p.considerations}</p>
              </>
            )}
            <h3>Delivered capability</h3>
            <p>{p.outcome}</p>
          </div>
        </div>
      </div>
      {p.images && p.images.length > 0 && (
        <section className="gallery">
          <h2>Project preview</h2>
          {p.images.map((image) => (
            <a href={image.src} key={image.src}>
              <Image
                src={image.src}
                alt={image.alt}
                width={1200}
                height={700}
                loading="lazy"
              />
            </a>
          ))}
        </section>
      )}
      {p.links && Object.values(p.links).some(Boolean) && (
        <nav className="project-links" aria-label="Project links">
          {p.links.source && <a href={p.links.source}>Source code ↗</a>}
          {p.links.documentation && (
            <a href={p.links.documentation}>Documentation ↗</a>
          )}
          {p.links.demo && <a href={p.links.demo}>Live demo ↗</a>}
        </nav>
      )}
      {related.length > 0 && (
        <div className="related">
          <h2>Explore more work</h2>
          <div className="project-grid">
            {related.map((r, i) => (
              <ProjectCard key={r.id} project={r} index={i} />
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
