import Image from "next/image";
import Section from "@/components/Section";

const photos = [
  { src: "/images/basketball/1.jpg", alt: "Basketball game" },
  { src: "/images/basketball/2.jpg", alt: "Training" },
  { src: "/images/basketball/3.jpg", alt: "Team photo" },
  { src: "/images/basketball/4.jpg", alt: "Tournament" },
];

export default function BasketballPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Basketball</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-300 max-w-2xl">
        I’ve been playing basketball since 2015 — discipline, teamwork, and consistency.
      </p>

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
      </Section>
    </div>
  );
}
