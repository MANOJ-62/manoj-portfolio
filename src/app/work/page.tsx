import type { Metadata } from "next";
import { localContent } from "@/lib/content/provider";
const projects = localContent.getProjects();
import { site } from "@/config/site";
import { ProjectFilter } from "@/components/project-filter";
export const metadata: Metadata = {
  title: "Work",
  description: "Engineering case studies and projects by Manoj R.",
  alternates: { canonical: "/work/" },
  openGraph: {
    title: "Work | Manoj R",
    description: "Engineering case studies and projects by Manoj R.",
    url: "/work/",
  },
};
export default function Work() {
  return (
    <div className="shell page">
      <p className="eyebrow">SELECTED ENGINEERING / 01</p>
      <h1>
        Work &amp; projects<span className="accent">.</span>
      </h1>
      <p className="page-intro">
        A closer look at the systems, integrations and ideas I’ve worked on
        across enterprise engineering and independent projects.
      </p>
      <ProjectFilter
        projects={projects}
        enabled={site.features.projectFilters}
      />
    </div>
  );
}
