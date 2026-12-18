import { Figure } from "@/components/Figure";
import { clients } from "@/lib/profile";

export function Clients() {
  return (
    <section
      id="clientes"
      data-tone="sky"
      className="tone-sky relative overflow-clip bg-ground text-ink"
    >
      <div
        data-exit
        className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 px-6 pb-28 pt-28 md:pb-40 md:pt-40 lg:grid-cols-[27rem_1fr]"
      >
        <div>
          <div className="lg:sticky lg:top-24">
            <h2 className="text-5xl font-extrabold leading-none tracking-[-0.035em] md:text-7xl">
              Clientes
            </h2>
            <Figure name="globe" className="mt-6 h-80 w-full lg:-ml-8 lg:h-[29rem]" />
          </div>
        </div>
        <ul>
          {clients.map((client) => (
            <li key={client.name} className="border-t border-rule py-9 md:py-11">
              <h3 className="text-2xl font-extrabold leading-tight tracking-[-0.025em] md:text-3xl">
                {client.name}
              </h3>
              {client.fullName && <p className="mt-1 text-sm text-mute">{client.fullName}</p>}
              <p className="mt-4 max-w-[58ch] text-lg leading-relaxed">{client.service}</p>
              <p className="mt-3 font-bold">{client.tags.join(", ")}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
