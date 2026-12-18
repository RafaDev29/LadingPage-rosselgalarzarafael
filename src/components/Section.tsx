/** Sección con el título a la izquierda y el contenido a la derecha. */
export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-6 px-6 pt-24 md:pt-36">
      <div className="grid gap-8 border-t border-line pt-8 lg:grid-cols-[14rem_1fr] lg:gap-12">
        <h2 className="text-2xl font-bold leading-tight tracking-tight">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}
