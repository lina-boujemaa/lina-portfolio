import Link from "next/link";
import Image from "next/image";

import Badge from "@/components/Badge";
import Section from "@/components/Section";
import ProjectCard from "../components/ProjectCard";

import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";

export default function Home() {
  const featured = projects.slice(0, 3);
  const topExp = experience[0];

  return (
    <div>
      <section className="py-6">
        <p className="text-sm text-neutral-600 dark:text-neutral-300">
          {profile.location}
        </p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight">
          {profile.name}
        </h1>

        <p className="mt-3 text-lg text-neutral-700 dark:text-neutral-200">
          {profile.headline}
        </p>

        <p className="mt-4 max-w-2xl text-neutral-600 dark:text-neutral-300">
          {profile.summary}
        </p>

        {/* Hero image (first impression) */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
          <div className="relative h-[260px] sm:h-[340px]">
            <Image
              src="/images/hero/hero.jpg"
              alt="Lina Boujemaa"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {profile.keywords.map((k) => (
            <Badge key={k} text={k} />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="rounded-xl bg-black text-white dark:bg-white dark:text-black px-5 py-3 text-sm font-semibold"
          >
            View Projects
          </Link>

          <a
            href={profile.cvPath}
            className="rounded-xl border border-neutral-200 dark:border-neutral-800 px-5 py-3 text-sm font-semibold"
          >
            Download CV
          </a>

          <Link
            href="/contact"
            className="rounded-xl border border-neutral-200 dark:border-neutral-800 px-5 py-3 text-sm font-semibold"
          >
            Contact
          </Link>
        </div>
      </section>

      <Section title="What I do" subtitle="The fastest way to understand my strengths.">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              t: "Frontend Engineering",
              d: "Vue.js, Vue 3 unit testing, bug fixing, clean UI, maintainable components.",
            },
            {
              t: "Cloud & Deployment",
              d: "Docker, Kubernetes (K3s), Helm, Terraform/Ansible, cloud deployments.",
            },
            {
              t: "Automation & Reliability",
              d: "GitLab CI/CD, monitoring (Prometheus/Grafana), secure access (SSO, TLS).",
            },
          ].map((x) => (
            <div
              key={x.t}
              className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5"
            >
              <h3 className="font-semibold">{x.t}</h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                {x.d}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Recent experience" subtitle="Production-like work that recruiters care about.">
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-semibold">
              {topExp.role} — {topExp.company}
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-300">{topExp.time}</p>
          </div>

          <ul className="mt-3 list-disc pl-5 text-sm text-neutral-700 dark:text-neutral-200 space-y-1">
            {topExp.bullets.slice(0, 5).map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-2">
            {topExp.tech.map((t) => (
              <Badge key={t} text={t} />
            ))}
          </div>

          <div className="mt-4">
            <Link className="text-sm hover:underline" href="/experience">
              View all experience →
            </Link>
          </div>
        </div>
      </Section>

      <Section title="Featured projects" subtitle="Case studies with stack + impact.">
        <div className="grid gap-4 sm:grid-cols-2">
          {featured.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>

        <div className="mt-5">
          <Link className="text-sm hover:underline" href="/projects">
            See all projects →
          </Link>
        </div>
      </Section>

      <Section title="Open to roles" subtitle="If this matches what you’re hiring for, let’s talk.">
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
          <p className="text-sm text-neutral-700 dark:text-neutral-200">
            I’m currently open to <b>Software Engineer</b> roles (Cloud/DevOps, Full-stack, Backend .NET).
            I can share demos and private repo walkthroughs for projects that aren’t public.
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <a
              className="rounded-xl bg-black text-white dark:bg-white dark:text-black px-5 py-3 text-sm font-semibold"
              href={`mailto:${profile.email}`}
            >
              Email me
            </a>

            <a
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 px-5 py-3 text-sm font-semibold"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              className="rounded-xl border border-neutral-200 dark:border-neutral-800 px-5 py-3 text-sm font-semibold"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </Section>
    </div>
  );
}
