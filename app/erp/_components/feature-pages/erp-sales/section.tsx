/** This page's own section frame: navy headings on white or pale blue. */
export function Section({ id, tag, title, lead, pale = false, children }: { id: string; tag: string; title: string; lead?: string; pale?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-32 border-b border-slate-200 py-12 sm:py-16 ${pale ? "bg-sky-50/60" : "bg-surface"}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-accent-strong uppercase">
            <span className="h-0.5 w-8 bg-orange-500" aria-hidden="true" /> {tag}
          </p>
          <h2 id={`${id}-heading`} className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {title}
          </h2>
          {lead && <p className="mt-3 text-base leading-relaxed text-slate-600">{lead}</p>}
        </header>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
