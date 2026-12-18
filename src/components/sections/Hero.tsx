import { profile } from "@/lib/profile";

const line = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** La galaxia se dibuja punto por punto en el canvas (ver lib/motion.ts). */
export function Hero() {
  return (
    <section
      data-tone="night"
      className="hero tone-night flex min-h-svh overflow-clip bg-ground text-ink md:items-center"
    >
      <canvas data-galaxy aria-hidden className="absolute inset-0 size-full" />

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-72 pt-32 md:pb-24">
        <h1 className="text-[2.75rem] font-extrabold leading-none tracking-[-0.035em] sm:text-6xl lg:text-[5.25rem]">
          <span className="rise" style={line(0)}>
            <span>Rafael Rossel, </span>
          </span>
          <span className="rise" style={line(1)}>
            <span>desarrollador </span>
          </span>
          <span className="rise" style={line(2)}>
            <span>full stack</span>
          </span>
        </h1>
        <div className="rise mt-8 max-w-[40ch] text-lg text-mute md:text-xl" style={line(4)}>
          <p className="leading-relaxed">
            Construyo plataformas de rastreo GPS, monitoreo en tiempo real y comercio electrónico
            con NestJS, Next.js y AWS. Trabajo en Perseal y soy cofundador de QhatuPE.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href={`mailto:${profile.email}`}
            className="bg-sun px-6 pb-3 pt-3.5 font-bold text-night transition-colors hover:bg-ink"
          >
            Escríbeme
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 underline decoration-rule decoration-2 underline-offset-8 transition-colors hover:decoration-mark"
          >
            Ver mi GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
