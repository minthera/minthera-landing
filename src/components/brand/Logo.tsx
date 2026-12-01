import Image from "next/image";
import { cn } from "@/lib/cn";
import { Mark } from "./Mark";

type LogoProps = {
  className?: string;
  withDescriptor?: boolean;
};

export function Logo({ className, withDescriptor = true }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3.5", className)}>
      <Mark className="h-7 w-auto shrink-0 text-fg sm:h-8" />
      <span className="flex flex-col leading-none">
        <Image src="/brand/logotipo.webp" alt="Minthera" width={650} height={52} className="h-auto w-27 sm:w-36" unoptimized />
        {withDescriptor && (
          <span className="mt-1.5 text-[0.58rem] font-medium tracking-wordmark text-muted">
            DESARROLLO WEB
          </span>
        )}
      </span>
    </span>
  );
}
