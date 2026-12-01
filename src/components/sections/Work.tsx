"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/work/ProjectCard";
import { ProjectDialog } from "@/components/work/ProjectDialog";
import { work, type Project } from "@/content/site";

export function Work() {
  const [selected, setSelected] = useState<Project | null>(null);
  if (work.projects.length === 0) return null;

  return (
    <section
      id="trabajos"
      aria-labelledby="work-title"
      className="editorial-wrap editorial-row work-section"
    >
      <Reveal>
        <Eyebrow>/ {work.eyebrow}</Eyebrow>
        <h2 id="work-title" className="editorial-title section-title">
          {work.title}
        </h2>
        <p className="editorial-description">{work.lead}</p>
      </Reveal>

      <ul className="project-grid">
        {work.projects.map((project, i) => (
          <li key={project.id}>
            <Reveal delay={i * 0.08} className="h-full">
              <ProjectCard project={project} onOpen={() => setSelected(project)} />
            </Reveal>
          </li>
        ))}
      </ul>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
