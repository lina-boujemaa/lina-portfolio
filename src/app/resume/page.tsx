import { profile } from "@/content/profile";

export default function ResumePage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Resume</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-300">
        Download my CV or open it in a new tab.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <a className="rounded-xl bg-black text-white dark:bg-white dark:text-black px-5 py-3 text-sm font-semibold"
           href={profile.cvPath} target="_blank" rel="noreferrer">
          Open CV
        </a>
        <a className="rounded-xl border border-neutral-200 dark:border-neutral-800 px-5 py-3 text-sm font-semibold"
           href={profile.cvPath} download>
          Download CV
        </a>
      </div>

      <div className="mt-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
        <p className="text-sm text-neutral-700 dark:text-neutral-200">
          Tip: recruiters often prefer a one-click download and an ATS-friendly PDF. This page provides both.
        </p>
      </div>
    </div>
  );
}
