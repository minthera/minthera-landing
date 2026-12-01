import type { ReactNode } from "react";
import { ScrollProgress } from "./ScrollProgress";

type StoryLayoutProps = {
  /** Secciones del relato, que scrollean normalmente */
  children: ReactNode;
  /** Mockup para desktop: columna derecha sticky */
  aside: ReactNode;
  /** Mockup para mobile: compacto, sticky arriba */
  mobileAside: ReactNode;
};

/**
 * Desktop (≥ lg): relato a la izquierda (≈45%), mockup sticky a la derecha
 * (≈55%) y la barra de progreso en el medio.
 * Mobile: una sola columna; el mockup queda sticky arriba
 * en tamaño reducido y las secciones pasan por debajo.
 */
export function StoryLayout({ children, aside, mobileAside }: StoryLayoutProps) {
  return (
    <div className="overflow-x-clip">
      <div className="editorial-wrap grid lg:grid-cols-[43fr_57fr] lg:gap-16">
        <div className="min-w-0">
          <div className="sticky top-0 z-20 bg-[linear-gradient(to_bottom,var(--color-bg)_calc(100%-2rem),transparent)] pt-3 pb-8 lg:hidden">
            <div className="mx-auto w-full max-w-[min(100%,calc(34svh*1.5))]">
              {mobileAside}
              <ScrollProgress orientation="horizontal" className="mt-4" />
            </div>
          </div>

          {children}
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-0 flex h-svh items-center">
            <ScrollProgress className="absolute top-1/2 -left-8 -translate-y-1/2" />
            <div className="w-full max-w-[calc((100svh-15rem)*1.5)] pb-12 pl-4">{aside}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
