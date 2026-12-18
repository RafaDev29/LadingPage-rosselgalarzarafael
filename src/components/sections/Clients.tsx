import { Section } from "@/components/Section";
import { clients } from "@/lib/profile";

export function Clients() {
  return (
    <Section id="clientes" title="Clientes">
      <ul className="grid gap-x-12 gap-y-14 md:grid-cols-2">
        {clients.map((client) => (
          <li key={client.name}>
            <h3 className="text-xl font-bold tracking-tight">{client.name}</h3>
            {client.fullName && <p className="mt-1 text-sm text-muted">{client.fullName}</p>}
            <p className="mt-4 leading-relaxed text-muted">{client.service}</p>
            <p className="mt-3">{client.tags.join(", ")}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
