import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/site";

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <button type="button" onClick={onOpen} aria-haspopup="dialog" className="project-card">
      <div className="project-art" style={{ backgroundColor: project.accent }}>
        <div className="project-screen">
          <div aria-hidden="true" className="project-browser">
            <span />
            <span>{project.domain}</span>
          </div>
          <div className="project-image">
            <Image
              src={project.cover}
              alt=""
              fill
              sizes="(min-width: 1360px) 200px, (min-width: 1180px) 16vw, (min-width: 900px) 32vw, (min-width: 461px) 43vw, 84vw"
            />
          </div>
        </div>
      </div>
      <div className="project-copy">
        <p className="project-category">{project.category}</p>
        <div className="project-name">
          <h3>{project.name}</h3>
          <ArrowUpRight size={20} aria-hidden="true" />
        </div>
        <p className="project-summary">{project.summary}</p>
      </div>
    </button>
  );
}
