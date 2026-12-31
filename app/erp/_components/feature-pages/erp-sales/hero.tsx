"use client";

import { useState } from "react";
import { ArrowRight, Check, ChevronRight, CircleCheck, Minus, Plus, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { hrefFor } from "../../../_data/products";
import { DemoButton } from "../../demo-buttons";

/** The sample vendor PO line. */
const ORDERED = 100;
const DOCS = ["po", "gate", "inward", "inspect", "debit"] as const;
const REFS = ["VPO-0042", "GIN-0207", "SI-0311", "SI-0311", "DN-0018"];

type Row = { label: string; value: string | number; carried?: boolean };

/**
 * Headline beside one delivery walked through the ERP's own documents: vendor PO, gate entry, store inward, inward
 * inspection and debit note. Field names, the excess-approval rule and the dispositions are the ERP's. Sample data.
 */
export function SalesHero() {
  const t = useTranslations("FeaturePage.sales");
  const ts = useTranslations("ProductShared");
  const name = useTranslations("Products")("precision.name");
  const dispositions = t.raw("desk.dispositions") as string[];
  const [at, setAt] = useState(0);
  const [gate, setGate] = useState(80);
  const [rejectedRaw, setRejected] = useState(5);
  const [disposition, setDisposition] = useState(0);
  const [raised, setRaised] = useState(false);

  const inward = Math.min(gate, ORDERED);
  const rejected = Math.min(rejectedRaw, inward);
  const accepted = inward - rejected;
  const f = (key: string) => t(`desk.fields.${key}`);
  const rows: Record<(typeof DOCS)[number], Row[]> = {
    po: [
      { label: f("vendor"), value: t("desk.supplier") },
      { label: f("item"), value: t("desk.item") },
      { label: f("ordered"), value: ORDERED },
      { label: f("status"), value: t("desk.approved") },
    ],
    gate: [
      { label: f("poNumber"), value: REFS[0], carried: true },
      { label: f("challan"), value: "CH-1187" },
      { label: f("ordered"), value: ORDERED, carried: true },
      { label: f("remaining"), value: Math.max(ORDERED - gate, 0) },
    ],
    inward: [
      { label: f("gateNo"), value: REFS[1], carried: true },
      { label: f("atGate"), value: gate, carried: true },
      { label: f("receive"), value: inward },
      { label: f("balance"), value: ORDERED - inward },
    ],
    inspect: [
      { label: f("inwardRef"), value: REFS[2], carried: true },
      { label: f("received"), value: inward, carried: true },
      { label: f("accepted"), value: accepted },
      { label: f("reason"), value: rejected ? t("desk.reason") : "—" },
    ],
    debit: [
      { label: f("inwardRef"), value: REFS[2], carried: true },
      { label: f("vendor"), value: t("desk.supplier"), carried: true },
      { label: f("rejected"), value: rejected, carried: true },
      { label: f("status"), value: raised ? t("desk.pending") : "—" },
    ],
  };
  const stepper = (label: string, value: number, max: number, set: (n: number) => void) => (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-orange-500 bg-orange-50 px-3 py-2">
      <span className="text-sm font-bold text-slate-900">{label}</span>
      <span className="flex items-center gap-1.5">
        {([-5, -1] as const).map((d) => (
          <button key={d} type="button" aria-label={`${label} ${d}`} onClick={() => set(Math.max(value + d, 0))} className="flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-surface px-1 text-xs font-bold text-slate-700 focus-visible:outline-2 focus-visible:outline-orange-500">
            {d === -1 ? <Minus className="size-4" aria-hidden="true" /> : d}
          </button>
        ))}
        <output className="w-12 text-center text-2xl font-extrabold text-slate-900 tabular-nums">{value}</output>
        {([1, 5] as const).map((d) => (
          <button key={d} type="button" aria-label={`${label} +${d}`} onClick={() => set(Math.min(value + d, max))} className="flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-surface px-1 text-xs font-bold text-slate-700 focus-visible:outline-2 focus-visible:outline-orange-500">
            {d === 1 ? <Plus className="size-4" aria-hidden="true" /> : `+${d}`}
          </button>
        ))}
      </span>
    </div>
  );
  const doc = DOCS[at];

  return (
    <section aria-labelledby="feature-heading" className="border-b border-slate-200 bg-gradient-to-b from-orange-50 via-surface to-sky-50">
      <div className="mx-auto max-w-7xl px-4 pt-3 pb-6 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500">
            <li>
              <Link href="/products" className="hover:text-brand hover:underline">
                {ts("breadcrumbProducts")}
              </Link>
            </li>
            <ChevronRight className="size-3" aria-hidden="true" />
            <li>
              <Link href={hrefFor("precision")} className="hover:text-brand hover:underline">
                {name}
              </Link>
            </li>
            <ChevronRight className="size-3" aria-hidden="true" />
            <li aria-current="page" className="text-slate-900">
              {t("name")}
            </li>
          </ol>
        </nav>

        <div className="mt-3 grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-accent-strong uppercase">{t("eyebrow")}</p>
            <h1 id="feature-heading" className="mt-3 text-3xl leading-tight font-extrabold tracking-tight text-brand sm:text-4xl">
              {t("titleHead")} <span className="text-accent-strong">{t("titleTail")}</span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{t("lead")}</p>
            <ul className="mt-3 space-y-1.5">
              {(t.raw("proof") as string[]).map((line) => (
                <li key={line} className="flex gap-2.5 text-sm font-semibold text-slate-700">
                  <CircleCheck className="size-5 shrink-0 text-brand" aria-hidden="true" /> {line}
                </li>
              ))}
            </ul>
            <DemoButton product={name} className="mt-4" />
          </div>

          <figure className="rounded-3xl border border-slate-200 bg-surface p-4 shadow-xl sm:p-5">
            <ol className="grid grid-cols-5">
              {DOCS.map((d, i) => (
                <li key={d} className="relative">
                  {i > 0 && <span className={`absolute top-3.5 right-1/2 h-0.5 w-full ${i <= at ? "bg-emerald-500" : "bg-slate-200"}`} aria-hidden="true" />}
                  <button type="button" aria-pressed={i === at} onClick={() => setAt(i)} className="relative z-10 flex w-full cursor-pointer flex-col items-center gap-1 rounded-lg focus-visible:outline-2 focus-visible:outline-orange-500">
                    <span className={`flex size-7 items-center justify-center rounded-full border-2 text-xs font-bold ${i < at ? "border-emerald-500 bg-emerald-500 text-white" : i === at ? "border-orange-500 bg-orange-50 text-slate-900" : "border-slate-300 bg-surface text-slate-500"}`}>
                      {i < at ? <Check className="size-4" aria-hidden="true" /> : i + 1}
                    </span>
                    <span className={`text-center text-[11px] leading-tight font-bold ${i === at ? "text-slate-900" : "text-slate-500"}`}>{t(`desk.docs.${d}`)}</span>
                  </button>
                </li>
              ))}
            </ol>

            <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-3" aria-live="polite">
              <p className="flex items-center justify-between gap-2 text-sm font-extrabold text-slate-900">
                <span>{t(`desk.docs.${doc}`)}</span>
                <span className="text-xs font-bold text-slate-500">{REFS[at]}</span>
              </p>
              <dl className="mt-2 grid grid-cols-2 gap-2">
                {rows[doc].map((r) => (
                  <div key={r.label} className="rounded-lg border border-slate-200 bg-surface px-2.5 py-1.5">
                    <dt className="flex justify-between gap-1 text-[11px] text-slate-500">
                      {r.label}
                      {r.carried && <span className="font-bold text-emerald-600">{t("desk.carried")}</span>}
                    </dt>
                    <dd className="text-sm font-extrabold text-slate-900 tabular-nums">{r.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-2 min-h-[5.75rem]">
                {doc === "po" && <p className="rounded-xl border border-dashed border-slate-300 px-3 py-2 text-xs leading-relaxed text-slate-600">{t("desk.poNote")}</p>}
                {doc === "gate" && (
                  <>
                    {stepper(f("gateQty"), gate, 120, setGate)}
                    <p className={`mt-1.5 text-xs font-semibold ${gate > ORDERED ? "text-red-600" : "text-slate-600"}`}>{gate > ORDERED ? t("desk.excess", { n: gate - ORDERED }) : t("desk.gateNote")}</p>
                  </>
                )}
                {doc === "inward" && <p className="rounded-xl border border-dashed border-slate-300 px-3 py-2 text-xs leading-relaxed text-slate-600">{gate > ORDERED ? t("desk.excess", { n: gate - ORDERED }) : t("desk.inwardNote")}</p>}
                {doc === "inspect" && (
                  <>
                    {stepper(f("rejected"), rejected, inward, setRejected)}
                    <p className="mt-1.5 text-xs font-semibold text-slate-600">{t("desk.inspectNote", { accepted, rejected, inward })}</p>
                  </>
                )}
                {doc === "debit" &&
                  (rejected ? (
                    <>
                      <div className="flex flex-wrap gap-1.5">
                        {dispositions.map((x, i) => (
                          <button key={x} type="button" aria-pressed={i === disposition} onClick={() => setDisposition(i)} className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-bold focus-visible:outline-2 focus-visible:outline-orange-500 ${i === disposition ? "border-orange-500 bg-orange-50 text-slate-900" : "border-slate-300 bg-surface text-slate-600"}`}>
                            {x}
                          </button>
                        ))}
                      </div>
                      <button type="button" onClick={() => setRaised(true)} disabled={raised} className="mt-2 cursor-pointer rounded-lg bg-brand-solid px-4 py-2 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-orange-500 disabled:cursor-default disabled:opacity-60">
                        {raised ? t("desk.pending") : t("desk.raise")}
                      </button>
                    </>
                  ) : (
                    <p className="rounded-xl border border-emerald-500 px-3 py-2 text-sm font-bold text-slate-900">{t("desk.clean", { accepted })}</p>
                  ))}
              </div>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  if (at < DOCS.length - 1) return setAt(at + 1);
                  setAt(0);
                  setRaised(false);
                }}
                className="flex cursor-pointer items-center gap-2 rounded-lg border-2 border-orange-500 px-4 py-1.5 text-sm font-bold text-slate-900 hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-orange-500"
              >
                {at < DOCS.length - 1 ? (
                  <>
                    {t("desk.next", { doc: t(`desk.docs.${DOCS[at + 1]}`) })} <ArrowRight className="size-4" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <RotateCcw className="size-4" aria-hidden="true" /> {t("desk.again")}
                  </>
                )}
              </button>
              <figcaption className="text-[11px] text-slate-500">{t("sample")}</figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
