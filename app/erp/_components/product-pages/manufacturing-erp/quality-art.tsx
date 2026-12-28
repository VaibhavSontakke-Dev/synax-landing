import { useTranslations } from "next-intl";

/** Stations of the flow: the four checks a good part passes, then NCR and CAPA for a rejected one. */
const AT = [
  [100, 105],
  [300, 105],
  [500, 105],
  [500, 258],
  [100, 258],
];

/**
 * The picture beside the five quality steps: a flow. A good part moves through the checks to dispatch; a rejected one
 * drops to NCR and CAPA. `active` (0–4) is how far it has got. The bar below shows what the part's file has just
 * received. Drawn in code, always in its light palette, words from "ProductPage.precision.quality.art".
 */
export function QualityArt({ active }: { active: number }) {
  const t = useTranslations("ProductPage.precision.quality.art");
  const mid = { textAnchor: "middle", fontWeight: 700 } as const;
  const rejected = active === 4;
  const good = (i: number) => !rejected && i <= active;
  const icons = [
    // Carton received
    <path key="in" d="M-18-8l18-9 18 9v20l-18 9-18-9ZM-18-8l18 9 18-9M0 1v20" />,
    // Gauge
    <path key="gauge" d="M-20 12a20 20 0 0 1 40 0ZM0 12l10-14M-14 4l4 3M14 4l-4 3M0-8v5" />,
    // Magnifier
    <path key="look" d="M-4-16a14 14 0 1 0 .1 0M6 8l13 13M-10-2l5 5 9-9" />,
    // Certificate
    <path key="cert" d="M-16-19h32v26h-32ZM-9-11h18M-9-3h18M-6 7v13l6-5 6 5V7" />,
    // Warning
    <path key="ncr" d="M0-18l20 34h-40ZM0-5v9M0 10v.5" />,
  ];
  const line = (on: boolean, d: string) => (
    <path d={d} fill="none" stroke={on ? "#15803d" : "#c4b5fd"} strokeWidth={on ? 6 : 4} strokeLinecap="round" strokeDasharray={on ? undefined : "8 9"} />
  );

  return (
    <div className="keep-light-palette mx-auto aspect-[600/440] w-full max-w-md overflow-hidden rounded-3xl border border-violet-200 bg-[#f5f3ff] shadow-md lg:max-w-[30rem]">
      <svg viewBox="0 0 600 440" role="img" aria-label={t("alt")} className="block size-full">
        <rect width="600" height="440" fill="#f5f3ff" />

        {/* The way a good part goes */}
        {line(good(1), "M146 105h108")}
        {line(good(2), "M346 105h108")}
        {line(good(3), "M500 151v61")}
        {line(good(3), "M454 258h-106")}

        {/* The way a rejected part goes */}
        <g fill="none" stroke={rejected ? "#dc2626" : "#fca5a5"} strokeWidth={rejected ? 5 : 2.5} strokeDasharray="7 8" strokeLinecap="round">
          <path d="M100 151v61M300 151v30H100M472 142L440 181H100" />
        </g>
        <text x="200" y="204" fontSize="14" fill="#b91c1c" {...mid}>{t("rejected")}</text>

        {AT.map(([x, y], i) => {
          const bad = i === 4;
          const lit = i === active;
          const done = bad ? rejected : good(i);
          const colour = bad ? "#dc2626" : "#15803d";
          return (
            <g key={i} transform={`translate(${x},${y})`}>
              {lit ? <circle r="52" fill={colour} opacity="0.16" className="motion-safe:animate-pulse" /> : null}
              <circle r="42" fill={done ? colour : "#ffffff"} stroke={done ? colour : "#a78bfa"} strokeWidth="3" className="transition-colors duration-500" />
              <g fill="none" stroke={done ? "#ffffff" : "#6d28d9"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                {icons[i]}
              </g>
              <text y={y < 200 ? -60 : 70} fontSize="14" fill={lit ? colour : "#334155"} {...mid}>{t(`r${i + 1}`)}</text>
            </g>
          );
        })}

        {/* Dispatch: reached once the certificate is issued */}
        <g transform="translate(300,258)">
          <circle r="42" fill={good(3) ? "#15803d" : "#ffffff"} stroke={good(3) ? "#15803d" : "#a78bfa"} strokeWidth="3" />
          <g fill="none" stroke={good(3) ? "#ffffff" : "#6d28d9"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-22-10h26v20h-26ZM4-2h10l8 8v4H4M-14 11a4 4 0 1 0 .1 0M13 11a4 4 0 1 0 .1 0" />
          </g>
          <text y="70" fontSize="14" fill="#334155" {...mid}>{t("dispatch")}</text>
        </g>

        {/* What the part's file has just received */}
        <g transform="translate(24,354)">
          <rect width="552" height="60" rx="12" fill="#ffffff" stroke="#c4b5fd" strokeWidth="1.5" />
          <text x="18" y="26" fontSize="13" fill="#6d28d9" {...{ fontWeight: 700 }}>{t("file")}</text>
          <text x="18" y="47" fontSize="15" fill="#0f172a">{t(`d${active + 1}`)}</text>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={430 + i * 28} y="20" width="20" height="20" rx="5" fill={rejected ? "#fecaca" : i <= active ? "#15803d" : "#e2e8f0"} />
          ))}
        </g>

        <text x="576" y="431" textAnchor="end" fontSize="11" fill="#475569">{t("sample")}</text>
      </svg>
    </div>
  );
}
