import { Figure } from "@/components/Figure";
import { education, experience } from "@/lib/profile";

// Un color por panel; van en orden y se repiten si hay más de cuatro empresas
const TONES = ["tone-night", "tone-sun", "tone-sky", "tone-blue"];

/**
 * Cada empresa es un panel que se queda fijo arriba mientras el siguiente sube
 * por encima. Cada uno se detiene un poco más abajo que el anterior, así el
 * nombre y las fechas de todos quedan a la vista (ver .job en globals.css).
 */
export function Experience() {
  return (
    <section
      id="experiencia"
      data-tone="light"
      className="tone-light relative overflow-clip bg-ground text-ink"
    >
      <div data-exit className="mx-auto max-w-6xl px-6 pb-28 pt-28 md:pb-40 md:pt-40">
        <h2 className="text-5xl font-extrabold leading-none tracking-[-0.035em] md:text-7xl">
          Experiencia
        </h2>

        <ol className="jobs mt-12 md:mt-16">
          {experience.map((job, i) => (
            <li
              key={job.company}
              style={{ "--i": i, "--count": experience.length } as React.CSSProperties}
              className={`job ${TONES[i % TONES.length]} -mx-6 bg-ground px-6 text-ink md:mx-0 md:px-10`}
            >
              <header className="flex h-16 items-center justify-between gap-4 md:h-20">
                <h3 className="text-xl font-extrabold leading-tight tracking-[-0.025em] md:text-4xl">
                  {job.url ? (
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-rule decoration-2 underline-offset-4 transition-colors hover:decoration-mark"
                    >
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                </h3>
                <p className="shrink-0 text-right text-sm leading-tight md:text-lg">{job.period}</p>
              </header>

              <div className="grid grid-cols-[1fr_7rem] gap-x-4 gap-y-4 border-t border-rule pb-8 pt-5 md:grid-cols-[1fr_20rem] md:grid-rows-[auto_1fr] md:gap-x-12 md:gap-y-6 md:pb-10 md:pt-8">
                <div>
                  <p className="text-lg font-bold leading-snug md:text-xl">{job.role}</p>
                  <p className="text-mute">{job.location}</p>
                  {job.highlight && (
                    <p className="mt-3 text-2xl font-extrabold leading-none tracking-[-0.03em] md:text-4xl">
                      {job.highlight}
                    </p>
                  )}
                </div>
                <Figure
                  name={job.figure}
                  className="h-28 w-28 md:row-span-2 md:h-80 md:w-80"
                />
                <div className="col-span-2 md:col-span-1">
                  <ul className="space-y-3 leading-normal md:text-lg md:leading-normal">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <p className="mt-5 font-bold text-mark md:text-lg">{job.stack.join(", ")}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-x-12 gap-y-8 md:mt-28 md:grid-cols-[17rem_1fr]">
          <h3 className="text-3xl font-extrabold leading-none tracking-[-0.03em]">Formación</h3>
          <ul>
            {education.map((item) => (
              <li
                key={item.school}
                className="grid gap-x-10 gap-y-1 border-t border-rule py-5 md:grid-cols-[1fr_11rem]"
              >
                <p className="text-lg font-bold leading-snug">
                  {item.degree}
                  <span className="block text-base font-normal text-mute">{item.school}</span>
                </p>
                <p className="text-mute md:text-right">{item.period}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
