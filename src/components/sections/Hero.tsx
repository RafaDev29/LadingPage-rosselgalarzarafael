import { profile } from "@/lib/profile";

/** La galaxia es un SVG de puntos nítidos (public/galaxia.svg) que gira muy lento. */
export function Hero() {
  return (
    <section className="relative -mt-24 overflow-hidden pt-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 bottom-[-9rem] w-[34rem] rotate-[-20deg] scale-y-[0.6] md:bottom-auto md:right-[-16rem] md:top-[-2rem] md:w-[54rem] xl:right-[calc(50%-46rem)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/galaxia.svg"
          alt=""
          width={1000}
          height={1000}
          className="w-full motion-safe:animate-galaxy"
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pb-80 pt-20 md:pb-16 md:pt-40">
        <h1 className="max-w-[12ch] text-[2.75rem] font-extrabold leading-none tracking-[-0.035em] sm:text-6xl lg:text-7xl">
          Rafael Rossel, desarrollador <span className="whitespace-nowrap">full stack</span>
        </h1>
        <p className="mt-8 max-w-[44ch] text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">
          Construyo plataformas de rastreo GPS, monitoreo en tiempo real y comercio electrónico con
          NestJS, Next.js y AWS. Trabajo en Perseal y soy cofundador de QhatuPE.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href={`mailto:${profile.email}`}
            className="bg-sun px-6 pb-3 pt-3.5 font-bold text-night transition-colors hover:bg-star"
          >
            Escríbeme
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 underline decoration-line decoration-2 underline-offset-8 transition-colors hover:decoration-sun"
          >
            Ver mi GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
