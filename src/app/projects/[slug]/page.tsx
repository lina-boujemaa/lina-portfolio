import Badge from "@/components/Badge";
import { projects } from "@/content/projects";
import Link from "next/link";

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) return <div>Project not found.</div>;

  return (
    <div>
      <Link href="/projects" className="text-sm hover:underline">← Back to projects</Link>

      <h1 className="mt-4 text-3xl font-semibold tracking-tight">{p.title}</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-300">{p.tagline}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge text={p.visibility === "public" ? "Public" : "Private"} />
        {p.stack.map((s) => <Badge key={s} text={s} />)}
      </div>

      <div className="mt-8 grid gap-6">
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
          <h2 className="font-semibold">Problem</h2>
          <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-200">{p.problem}</p>
        </div>

        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
          <h2 className="font-semibold">Solution</h2>
          <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-200">{p.solution}</p>
        </div>

        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
          <h2 className="font-semibold">Highlights</h2>
          <ul className="mt-2 list-disc pl-5 text-sm text-neutral-700 dark:text-neutral-200 space-y-1">
            {p.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </div>

        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
          <h2 className="font-semibold">Impact</h2>
          <ul className="mt-2 list-disc pl-5 text-sm text-neutral-700 dark:text-neutral-200 space-y-1">
            {p.impact.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>

        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
          <h2 className="font-semibold">Links</h2>
          <div className="mt-2 flex flex-wrap gap-3 text-sm">
            {p.links.github ? <a className="hover:underline" href={p.links.github} target="_blank" rel="noreferrer">GitHub</a> : null}
            {p.links.demo ? <a className="hover:underline" href={p.links.demo} target="_blank" rel="noreferrer">Live Demo</a> : null}
            {p.links.video ? <a className="hover:underline" href={p.links.video} target="_blank" rel="noreferrer">Video Demo</a> : null}
            {!p.links.github && !p.links.demo && !p.links.video ? (
              <p className="text-neutral-600 dark:text-neutral-300">
                Private project — I can share a demo/video upon request.
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
