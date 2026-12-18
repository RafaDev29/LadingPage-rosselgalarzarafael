import { profile } from "@/lib/profile";

const LINKS = [
  { href: "#experiencia", label: "Experiencia" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#clientes", label: "Clientes" },
  { href: "#tecnologias", label: "Tecnologías" },
  { href: "#contacto", label: "Contacto" },
];

/**
 * Toma el tono de la sección que tiene debajo, se esconde al bajar y vuelve al
 * subir. La línea se desliza hasta la sección activa (ver lib/motion.ts).
 */
export function Navbar() {
  return (
    <header data-header className="site-header tone-night fixed inset-x-0 top-0 z-50">
      <div className="relative z-10 mx-auto flex h-18 max-w-6xl items-center justify-between px-6">
        <a href="#" className="rise text-lg font-bold">
          <span>
            <span aria-hidden className="mr-2 font-normal text-mark">
              ᓚᘏᗢ
            </span>
            {profile.alias}
          </span>
        </a>

        <nav aria-label="Secciones" className="hidden md:block">
          <ul data-nav className="relative flex gap-9">
            {LINKS.map((link, i) => (
              <li key={link.href} className="rise" style={{ "--i": i + 1 } as React.CSSProperties}>
                <a href={link.href} className="py-2 text-[0.95rem]">
                  {link.label}
                </a>
              </li>
            ))}
            <li
              aria-hidden
              data-nav-mark
              className="nav-mark absolute bottom-0 left-0 h-0.5 w-px bg-mark opacity-0"
            />
          </ul>
        </nav>

        <button
          type="button"
          data-menu-button
          aria-expanded="false"
          aria-controls="menu"
          aria-label="Menú"
          className="-mr-2.5 flex size-11 items-center justify-center md:hidden"
        >
          <span aria-hidden className="menu-bars flex w-6 flex-col gap-1.5">
            <i className="h-0.5 bg-current" />
            <i className="h-0.5 bg-current" />
          </span>
        </button>
      </div>

      <nav
        id="menu"
        aria-label="Menú"
        className="menu absolute inset-x-0 top-0 h-svh bg-ground px-6 pt-28 md:hidden"
      >
        <ul className="space-y-3">
          {LINKS.map((link, i) => (
            <li
              key={link.href}
              className="overflow-clip"
              style={{ "--i": i } as React.CSSProperties}
            >
              <a
                href={link.href}
                className="block py-1 text-4xl font-extrabold tracking-[-0.03em]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
