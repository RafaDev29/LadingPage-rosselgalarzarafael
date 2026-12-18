import { Figure } from "@/components/Figure";
import { Stars } from "@/components/Stars";
import { profile } from "@/lib/profile";

const LINKS = [
  { href: profile.links.github, label: "GitHub" },
  { href: profile.links.gitlab, label: "GitLab" },
  { href: profile.links.linkedin, label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer
      id="contacto"
      data-tone="night"
      className="tone-night relative flex min-h-svh overflow-clip bg-ground text-ink"
    >
      <Stars className="inset-x-0 bottom-36 top-[25rem] md:bottom-24 md:top-[32rem]" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-between px-6 pb-10 pt-28 md:pt-40">
        <div>
          <h2 className="text-5xl font-extrabold leading-none tracking-[-0.035em] md:text-7xl">Contacto</h2>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-mute">
            ¿Tienes un proyecto o una vacante? Escríbeme por correo.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-12 inline-block text-[clamp(1.3rem,5.4vw,4rem)] font-extrabold leading-tight tracking-[-0.035em] transition-colors hover:text-mark"
          >
            {profile.email}
          </a>
        </div>
        <Figure name="cat" className="my-8 ml-auto h-64 w-64 md:my-4 md:h-[23rem] md:w-[23rem]" />
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-4 text-mute">
          <ul className="flex gap-6">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline decoration-rule decoration-2 underline-offset-4 transition-colors hover:decoration-mark"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
