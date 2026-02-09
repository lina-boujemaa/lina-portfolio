export default function Badge({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-neutral-200 dark:border-neutral-800 px-3 py-1 text-xs">
      {text}
    </span>
  );
}
