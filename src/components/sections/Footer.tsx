import { profile } from "@/lib/profile";

const LINKS = [
  { href: profile.links.github, label: "GitHub" },
  { href: profile.links.gitlab, label: "GitLab" },
  { href: profile.links.linkedin, label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer id="contacto" className="mx-auto max-w-6xl px-6 pb-12 pt-24 md:pt-36">
      <div className="border-t border-line pt-8">
        <h2 className="text-2xl font-bold tracking-tight">Contacto</h2>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block text-[clamp(1.25rem,5.2vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] transition-colors hover:text-sun"
        >
          {profile.email}
        </a>
        <div className="mt-16 flex flex-wrap justify-between gap-x-8 gap-y-4 text-muted">
          <ul className="flex gap-6">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-star underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-sun"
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
