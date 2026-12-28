import { useTranslations } from "next-intl";

/**
 * The picture beside Accounts and GST: one invoice raised in Synax, its voucher in Tally, and its IRN and e-way bill.
 * `active` (0–2, in the order of the list) lights that part up. Drawn in code, always in its light palette, words from
 * "ProductPage.precision.accounts.art"; the figures are made up and the picture says so.
 */
export function TallyGstArt({ active }: { active: number }) {
  const t = useTranslations("ProductPage.precision.accounts.art");
  const bold = { fontWeight: 700 } as const;
  const panel = (i: number, w: number, h: number) => (
    <rect width={w} height={h} rx="16" fill={i === active ? "#fff7ed" : "#ffffff"} stroke={i === active ? "#ea580c" : "#cbd5e1"} strokeWidth={i === active ? 4 : 1.5} />
  );
  const lift = (i: number) => ({ transform: i === active ? "translateY(-7px)" : "none" });

  return (
    <div className="keep-light-palette mx-auto aspect-[600/440] w-full max-w-md lg:max-w-[30rem] overflow-hidden rounded-3xl border border-sky-200 bg-[#e8f3fc] shadow-md">
      <svg viewBox="0 0 600 440" role="img" aria-label={t("alt")} className="block size-full">
        <rect width="600" height="440" fill="#e8f3fc" />

        {/* From Synax down to Tally and to the GST side */}
        <g fill="none" stroke="#f97316" strokeWidth="4" strokeDasharray="8 8">
          <path d="M155 196v36M445 196v36" />
        </g>

        {/* In Synax: order to invoice */}
        <g transform="translate(18,20)">
          <g className="transition-transform duration-500" style={lift(0)}>
            {panel(0, 564, 176)}
            <text x="20" y="34" fontSize="18" fill="#1e3a8a" {...bold}>{t("synax")}</text>
            {[t("order"), t("dispatch")].map((label, i) => (
              <g key={label} transform={`translate(${20 + i * 150},64)`}>
                <rect width="116" height="72" rx="10" fill="#e0f2fe" />
                <circle cx="58" cy="26" r="11" fill="#1e3a8a" />
                <path d="M52 26l4 4 8-8" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                <text x="58" y="58" fontSize="14" fill="#0f172a" textAnchor="middle" {...bold}>{label}</text>
                <path d="M122 36h22M138 30l8 6-8 6" fill="none" stroke="#64748b" strokeWidth="2.5" />
              </g>
            ))}
            <g transform="translate(320,22)">
              <rect width="224" height="134" rx="10" fill="#ffffff" stroke="#94a3b8" />
              <text x="16" y="28" fontSize="14" fill="#475569" {...bold}>{t("invoice")}</text>
              <text x="208" y="28" fontSize="14" fill="#0f172a" textAnchor="end" {...bold}>INV-2201</text>
              <path d="M16 40h192" stroke="#e2e8f0" strokeWidth="2" />
              <text x="16" y="66" fontSize="14" fill="#475569">{t("taxable")}</text>
              <text x="208" y="66" fontSize="14" fill="#0f172a" textAnchor="end">₹1,00,000</text>
              <text x="16" y="90" fontSize="14" fill="#475569">GST 18%</text>
              <text x="208" y="90" fontSize="14" fill="#0f172a" textAnchor="end">₹18,000</text>
              <rect x="10" y="100" width="204" height="26" rx="6" fill="#1e3a8a" />
              <text x="20" y="118" fontSize="14" fill="#ffffff" {...bold}>{t("total")}</text>
              <text x="204" y="118" fontSize="15" fill="#ffffff" textAnchor="end" {...bold}>₹1,18,000</text>
            </g>
          </g>
        </g>

        {/* In Tally: the voucher in your books */}
        <g transform="translate(18,236)">
          <g className="transition-transform duration-500" style={lift(1)}>
            {panel(1, 274, 174)}
            <text x="20" y="34" fontSize="18" fill="#9a3412" {...bold}>{t("tally")}</text>
            <text x="20" y="62" fontSize="13" fill="#475569" {...bold}>{t("voucher")}</text>
            {(
              [
                [t("party"), "₹1,18,000"],
                [t("sales"), "₹1,00,000"],
                ["GST", "₹18,000"],
              ] as const
            ).map(([name, value], i) => (
              <g key={name} transform={`translate(20,${74 + i * 31})`}>
                <rect width="234" height="26" rx="6" fill="#f1f5f9" />
                <text x="10" y="18" fontSize="13" fill="#0f172a">{name}</text>
                <text x="224" y="18" fontSize="13" fill="#0f172a" textAnchor="end" {...bold}>{value}</text>
              </g>
            ))}
          </g>
        </g>

        {/* E-invoice and e-way bill */}
        <g transform="translate(308,236)">
          <g className="transition-transform duration-500" style={lift(2)}>
            {panel(2, 274, 174)}
            <text x="20" y="34" fontSize="18" fill="#14532d" {...bold}>{t("einv")}</text>
            {[t("irn"), t("eway")].map((label, i) => (
              <g key={label} transform={`translate(20,${50 + i * 34})`}>
                <rect width="234" height="28" rx="8" fill="#dcfce7" />
                <circle cx="16" cy="14" r="9" fill="#15803d" />
                <path d="M11 14l4 4 7-7" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
                <text x="34" y="19" fontSize="13" fill="#14532d" {...bold}>{label}</text>
              </g>
            ))}
            {/* Lorry on the road */}
            <g transform="translate(92,124)">
              <rect width="58" height="30" rx="4" fill="#1e3a8a" />
              <path d="M60 8h18l12 12v10H60Z" fill="#f97316" />
              <circle cx="16" cy="32" r="7" fill="#0f172a" />
              <circle cx="72" cy="32" r="7" fill="#0f172a" />
              <path d="M-34 14h24M-24 24h14" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        </g>

        <text x="582" y="433" textAnchor="end" fontSize="11" fill="#475569">{t("sample")}</text>
      </svg>
    </div>
  );
}
