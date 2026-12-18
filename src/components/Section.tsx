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
      {stars && <Stars className="inset-y-0 left-0 hidden w-[calc(50%-18rem)] lg:block" />}
      <div
        data-exit
        className="relative mx-auto grid max-w-6xl gap-10 px-6 pb-28 pt-28 md:pb-44 md:pt-40 lg:grid-cols-[15rem_1fr] lg:gap-12"
      >
        <div>
          <h2 className="text-4xl font-extrabold leading-none tracking-[-0.03em] lg:sticky lg:top-28">
            {title}
          </h2>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
