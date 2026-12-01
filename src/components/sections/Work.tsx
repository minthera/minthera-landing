"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/work/ProjectCard";
import { ProjectDialog } from "@/components/work/ProjectDialog";
import { work, type Project } from "@/content/site";

const initialSlides = "0,1,2";
// Con cuatro proyectos y tres visibles, el redondeo de anchos puede
// desactivar el loop de Embla. Una vuelta extra mantiene espacio para girar.
const projectSlides = [...work.projects, ...work.projects];

export function Work() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [viewport, carousel] = useEmblaCarousel({
    align: "start",
    loop: true,
    inViewThreshold: 0.6,
    watchFocus: false,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const subscribeToSlides = useCallback((notify: () => void) => {
    carousel?.on("slidesInView", notify).on("reInit", notify);
    return () => {
      carousel?.off("slidesInView", notify).off("reInit", notify);
    };
  }, [carousel]);
  const getVisibleSlides = useCallback(
    () => carousel?.slidesInView().join(",") || initialSlides,
    [carousel],
  );
  const visible = useSyncExternalStore(subscribeToSlides, getVisibleSlides, () => initialSlides)
    .split(",").map(Number);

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
        <div className="project-controls" role="group" aria-label="Navegación de proyectos">
          <button
            type="button"
            aria-label="Proyecto anterior"
            aria-controls="project-slides"
            onClick={() => carousel?.scrollPrev()}
          >
            <ChevronLeft size={21} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Proyecto siguiente"
            aria-controls="project-slides"
            onClick={() => carousel?.scrollNext()}
          >
            <ChevronRight size={21} aria-hidden="true" />
          </button>
        </div>
      </Reveal>

      <Reveal className="min-w-0" delay={0.08}>
        <div
          ref={viewport}
          className="project-carousel"
          role="group"
          aria-label="Carrusel de proyectos"
        >
          <ul id="project-slides" className="project-slides">
            {projectSlides.map((project, index) => (
              <li key={`${project.id}-${index}`} inert={!visible.includes(index)}>
                <ProjectCard project={project} onOpen={() => setSelected(project)} />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
