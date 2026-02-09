import { profile } from "@/content/profile";

export default function ContactPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-300">
        Want to hire me or ask about a project? Email is the fastest.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
          <h2 className="font-semibold">Email</h2>
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">{profile.email}</p>
          <a className="mt-4 inline-block rounded-xl bg-black text-white dark:bg-white dark:text-black px-5 py-3 text-sm font-semibold"
             href={`mailto:${profile.email}`}>
            Email me
          </a>
        </div>

        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
          <h2 className="font-semibold">Links</h2>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <a className="hover:underline" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="hover:underline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="hover:underline" href={profile.cvPath} target="_blank" rel="noreferrer">CV (PDF)</a>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
        <h2 className="font-semibold">Private projects</h2>
        <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-200">
          Some work is in private repos. I can share a demo video, screenshots, or a walkthrough during interviews.
        </p>
      </div>
    </div>
  );
}
