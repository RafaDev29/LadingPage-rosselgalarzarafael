import { Section } from "@/components/Section";
import { projects } from "@/lib/profile";

export function Projects() {
  return (
    <Section id="proyectos" title="Proyectos" tone="night" stars>
      <a href="https://qhatupe.com" target="_blank" rel="noopener noreferrer" className="group block">
        <div className="overflow-hidden bg-sun px-[6%] py-[12%] md:py-[9%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/proyectos/qhatupe.webp"
            alt="Página de inicio de QhatuPE, con una tienda de ejemplo en un celular"
            width={1389}
            height={848}
            data-speed="-0.09"
            className="w-full"
          />
        </div>
        <h3 className="mt-6 text-2xl font-bold tracking-tight underline decoration-rule decoration-2 underline-offset-4 transition-colors group-hover:decoration-mark">
          QhatuPE
        </h3>
      </a>
      <p className="mt-3 max-w-[65ch] leading-relaxed text-mute">
        Plataforma para que emprendedores peruanos creen su tienda virtual y vendan por WhatsApp,
        Yape, Plin o tarjeta. Más de 100 tiendas creadas.
      </p>

      <ul className="mt-16">
        {projects.map((project) => (
          <li
            key={project.name}
            className="grid gap-x-10 gap-y-2 border-t border-rule py-7 md:grid-cols-[11rem_1fr]"
          >
            <h3 className="text-lg font-bold">{project.name}</h3>
            <div className="max-w-[60ch]">
              <p className="leading-relaxed text-mute">{project.description}</p>
              <p className="mt-2">{project.tags.join(", ")}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
