export default function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-10">
      <div className="mb-5">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        {subtitle ? (
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
            {subtitle}
          </p>
        ) : null}
      </div>
      {children}
    </section>
  );
}
