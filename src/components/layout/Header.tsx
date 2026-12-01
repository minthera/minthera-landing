import { Logo } from "@/components/brand/Logo";
import { PillButton } from "@/components/ui/PillButton";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#trabajos", label: "Proyectos" },
  { href: "#proceso", label: "Proceso" },
];

export function Header() {
  return (
    <header className="editorial-wrap site-header">
      <a href="#inicio" className="header-logo" aria-label="Minthera, ir al inicio">
        <Logo withDescriptor={false} />
      </a>
      <nav aria-label="Navegación principal" className="site-nav">
        {links.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <PillButton href="#contacto" className="creative-cta header-cta">Hablemos</PillButton>
    </header>
  );
}
