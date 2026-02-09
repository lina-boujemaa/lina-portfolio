import { profile } from "../content/profile";


export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 mt-16">
      <div className="mx-auto max-w-5xl px-4 py-10 text-sm text-neutral-600 dark:text-neutral-300">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <div className="flex gap-4">
            <a className="hover:underline" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="hover:underline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="hover:underline" href={`mailto:${profile.email}`}>Email</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
