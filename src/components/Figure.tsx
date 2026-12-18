import type { FigureName } from "@/lib/figures";

/** Figura hecha de puntos. Toma el color de texto y el acento del tono en que está. */
export function Figure({ name, className }: { name: FigureName; className: string }) {
  return <canvas data-figure={name} aria-hidden className={`block ${className}`} />;
}
