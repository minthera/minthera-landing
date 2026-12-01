import Image from "next/image";
import { Sparkle } from "@/components/brand/Sparkle";
import { cn } from "@/lib/cn";

/** El arte del hero, adaptado a la página que se construye dentro del mockup. */
export function ShowcaseArt({ alive = false }: { alive?: boolean }) {
  return (
    <div className="grid h-full grid-cols-[1fr_20%] gap-[0.65cqw]">
      <div className="relative overflow-hidden rounded-[2cqw] bg-electric-purple">
        <Image
          src="/brand/estatua.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 280px, 130px"
          className={cn("object-cover object-center", alive && "animate-[showcase-drift_8s_ease-in-out_infinite_alternate]")}
        />
      </div>
      <div className="grid min-h-0 grid-rows-3 gap-[0.65cqw]">
        <div className="grid place-items-center rounded-[1.1cqw] bg-fg text-electric-purple">
          <Sparkle className="w-[46%]" />
        </div>
        <div className="contour-pattern rounded-[1.1cqw]" />
        <div className="hero-tile-arrow grid place-items-center rounded-[1.1cqw]">
          <span className="pixel-arrow" />
        </div>
      </div>
    </div>
  );
}
