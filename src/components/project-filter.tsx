"use client";
import { useState } from "react";
import { ProjectCard } from "./ui";
import type { Project } from "@/content/projects";
export function ProjectFilter({
  projects,
  enabled,
}: {
  projects: Project[];
  enabled: boolean;
}) {
  const [filter, setFilter] = useState("All");
  const categories = [
    "All",
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);
  return (
    <>
      {enabled && (
        <div className="filters" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              className={filter === c ? "active" : ""}
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="project-grid">
        {visible.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </>
  );
}
