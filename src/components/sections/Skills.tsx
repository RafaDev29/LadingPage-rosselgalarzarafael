import { Section } from "@/components/Section";
import { skills } from "@/lib/profile";

export function Skills() {
  return (
    <Section id="tecnologias" title="Tecnologías" tone="light">
      <dl className="space-y-4">
        {skills.map((group) => (
          <div key={group.title} className="grid gap-x-10 md:grid-cols-[11rem_1fr]">
            <dt className="text-mute">{group.title}</dt>
            <dd className="text-lg leading-snug">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
