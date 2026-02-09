import Image from "next/image";
import Section from "@/components/Section";
import Badge from "@/components/Badge";

const roles = [
  "HR Responsible",
  "External Relations Responsible",
  "Weekly Events Responsible",
  "Organizer — Big South Trip",
  "Exchange Delegate — 78th Annual Conference",
];

const highlights = [
  "Led recruitment and onboarding activities as HR.",
  "Built partnerships and handled external relationships for events and exchanges.",
  "Planned and executed weekly community events.",
  "Organized the Big South Trip end-to-end (logistics, planning, coordination).",
  "Represented the committee at the 78th Annual Conference as an exchange delegate.",
];

const photos = [
  { src: "/images/iaeste/1.jpg", alt: "IAESTE event" },
  { src: "/images/iaeste/2.jpg", alt: "Weekly event" },
  { src: "/images/iaeste/3.jpg", alt: "Big South Trip" },
  { src: "/images/iaeste/4.jpg", alt: "78th Annual Conference" },
];

export default function IAESTEPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">IAESTE</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-300 max-w-2xl">
        Leadership and event organization experience alongside my engineering work.
      </p>

      <Section title="Roles">
        <div className="flex flex-wrap gap-2">
          {roles.map((r) => <Badge key={r} text={r} />)}
        </div>
      </Section>

      <Section title="Highlights">
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
          <ul className="list-disc pl-5 text-sm text-neutral-700 dark:text-neutral-200 space-y-1">
            {highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </div>
      </Section>

      <Section title="Gallery">
        <div className="grid gap-4 sm:grid-cols-2">
          {photos.map((p) => (
            <div key={p.src} className="overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
              <div className="relative h-[240px]">
                <Image src={p.src} alt={p.alt} fill className="object-cover" />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300">
          (Add/replace images by putting files in <code>public/images/iaeste/</code>.)
        </p>
      </Section>
    </div>
  );
}
