import Section from "@/components/Section";
import Badge from "@/components/Badge";
import { experience } from "@/content/experience";

export default function ExperiencePage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Experience</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-300">
        Internships and hands-on work with cloud deployment, CI/CD automation, and backend development.
      </p>

      <Section title="Timeline">
        <div className="grid gap-4">
          {experience.map((e) => (
            <div key={e.role + e.company} className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-lg font-semibold">{e.role}</h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-300">{e.time}</p>
              </div>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
                {e.company} • {e.location}
              </p>
              <ul className="mt-3 list-disc pl-5 text-sm text-neutral-700 dark:text-neutral-200 space-y-1">
                {e.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {e.tech.map((t) => <Badge key={t} text={t} />)}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
