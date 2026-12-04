export function PageIntro({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 max-w-3xl">
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-wide text-brand">{eyebrow}</p>}
      <h1 className="mt-1 font-serif text-3xl font-bold leading-tight sm:text-4xl">{title}</h1>
      {children && <div className="mt-3 text-lg text-slate-600">{children}</div>}
    </div>
  );
}
