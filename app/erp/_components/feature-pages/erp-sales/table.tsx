/** A drawn ERP screen: title bar, column heads and sample rows. Scrolls sideways on a phone. */
export function Screen({ title, sample, cols, rows }: { title: string; sample: string; cols: string[]; rows: string[][] }) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-surface shadow-xl">
      <div className="flex items-center gap-2 bg-[#0f1b33] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2 rounded-full bg-white/30" />
          ))}
        </span>
        <p className="ml-1 text-xs font-bold text-white">{title}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[26rem] text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              {cols.map((c) => (
                <th key={c} scope="col" className="px-3 py-2.5 font-bold text-slate-500">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {rows.map((row, i) => (
              <tr key={i} className="hover:bg-orange-50">
                {row.map((cell, k) => (
                  <td key={k} className={`px-3 py-3 ${k === 0 ? "font-bold text-brand" : "font-semibold text-slate-700"}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="border-t border-slate-200 px-3 py-1.5 text-right text-[11px] text-slate-500">{sample}</figcaption>
    </figure>
  );
}
