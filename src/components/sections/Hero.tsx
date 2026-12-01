import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { PillButton } from "@/components/ui/PillButton";
import { hero } from "@/content/site";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="hero editorial-wrap">
      <div className="hero-copy">
        <h1 id="hero-title" className="hero-title editorial-title animate-rise">
          {hero.titleLead.map((line) => <span key={line}>{line}</span>)}
          <strong>{hero.titleHighlight}</strong>
        </h1>
        <span className="hero-arrow pixel-arrow animate-rise" aria-hidden="true" />
        <p className="hero-lead animate-rise">{hero.lead}</p>
        <div className="hero-actions animate-rise">
          <PillButton href={hero.cta.href} className="creative-cta">{hero.cta.label}</PillButton>
          <a href="#proceso" className="hero-process">
            <ArrowDown aria-hidden="true" size={16} />
            {hero.scrollHint}
          </a>
        </div>
      </div>

      <div className="hero-art animate-rise" aria-hidden="true">
        <div className="hero-portrait">
          <Image
            src="/brand/estatua.webp"
            alt=""
            fill
            preload
            sizes="(min-width: 1440px) 630px, (min-width: 900px) 44vw, 84vw"
          />
        </div>
        <div className="hero-tiles">
          <div className="hero-tile hero-tile-smile"><span className="pixel-smile" /></div>
          <div className="hero-tile contour-pattern" />
          <div className="hero-tile hero-tile-arrow"><span className="pixel-arrow" /></div>
        </div>
        <div className="hero-chrome">
          <Image src="/brand/cromo.webp" alt="" width={405} height={440} unoptimized />
        </div>
      </div>
    </section>
  );
}
