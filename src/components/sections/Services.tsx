import { ArrowUpRight, Globe, Layers3, PencilRuler, ShoppingCart } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/content/site";

const icons = [Globe, ShoppingCart, Layers3, PencilRuler];

export function Services() {
  return (
    <section id="servicios" aria-labelledby="services-title" className="editorial-wrap editorial-row">
      <Reveal>
        <Eyebrow>/ Servicios</Eyebrow>
        <h2 id="services-title" className="editorial-title section-title">Lo que hacemos</h2>
        <p className="editorial-description">{services.lead}</p>
      </Reveal>

      <ul className="service-grid">
        {services.items.map((service, index) => {
          const Icon = icons[index];
          return (
            <li key={service.title}>
              <Reveal delay={index * 0.07} className="h-full">
                <a href={service.href} className="service-card">
                  <span className="service-card-icons">
                    <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </a>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
