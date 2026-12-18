import { Section } from "@/components/Section";
import { education, experience } from "@/lib/profile";

export function Experience() {
  return (
    <Section id="experiencia" title="Experiencia" tone="light">
      <ol className="space-y-14">
        {experience.map((job) => (
          <li key={job.company} className="grid gap-x-10 gap-y-3 md:grid-cols-[1fr_11rem]">
            <div>
              <h3 className="text-2xl font-bold tracking-tight">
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
              <p className="mt-1">
                {job.role}
                {job.highlight && <span className="text-mark font-semibold">, {job.highlight}</span>}
              </p>
            </div>
            <div className="text-mute md:row-span-2 md:pt-1 md:text-right">
              <p className={job.current ? "text-mark font-semibold" : ""}>{job.period}</p>
              <p>{job.location}</p>
            </div>
            <div className="max-w-[65ch]">
              <ul className="space-y-2 leading-relaxed text-mute">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <p className="mt-4">{job.stack.join(", ")}</p>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mt-20 text-lg font-bold">Formación</h3>
      <ul className="mt-5 space-y-5">
        {education.map((item) => (
          <li key={item.school} className="grid gap-x-10 md:grid-cols-[1fr_11rem]">
            <p>
              {item.degree}
              <span className="block text-mute">{item.school}</span>
            </p>
            <p className="text-mute md:text-right">{item.period}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
