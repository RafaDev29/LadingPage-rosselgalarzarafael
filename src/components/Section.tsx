import { Stars } from "@/components/Stars";

/**
 * Franja a todo el ancho con su propio tono. `data-exit` hace que el contenido
 * se quede atrás cuando la siguiente sección sube por encima.
 */
export function Section({
  id,
  title,
  tone,
  stars = false,
  children,
}: {
  id: string;
  title: string;
  tone: "night" | "light" | "sky";
  stars?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      data-tone={tone}
      className={`tone-${tone} relative overflow-clip bg-ground text-ink`}
    >
      {stars && <Stars className="left-1/2 right-0 top-0 hidden h-[18rem] md:block" />}
      <div
        data-exit
        className="relative mx-auto max-w-6xl px-6 pb-28 pt-28 md:pb-40 md:pt-40"
      >
        <h2 className="text-5xl font-extrabold leading-none tracking-[-0.035em] md:text-7xl">
          {title}
        </h2>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
