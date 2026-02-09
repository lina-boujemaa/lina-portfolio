import Section from "@/compo/Section";
import Badge from "@/compo/Badge";
import { profile } from "@/content/profile";

export default function AboutPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-300 max-w-2xl">
        {profile.summary}
      </p>

      <Section title="Skills">
        <div className="grid gap-4">
          {Object.entries(profile.skills).map(([group, items]) => (
            <div key={group} className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
              <h2 className="font-semibold">{group}</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {items.map((x) => <Badge key={x} text={x} />)}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Education">
        <div className="grid gap-4">
          {profile.education.map((e) => (
            <div key={e.title} className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
              <h2 className="font-semibold">{e.title}</h2>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">{e.org} • {e.time}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Extras">
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
          <ul className="list-disc pl-5 text-sm text-neutral-700 dark:text-neutral-200 space-y-1">
            {profile.extras.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </Section>
    </div>
  );
}
