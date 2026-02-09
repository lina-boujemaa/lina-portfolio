import Link from "next/link";
import Badge from "./Badge";
import type { Project } from "@/content/projects";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Link href={`/projects/${p.slug}`} className="text-lg font-semibold hover:underline">
            {p.title}
          </Link>
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
            {p.tagline}
          </p>
        </div>
        <Badge text={p.visibility === "public" ? "Public" : "Private"} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {p.stack.slice(0, 6).map((s) => (
          <Badge key={s} text={s} />
        ))}
      </div>

      <div className="mt-4 text-sm">
        <Link href={`/projects/${p.slug}`} className="hover:underline">
          Read case study →
        </Link>
      </div>
    </div>
  );
}
