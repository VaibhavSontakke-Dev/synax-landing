import { useTranslations } from "next-intl";

/**
 * The picture beside Plan, Run and Watch: the load chart, an operator with a route card, and the machine board.
 * `active` (0–2, in the order of the list) lights that part up. Drawn in code, always in its light palette, words from
 * "ProductPage.precision.shop.art"; every figure is made up and the picture says so.
 */
export function ShopFloorArt({ active }: { active: number }) {
  const t = useTranslations("ProductPage.precision.shop.art");
  const bold = { fontWeight: 700 } as const;
  const panel = (i: number, w: number, h: number) => (
    <rect width={w} height={h} rx="16" fill={i === active ? "#eff6ff" : "#ffffff"} stroke={i === active ? "#1e3a8a" : "#cbd5e1"} strokeWidth={i === active ? 4 : 1.5} />
  );
  const lift = (i: number) => ({ transform: i === active ? "translateY(-7px)" : "none" });

  return (
    <div className="keep-light-palette mx-auto aspect-[600/440] w-full max-w-md lg:max-w-[36rem] overflow-hidden rounded-3xl border border-sky-200 bg-[#e8f3fc] shadow-md">
      <svg viewBox="0 0 600 440" role="img" aria-label={t("alt")} className="block size-full">
        <rect width="600" height="440" fill="#e8f3fc" />

        {/* Plan: the load chart */}
        <g transform="translate(18,20)">
          <g className="transition-transform duration-500" style={lift(0)}>
            {panel(0, 274, 178)}
            <text x="18" y="32" fontSize="18" fill="#1e3a8a" {...bold}>{t("plan")}</text>
            {["M-01", "M-02", "M-03"].map((m, i) => (
              <g key={m} transform={`translate(18,${50 + i * 40})`}>
                <text y="18" fontSize="14" fill="#475569" {...bold}>{m}</text>
                <rect x="48" width="190" height="26" rx="6" fill="#f1f5f9" />
                <rect x={48 + [0, 34, 12][i]} width={[96, 120, 70][i]} height="26" rx="6" fill="#1e3a8a" />
                <rect x={48 + [104, 160, 90][i]} width={[60, 30, 84][i]} height="26" rx="6" fill="#7dd3fc" />
              </g>
            ))}
          </g>
        </g>

        {/* Watch: the machine board */}
        <g transform="translate(308,20)">
          <g className="transition-transform duration-500" style={lift(2)}>
            {panel(2, 274, 178)}
            <text x="18" y="32" fontSize="18" fill="#1e3a8a" {...bold}>{t("watch")}</text>
            {(
              [
                ["M-01", "running", "#16a34a", "#dcfce7", "#14532d"],
                ["M-02", "idle", "#d97706", "#fef3c7", "#78350f"],
                ["M-03", "stopped", "#dc2626", "#fee2e2", "#7f1d1d"],
              ] as const
            ).map(([m, state, dot, bg, ink], i) => (
              <g key={m} transform={`translate(18,${50 + i * 40})`}>
                <rect width="238" height="30" rx="8" fill={bg} />
                <circle cx="18" cy="15" r="7" fill={dot} />
                <text x="34" y="20" fontSize="14" fill="#0f172a" {...bold}>{m}</text>
                <text x="224" y="20" fontSize="14" fill={ink} textAnchor="end" {...bold}>{t(state)}</text>
              </g>
            ))}
          </g>
        </g>

        {/* Run: the operator at the machine, with the route card for the job */}
        <g transform="translate(18,218)">
          <g className="transition-transform duration-500" style={lift(1)}>
            {panel(1, 564, 196)}
            <text x="18" y="32" fontSize="18" fill="#1e3a8a" {...bold}>{t("run")}</text>

            {/* Machine */}
            <g transform="translate(346,34)">
              <rect width="190" height="140" rx="12" fill="#1e3a8a" />
              <rect x="14" y="16" width="108" height="90" rx="6" fill="#cfe3f8" />
              <rect x="30" y="34" width="76" height="14" rx="3" fill="#475569" />
              <path d="M62 48v20l6 8 6-8V48" fill="#94a3b8" />
              <rect x="42" y="80" width="52" height="18" rx="3" fill="#64748b" />
              <rect x="134" y="16" width="42" height="60" rx="5" fill="#0f172a" />
              <text x="155" y="42" fontSize="15" fill="#86efac" textAnchor="middle" {...bold}>38</text>
              <text x="155" y="62" fontSize="11" fill="#94a3b8" textAnchor="middle">/ 50</text>
              <circle cx="145" cy="92" r="6" fill="#22c55e" />
              <circle cx="165" cy="92" r="6" fill="#f97316" />
            </g>

            {/* Operator */}
            <path d="M232 184v-42c0-24 18-36 42-36s42 12 42 36v42Z" fill="#0f766e" />
            <circle cx="274" cy="78" r="27" fill="#c98a5e" />
            <path d="M247 74c0-20 12-30 27-30s28 10 27 30Z" fill="#f59e0b" />
            <rect x="243" y="71" width="62" height="7" rx="3" fill="#d97706" />
            <circle cx="265" cy="86" r="3" fill="#1f1a17" />
            <circle cx="283" cy="86" r="3" fill="#1f1a17" />
            <path d="M265 95q9 7 18 0" fill="none" stroke="#7c2d12" strokeWidth="2.5" strokeLinecap="round" />

            {/* Route card with its barcode */}
            <g transform="translate(30,56)">
              <rect width="170" height="112" rx="10" fill="#ffffff" stroke="#94a3b8" />
              <text x="14" y="28" fontSize="14" fill="#475569" {...bold}>{t("card")}</text>
              <text x="14" y="52" fontSize="19" fill="#0f172a" {...bold}>RC-2291</text>
              <g fill="#0f172a">
                {[0, 7, 11, 20, 26, 31, 40, 44, 53, 60, 66, 75, 79, 88, 96, 101, 110, 116, 125, 132].map((x, i) => (
                  <rect key={x} x={14 + x} y="66" width={i % 3 === 0 ? 4 : 2} height="32" />
                ))}
              </g>
              <path d="M6 82h158" stroke="#dc2626" strokeWidth="2.5" />
            </g>
          </g>
        </g>

        <text x="582" y="433" textAnchor="end" fontSize="11" fill="#475569">{t("sample")}</text>
      </svg>
    </div>
  );
}
