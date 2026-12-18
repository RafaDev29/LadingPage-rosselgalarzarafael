import { profile } from "@/lib/profile";

const LINKS = [
  { href: "#experiencia", label: "Experiencia" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#clientes", label: "Clientes" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  return (
    <header className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 pt-6">
      <a href="#" className="py-1 text-lg font-bold">
        <span aria-hidden className="mr-2 font-normal text-sun">
          ᓚᘏᗢ
        </span>
        {profile.alias}
      </a>
      <nav aria-label="Secciones">
        <ul className="flex gap-5 sm:gap-8">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block py-2 text-[0.95rem] text-muted transition-colors hover:text-star"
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
