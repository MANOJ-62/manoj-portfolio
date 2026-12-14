import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/content/projects";
import { ArrowRight, ArrowUpRight } from "lucide-react";
export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <Link href={`/work/${project.slug}/`} className="project-card">
      {project.images?.[0] ? (
        <div className="project-art project-art-image">
          <Image
            src={project.images[0].src}
            alt=""
            width={600}
            height={350}
            loading="lazy"
          />
        </div>
      ) : (
        <div className="project-art" aria-hidden="true">
          <span>{project.technologies[0] || project.category}</span>
          <span>↗</span>
        </div>
      )}
      <div className="card-top">
        <span className="mono">
          {String(index + 1).padStart(2, "0")} / {project.category}
        </span>
        <ArrowUpRight size={19} />
      </div>
      <div>
        <p className="card-org">{project.organization || project.status}</p>
        <h2 className="card-title">{project.title}</h2>
        <p>{project.summary}</p>
      </div>
      <div className="tags">
        {project.technologies.slice(0, 3).map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </Link>
  );
}
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link className="text-link" href={href}>
      {children}
      <ArrowRight size={16} />
    </Link>
  );
}
export function Diagram({ steps, label }: { steps: string[]; label: string }) {
  return (
    <figure className="diagram">
      <figcaption>{label}</figcaption>
      <ol>
        {steps.map((step, i) => (
          <li key={step}>
            <span className="diagram-index">{i === 0 ? "INPUT" : "↓"}</span>
            <strong>{step}</strong>
          </li>
        ))}
      </ol>
    </figure>
  );
}
