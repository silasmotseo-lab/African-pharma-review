export function PageIntro({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="boot-in mb-8 max-w-3xl border-l-2 border-ink pl-4 sm:pl-6">
      {eyebrow && <p className="label text-slate-500">{"// "}{eyebrow}</p>}
      <h1 className="cursor mt-2 font-serif text-3xl font-bold leading-tight sm:text-5xl">{title}</h1>
      {children && <div className="mt-3 text-lg text-slate-600">{children}</div>}
    </div>
  );
}

export function SectionLabel({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-slate-300 pb-2">
      <h2 className="label text-slate-700">{"// "}{children}</h2>
      {action}
    </div>
  );
}
