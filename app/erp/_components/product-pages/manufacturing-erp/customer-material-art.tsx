import { useTranslations } from "next-intl";

/** Received, issued, consumed, returned, scrapped: 120 pieces in, and what is still with you after each step. */
const QTY = [120, 100, 96, 20, 4];
const BALANCE = [120, 120, 24, 4, 0];
/** Station positions: three along the top, then back along the bottom. */
const AT = [
  [18, 20],
  [215, 20],
  [412, 20],
  [412, 278],
  [215, 278],
];

/**
 * The picture beside the five-step ledger: one customer's material going round, with the balance in the middle.
 * `active` (0–4) lights that step up. Drawn in code, always in its light palette, words from
 * "ProductPage.precision.material.art"; the quantities are made up and the picture says so.
 */
export function CustomerMaterialArt({ active }: { active: number }) {
  const t = useTranslations("ProductPage.precision.material.art");
  const mid = { textAnchor: "middle", fontWeight: 700 } as const;
  const icons = [
    // Lorry bringing the material in
    <path key="in" d="M-30-14h36v26h-36ZM6-4h14l10 10v6H6ZM-22 18a5 5 0 1 0 .1 0M18 18a5 5 0 1 0 .1 0" />,
    // Issue slip
    <path key="issue" d="M-18-20h28l10 10v34h-38ZM-10-2h20M-10 8h20M-10-12h12" />,
    // Machine
    <path key="use" d="M-26-18h52v40h-52ZM-16-10h24v20h-24ZM16-8v4M16 4v4M-4-10v12" />,
    // Return arrow to the customer
    <path key="back" d="M-20-4h28a14 14 0 0 1 0 28h-14M-20-4l10-10M-20-4l10 10" />,
    // Scrap bin
    <path key="scrap" d="M-20-12h40M-8-12v-8h16v8M-16-12l3 34h26l3-34M-5-4v18M5-4v18" />,
  ];

  return (
    <div className="keep-light-palette mx-auto aspect-[600/440] w-full max-w-md lg:max-w-[30rem] overflow-hidden rounded-3xl border border-emerald-200 bg-[#ecfdf5] shadow-md">
      <svg viewBox="0 0 600 440" role="img" aria-label={t("alt")} className="block size-full">
        <rect width="600" height="440" fill="#ecfdf5" />

        {/* The way round */}
        <g fill="none" stroke="#6ee7b7" strokeWidth="4" strokeDasharray="8 8">
          <path d="M188 90h27M385 90h27M497 162v116M412 348h-27" />
        </g>

        {/* What is still with you */}
        <g transform="translate(105,180)">
          <rect width="300" height="80" rx="16" fill="#064e3b" />
          <text x="20" y="30" fontSize="14" fill="#a7f3d0" fontWeight="700">{t("id")}</text>
          <text x="20" y="58" fontSize="17" fill="#ffffff" fontWeight="700">{t("balance")}</text>
          <text x="280" y="55" fontSize="34" fill="#ffffff" textAnchor="end" fontWeight="800">{BALANCE[active]}</text>
        </g>

        {AT.map(([x, y], i) => {
          const lit = i === active;
          return (
            <g key={i} transform={`translate(${x},${y})`}>
              <g className="transition-transform duration-500" style={{ transform: lit ? "translateY(-7px)" : "none" }}>
                <rect width="170" height="142" rx="16" fill={lit ? "#d1fae5" : "#ffffff"} stroke={lit ? "#047857" : "#a7f3d0"} strokeWidth={lit ? 4 : 1.5} />
                <g transform="translate(85,38)" fill="none" stroke="#047857" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  {icons[i]}
                </g>
                <text x="85" y="88" fontSize="15" fill="#334155" {...mid}>{t(`s${i + 1}`)}</text>
                <text x="85" y="122" fontSize="28" fill="#064e3b" {...mid}>{QTY[i]}</text>
              </g>
            </g>
          );
        })}

        <text x="18" y="425" fontSize="11" fill="#475569">{t("sample")}</text>
      </svg>
    </div>
  );
}
