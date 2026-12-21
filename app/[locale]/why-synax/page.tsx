import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { ArrowRight, BadgeIndianRupee, Check, Cpu, FileCheck2, Layers, PackageCheck, Receipt, Sparkles, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import { BENCHMARK } from "../../erp/_data/benchmark";
import { industryHref } from "../../erp/_data/industries";
import { LIVE_CLIENTS, LIVE_FAQ } from "../../erp/_data/live";
import { TONE } from "../../erp/_components/route-tone";
import { Block, CtaBand, Faq } from "../../erp/_components/site-page";
import { WhyHero } from "../../erp/_components/why-hero";
import { Reveal } from "../../erp/_components/reveal";
import { SectionTag } from "../../erp/_components/section-tag";
import { JumpBar } from "../../erp/_components/jump-bar";
import { ModuleIcon } from "../../erp/_components/icons";
import { localizedAlternates } from "@/i18n/seo";
import { slug } from "@/i18n/slug";
import type { Locale } from "@/i18n/routing";

/** Questions about the platform as a whole, in this order. The questions that belong to one service page stay on that page. */
const WHY_FAQ_ORDER = [
  "What does Synax cover?",
  "Can the AI change our data on its own?",
  "Do we have to move our accounts out of Tally?",
  "Does Synax generate e-invoices and e-way bills?",
  "Which machines can Synax connect to?",
  "Is Synax free for small manufacturers?",
  "How long does onboarding take?",
];
const WHY_FAQ = WHY_FAQ_ORDER.map((q) => LIVE_FAQ.find((f) => f.q === q)).filter((f): f is (typeof LIVE_FAQ)[number] => Boolean(f));

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("Meta.why");
  return {
    title: t("title"),
    description: t("description"),
    alternates: localizedAlternates("/why-synax", locale),
    openGraph: { title: t("ogTitle"), description: t("ogDescription"), type: "website" },
  };
}

/** Benchmark row icon -> the module icon set used elsewhere on the site. */
const ROW_ICON = { cpu: "machine", filecheck: "badge", clock: "device", sparkles: "bolt", receipt: "box" } as const;

/** Why choose Synax: six reasons (messages "Why.choose.<id>"). */
const CHOOSE: { id: string; icon: LucideIcon; tone: keyof typeof TONE }[] = [
  { id: "workspace", icon: Layers, tone: "navy" },
  { id: "compliance", icon: Receipt, tone: "emerald" },
  { id: "jobwork", icon: PackageCheck, tone: "orange" },
  { id: "machines", icon: Cpu, tone: "navy" },
  { id: "ai", icon: Sparkles, tone: "orange" },
  { id: "price", icon: BadgeIndianRupee, tone: "emerald" },
];

/**
 * Synax compared with SAP and other global ERP suites (messages "Why.vs.rows.<id>"). The suite column describes
 * typical large-suite setups, never a specific product edition (see "Why.vs.note").
 */
const VS_ROWS = ["fit", "start", "cost", "gst", "tally", "material", "machines", "people", "ai"] as const;

/** What generic ERPs leave out, by industry (messages "Why.gaps.<id>"), each linking to its page. */
const GAPS: { id: string; href: string }[] = [
  { id: "precision", href: industryHref("precision-cnc-machining") },
  { id: "rubber", href: industryHref("rubber-polymer-moulding") },
  { id: "aerospace", href: industryHref("aerospace-defence") },
  { id: "energy", href: industryHref("oil-gas-energy") },
  { id: "machinery", href: industryHref("industrial-machinery-equipment") },
  { id: "services", href: industryHref("it-services-staffing") },
];

/** Facts on the hero card (all from the live portal; see _data/live.ts). Words: messages "Why.proof.<id>". */
const PROOF: { id: "free" | "tally" | "gst" | "qms"; icon: LucideIcon; accent?: boolean }[] = [
  { id: "free", icon: BadgeIndianRupee, accent: true },
  { id: "tally", icon: Receipt },
  { id: "gst", icon: FileCheck2 },
  { id: "qms", icon: Check },
];

const JUMP_IDS = ["why", "vs", "industries", "compare", "pricing", "faq"] as const;

/**
 * /why-synax — the hero, then only the case for Synax: why choose it (six reasons), how it compares with SAP and
 * other global ERP suites, what generic ERPs leave out in each industry we serve, the benchmark against legacy suites
 * and point tools, pricing (free under 50 employees), FAQ and heritage. Every word comes from messages/*.json ("Why",
 * "Live", "Benchmark", "Comparison", "Faq", "Home").
 */
export default function WhySynaxPage() {
  const t = useTranslations("Why");
  const live = useTranslations("Live");
  const bm = useTranslations("Benchmark");
  const tc = useTranslations("Comparison");
  const tf = useTranslations("Faq");
  const home = useTranslations("Home");

  const legacy = tc("timeline.legacy.name");
  const point = tc("timeline.point.name");

  const proof = PROOF.map((p) => ({ icon: p.icon, accent: p.accent, value: t(`proof.${p.id}.value`), label: t(`proof.${p.id}.label`) }));
  const jump = JUMP_IDS.map((id) => ({ id, label: t(`jump.${id}`) }));

  return (
    <main>
      <WhyHero proof={proof} />

      {/* Jump bar: the current section is navy */}
      <JumpBar items={jump} />

      {/* Why choose Synax: six reasons */}
      <section id="why" aria-labelledby="why-heading" className="scroll-mt-32 border-b border-sky-200 bg-sky-50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="mx-auto mb-8 max-w-2xl space-y-3 text-center">
            <SectionTag>{t("choose.tag")}</SectionTag>
            <h2 id="why-heading" className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t("choose.title")}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{t("choose.lead")}</p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CHOOSE.map((c, i) => {
              const tone = TONE[c.tone];
              const Icon = c.icon;
              return (
                <Reveal key={c.id} as="li" delay={i * 60} className="flex">
                  <article
                    aria-labelledby={`choose-${c.id}`}
                    className={`flex w-full flex-col rounded-2xl border border-t-4 border-slate-200 bg-surface p-5 shadow-sm transition-shadow hover:shadow-md ${tone.bar}`}
                  >
                    <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl border ${tone.tile}`}>
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 id={`choose-${c.id}`} className="mt-4 text-base leading-snug font-bold text-slate-900">
                      {t(`choose.${c.id}.title`)}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">{t(`choose.${c.id}.copy`)}</p>
                  </article>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Synax compared with SAP and other global ERP suites */}
      <Block id="vs" tag={t("vs.tag")} title={t("vs.title")} lead={t("vs.lead")} tone="white">
        <div className="hidden overflow-hidden rounded-2xl border border-slate-200 md:block">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">{t("vs.caption")}</caption>
            <thead>
              <tr className="bg-slate-50 text-xs font-bold text-slate-600">
                <th scope="col" className="w-[24%] px-5 py-3.5">{t("vs.topic")}</th>
                <th scope="col" className="bg-brand-solid px-5 py-3.5 text-white">Synax</th>
                <th scope="col" className="px-5 py-3.5">{t("vs.suite")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {VS_ROWS.map((r) => (
                <tr key={r}>
                  <th scope="row" className="px-5 py-4 font-bold text-slate-900">{t(`vs.rows.${r}.topic`)}</th>
                  <td className="bg-sky-50 px-5 py-4 font-semibold text-slate-900">
                    <span className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                      {t(`vs.rows.${r}.synax`)}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{t(`vs.rows.${r}.suite`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-4 md:hidden">
          {VS_ROWS.map((r) => (
            <li key={r} className="rounded-2xl border border-slate-200 bg-surface p-4 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900">{t(`vs.rows.${r}.topic`)}</h3>
              <p className="mt-2 flex gap-2 rounded-lg bg-sky-50 p-2.5 text-sm font-semibold text-slate-900">
                <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  <span className="sr-only">Synax: </span>
                  {t(`vs.rows.${r}.synax`)}
                </span>
              </p>
              <p className="mt-2 text-sm text-slate-600">
                <span className="font-semibold">{t("vs.suite")}:</span> {t(`vs.rows.${r}.suite`)}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-xs text-slate-500">{t("vs.note")}</p>
      </Block>

      {/* What generic ERPs leave out, by industry */}
      <section id="industries" aria-labelledby="industries-heading" className="scroll-mt-32 border-y border-sky-200 bg-sky-50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="mx-auto mb-8 max-w-2xl space-y-3 text-center">
            <SectionTag>{t("gaps.tag")}</SectionTag>
            <h2 id="industries-heading" className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t("gaps.title")}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{t("gaps.lead")}</p>
          </div>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {GAPS.map((g, i) => (
              <Reveal key={g.id} as="li" delay={i * 60} className="flex">
                <article
                  aria-labelledby={`gap-${g.id}`}
                  className="flex w-full flex-col rounded-2xl border border-slate-200 bg-surface p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <h3 id={`gap-${g.id}`} className="text-base font-bold text-slate-900">
                    {t(`gaps.${g.id}.name`)}
                  </h3>
                  <p className="mt-3 flex gap-2 text-[13px] leading-snug text-slate-600">
                    <X className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden="true" />
                    <span>
                      <span className="font-semibold text-slate-700">{t("gaps.gapLabel")}</span> {t(`gaps.${g.id}.gap`)}
                    </span>
                  </p>
                  <p className="mt-2.5 flex flex-1 gap-2 rounded-xl border border-orange-200 bg-orange-50/70 px-3 py-2.5 text-[13px] leading-snug text-slate-800">
                    <Check className="mt-0.5 size-4 shrink-0 text-orange-500" aria-hidden="true" />
                    <span>
                      <span className="font-semibold">{t("gaps.coverLabel")}</span> {t(`gaps.${g.id}.cover`)}
                    </span>
                  </p>
                  <Link href={g.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
                    {t("gaps.more")} <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Comparison */}
      <Block id="compare" tag={t("compare.tag")} title={t("compare.title")} lead={t("compare.lead")} tone="white">
        <div className="hidden overflow-hidden rounded-2xl border border-slate-200 md:block">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">{t("compare.caption")}</caption>
            <thead>
              <tr className="bg-slate-50 text-xs font-bold text-slate-600">
                <th scope="col" className="px-5 py-3.5">{t("compare.capability")}</th>
                <th scope="col" className="bg-brand-solid px-5 py-3.5 text-white">Synax</th>
                <th scope="col" className="px-5 py-3.5">{legacy}</th>
                <th scope="col" className="px-5 py-3.5">{point}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {BENCHMARK.map((r) => (
                <tr key={r.icon}>
                  <th scope="row" className="px-5 py-4 font-bold text-slate-900">
                    <span className="flex items-center gap-2.5">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-sky-100 text-brand">
                        <ModuleIcon name={ROW_ICON[r.icon]} className="size-4" />
                      </span>
                      {bm(`${r.icon}.title`)}
                    </span>
                  </th>
                  <td className="bg-sky-50 px-5 py-4 font-semibold text-slate-900">
                    <span className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                      {bm(`${r.icon}.synax`)}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    <span className="flex gap-2">
                      <X className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden="true" />
                      {bm(`${r.icon}.legacy`)}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    <span className="flex gap-2">
                      <X className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden="true" />
                      {bm(`${r.icon}.point`)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="space-y-4 md:hidden">
          {BENCHMARK.map((r) => (
            <li key={r.icon} className="rounded-2xl border border-slate-200 bg-surface p-4 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900">{bm(`${r.icon}.title`)}</h3>
              <p className="mt-2 flex gap-2 rounded-lg bg-sky-50 p-2.5 text-sm font-semibold text-slate-900">
                <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  <span className="sr-only">{tc("synaxSr")}</span>
                  {bm(`${r.icon}.synax`)}
                </span>
              </p>
              <p className="mt-2 flex gap-2 text-sm text-slate-600">
                <X className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>
                  <span className="font-semibold">{legacy}:</span> {bm(`${r.icon}.legacy`)}
                </span>
              </p>
              <p className="mt-1.5 flex gap-2 text-sm text-slate-600">
                <X className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>
                  <span className="font-semibold">{point}:</span> {bm(`${r.icon}.point`)}
                </span>
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-xs text-slate-500">{t("compare.note")}</p>
      </Block>

      {/* Pricing */}
      <section id="pricing" aria-labelledby="pricing-heading" className="scroll-mt-32 border-y border-sky-200 bg-sky-50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <SectionTag>{t("pricing.tag")}</SectionTag>
            <h2 id="pricing-heading" className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {live("pricing.headline")}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{live("pricing.copy")}</p>
            <div className="pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-md bg-orange-300 px-5 py-2.5 text-sm font-semibold text-orange-950 transition-colors hover:bg-orange-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
              >
                {t("pricing.cta")} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <Block id="faq" tag={t("faq.tag")} title={t("faq.title")} lead={t("faq.lead")}>
        <Faq items={WHY_FAQ.map((f) => ({ q: tf(`${slug(f.q)}.q`), a: tf(`${slug(f.q)}.a`) }))} />
      </Block>

      {/* Heritage */}
      <Block id="heritage" tag={home("heritage.tag")} title={home("heritage.title")} lead={t("heritage.lead")} tone="white">
        <ul className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4" aria-label={home("clients.tag")}>
          {LIVE_CLIENTS.slice(1).map((name) => (
            <li key={name} className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-center text-sm font-bold text-slate-900 shadow-sm">
              {name}
            </li>
          ))}
        </ul>
      </Block>

      <CtaBand tone="light" tourTitle="Why Synax" title={t("cta.title")} text={t("cta.text")} />
    </main>
  );
}
