import { skills } from "@/lib/profile";

/** Los puntos escriben la tecnología elegida; si nadie elige, van rotando. */
export function Skills() {
  return (
    <section
      id="tecnologias"
      data-tone="light"
      className="tone-light relative overflow-clip bg-ground text-ink"
    >
      <div data-exit className="mx-auto max-w-6xl px-6 pb-28 pt-28 md:pb-40 md:pt-40">
        <h2 className="text-5xl font-extrabold leading-none tracking-[-0.035em] md:text-7xl">
          Tecnologías
        </h2>
        <canvas data-words aria-hidden className="mt-8 block h-32 w-full md:mt-10 md:h-72" />
        <dl className="mt-8 grid gap-x-12 gap-y-8 border-t border-rule pt-8 sm:grid-cols-2 md:mt-10 lg:grid-cols-3">
          {skills.map((group) => (
            <div key={group.title}>
              <dt className="text-mute">{group.title}</dt>
              <dd className="mt-1 flex flex-wrap gap-x-4">
                {group.items.map((item) => (
                  <button
                    key={item}
                    type="button"
                    data-word={item}
                    aria-pressed="false"
                    className="cursor-pointer py-1.5 text-left text-lg font-bold underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:text-mark aria-pressed:text-mark aria-pressed:decoration-mark"
                  >
                    {item}
                  </button>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
