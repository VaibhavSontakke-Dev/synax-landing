import { useTranslations } from "next-intl";

/**
 * The picture beside the four problems: someone preparing for Monday's audit, with one station per problem around them.
 * `active` (0–3, in the order of the list) lights that station up. Drawn in code like the hero pictures, always in its
 * light palette, words from "ProductPage.precision.problems.art".
 */
export function ProblemArt({ active }: { active: number }) {
  const t = useTranslations("ProductPage.precision.problems.art");
  const mid = { textAnchor: "middle", fontWeight: 700 } as const;

  const drawings = [
    // Customer material: a spreadsheet on the side
    <g key="sheet">
      <rect x="44" y="18" width="112" height="76" rx="7" fill="#0f172a" />
      <rect x="50" y="24" width="100" height="64" rx="3" fill="#ffffff" />
      <rect x="50" y="24" width="100" height="14" fill="#15803d" />
      <path d="M50 54h100M50 71h100M83 38v50M117 38v50" stroke="#cbd5e1" />
      <rect x="84" y="55" width="32" height="15" fill="#fecaca" />
      <path d="M32 106h136l-12-12H44Z" fill="#94a3b8" />
    </g>,
    // Counts keyed in by hand: a clipboard of tally marks
    <g key="tally">
      <rect x="58" y="16" width="84" height="94" rx="8" fill="#b45309" />
      <rect x="65" y="28" width="70" height="76" rx="3" fill="#ffffff" />
      <rect x="84" y="11" width="32" height="12" rx="4" fill="#475569" />
      <g stroke="#1e3a8a" strokeWidth="3" strokeLinecap="round">
        <path d="M74 40v18M82 40v18M90 40v18M98 40v18M70 54l34-10" />
        <path d="M74 70v18M82 70v18M90 70v18" />
      </g>
      <text x="118" y="86" fontSize="26" fill="#c2410c" {...mid}>?</text>
    </g>,
    // Mix weights written by hand: a weighing scale
    <g key="scale">
      <path d="M50 108h100l-10-38H60Z" fill="#334155" />
      <rect x="76" y="80" width="48" height="18" rx="3" fill="#bbf7d0" />
      <text x="100" y="94" fontSize="14" fill="#14532d" {...mid}>12.4</text>
      <rect x="92" y="58" width="16" height="14" fill="#64748b" />
      <rect x="46" y="50" width="108" height="10" rx="5" fill="#94a3b8" />
      <path d="M62 50q8-30 38-30t38 30Z" fill="#1f2937" />
    </g>,
    // Dispatch paperwork: cartons waiting on papers
    <g key="dispatch">
      <rect x="42" y="52" width="72" height="56" rx="4" fill="#d9a066" />
      <path d="M42 70h72M78 52v18" stroke="#92602f" strokeWidth="3" />
      <g fill="#ffffff" stroke="#64748b">
        <rect x="108" y="30" width="52" height="68" rx="3" transform="rotate(8 134 64)" />
        <rect x="100" y="36" width="52" height="68" rx="3" />
      </g>
      <path d="M108 50h36M108 62h36M108 74h24" stroke="#94a3b8" strokeWidth="3" />
    </g>,
  ];
  // Station positions, in the order of the list.
  const at = [
    [14, 22],
    [386, 22],
    [14, 262],
    [386, 262],
  ];

  return (
    <div className="keep-light-palette mx-auto aspect-[600/440] w-full max-w-md lg:max-w-[30rem] overflow-hidden rounded-3xl border border-orange-200 bg-[#fff7ed] shadow-md">
      <svg viewBox="0 0 600 440" role="img" aria-label={t("alt")} className="block size-full">
        <rect width="600" height="440" fill="#fff7ed" />

        {/* A dashed link from the person to each station */}
        {at.map(([x, y], i) => (
          <path
            key={i}
            d={`M300 220L${x + 100} ${y + 78}`}
            stroke={i === active ? "#ea580c" : "#e7cfb0"}
            strokeWidth={i === active ? 4 : 2}
            strokeDasharray="7 7"
          />
        ))}

        {/* Monday's audit */}
        <g transform="translate(251,20)">
          <rect width="98" height="84" rx="10" fill="#ffffff" stroke="#cbd5e1" />
          <path d="M0 10a10 10 0 0 1 10-10h78a10 10 0 0 1 10 10v18H0Z" fill="#c2410c" />
          <text x="49" y="20" fontSize="14" fill="#ffffff" {...mid}>{t("day")}</text>
          <text x="49" y="62" fontSize="21" fill="#1e3a8a" {...mid}>{t("audit")}</text>
        </g>

        {/* The person looking for the file */}
        <g>
          <circle cx="300" cy="220" r="82" fill="#ffedd5" />
          <path d="M250 290v-32c0-28 21-42 50-42s50 14 50 42v32Z" fill="#1e3a8a" />
          <path d="M286 217l14 26 14-26Z" fill="#ffffff" />
          <circle cx="300" cy="182" r="34" fill="#c98a5e" />
          <path d="M266 178c0-26 16-38 36-38s34 14 33 38c-10-4-18-12-22-20-9 12-26 19-47 20Z" fill="#1f1a17" />
          <circle cx="288" cy="186" r="4" fill="#1f1a17" />
          <circle cx="312" cy="186" r="4" fill="#1f1a17" />
          <path d="M280 173l14 4M320 173l-14 4" stroke="#1f1a17" strokeWidth="3" strokeLinecap="round" />
          <path d="M290 205q10-7 20 0" fill="none" stroke="#7c2d12" strokeWidth="3" strokeLinecap="round" />
          <text x="352" y="162" fontSize="34" fill="#c2410c" fontWeight="800">?</text>
        </g>

        {at.map(([x, y], i) => (
          <g key={i} transform={`translate(${x},${y})`}>
            <g className="transition-transform duration-500" style={{ transform: i === active ? "translateY(-7px)" : "none" }}>
              <rect width="200" height="156" rx="16" fill={i === active ? "#ffedd5" : "#ffffff"} stroke={i === active ? "#ea580c" : "#e2d3bf"} strokeWidth={i === active ? 4 : 1.5} />
              {drawings[i]}
              <text x="100" y="138" fontSize="17" fill={i === active ? "#9a3412" : "#334155"} {...mid}>{t(`l${i + 1}`)}</text>
            </g>
          </g>
        ))}

        <text x="300" y="430" textAnchor="middle" fontSize="11" fill="#7c5a36">{t("sample")}</text>
      </svg>
    </div>
  );
}
