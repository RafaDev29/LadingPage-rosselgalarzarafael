/**
 * Dos capas de puntos que se mueven a distinta velocidad con el scroll.
 * `className` limita la zona para que ningún punto caiga sobre el texto.
 */
export function Stars({ className }: { className: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute overflow-clip ${className}`}>
      <div data-speed="-0.12" className="stars stars-far" />
      <div data-speed="-0.3" className="stars stars-near" />
    </div>
  );
}
