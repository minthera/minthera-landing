import { ArrowUpRight, Code2, Layers3, Rocket, Search } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  { icon: Search, title: "Descubrimiento", detail: "Definimos objetivos y estructura.", href: "#a-medida" },
  { icon: Layers3, title: "Diseño", detail: "Le damos forma a la experiencia.", href: "#diseno" },
  { icon: Code2, title: "Desarrollo", detail: "Construimos y conectamos tu web.", href: "#responsive" },
  { icon: Rocket, title: "Lanzamiento", detail: "Publicamos y te acompañamos.", href: "#lanzamiento" },
];

export function Process() {
  return (
    <section id="proceso" className="editorial-wrap editorial-row process-heading" aria-labelledby="process-title">
      <Reveal>
        <Eyebrow>/ Nuestro proceso</Eyebrow>
        <h2 id="process-title" className="editorial-title section-title process-title">De la idea <span>al resultado</span></h2>
        <p className="editorial-description">Recorré cómo toma forma un sitio web a medida.</p>
      </Reveal>
      <ol className="process-grid">
        {steps.map(({ icon: Icon, title, detail, href }, index) => (
          <li key={href}>
            <Reveal className="h-full" delay={index * 0.06}>
              <a href={href}>
                <span className="process-card-icons">
                  <Icon size={23} aria-hidden="true" />
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </a>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
