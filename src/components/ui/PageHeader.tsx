export default function PageHeader({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="glow-bg border-b border-line">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <p className="text-sm font-bold text-ember-soft">{eyebrow}</p>
        <h1 className="section-title mt-2 text-4xl text-cream">{title}</h1>
        {desc && (
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{desc}</p>
        )}
      </div>
    </div>
  );
}
