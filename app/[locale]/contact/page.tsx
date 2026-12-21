import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { Globe, Headset, Mail, MapPin, MessagesSquare, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import { Block, CtaBand, PageHero } from "../../erp/_components/site-page";
import { DemoButton } from "../../erp/_components/demo-buttons";
import { Reveal } from "../../erp/_components/reveal";
import { localizedAlternates } from "@/i18n/seo";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("Meta.contact");
  return {
    title: t("title"),
    description: t("description"),
    alternates: localizedAlternates("/contact", locale),
    openGraph: { title: t("ogTitle"), description: t("ogDescription"), type: "website" },
  };
}

/*
 * Every contact detail here is already published elsewhere on the site: the address and website in the footer, the
 * email in the Privacy Policy and Terms, the in-app help desk in the Terms (section 11), the 30-day reply to a rights
 * request in the Privacy Policy (section 10). No phone number, opening hours or reply-time promise is invented.
 * The demo form itself is the shared modal (`DemoButton`), which posts to /api/demo-request.
 */
const EMAIL = "info@senwellexports.com";
const WEBSITE = "https://synax.senwellgroup.com";

const WAYS: { id: "sales" | "support" | "privacy"; Icon: LucideIcon }[] = [
  { id: "sales", Icon: MessagesSquare },
  { id: "support", Icon: Headset },
  { id: "privacy", Icon: ShieldCheck },
];

const TILE = "border-slate-300 bg-slate-100 text-brand";

/** /contact — hero with the details card, four ways to reach us, where we are, closing band. */
export default function ContactPage() {
  const t = useTranslations("Contact");
  const nav = useTranslations("Nav");
  const footer = useTranslations("Footer");
  const sh = useTranslations("Shared");

  return (
    <main>
      <PageHero
        crumbs={[{ label: t("hero.tag") }]}
        tag={t("hero.tag")}
        title={t("hero.title")}
        lead={t("hero.lead")}
        tourTitle="Synax Platform Overview"
        aside={
          <div className="rounded-2xl border border-sky-200 bg-surface p-6 shadow-lg">
            <p className="text-[11px] font-bold tracking-[0.14em] text-accent uppercase">{t("card.title")}</p>
            <dl className="mt-4 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl border ${TILE}`}>
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-semibold text-slate-500">{t("card.email")}</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    <a href={`mailto:${EMAIL}`} className="break-all text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">
                      {EMAIL}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl border ${TILE}`}>
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-semibold text-slate-500">{t("card.address")}</dt>
                  <dd className="mt-0.5 leading-relaxed text-slate-800">
                    <address className="not-italic">
                      <span className="font-semibold text-slate-900">Senwell Group Private Limited</span>
                      <br />
                      {t("address")}
                    </address>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl border ${TILE}`}>
                  <Globe className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-semibold text-slate-500">{t("card.website")}</dt>
                  <dd className="mt-0.5 font-semibold">
                    <a
                      href={WEBSITE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                    >
                      synax.senwellgroup.com
                      <span className="sr-only"> {sh("opensNewTab")}</span>
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        }
      />

      <Block id="ways" tag={t("ways.tag")} title={t("ways.title")} lead={t("ways.lead")}>
        <ul className="grid gap-5 md:grid-cols-2">
          {/* The demo comes first: it is the main way in, and the only card with a button. */}
          <Reveal as="li" className="flex">
            <article className="keep-light-palette relative flex w-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-brand-solid p-6 text-white shadow-lg">
              <span className="absolute -top-16 -right-16 size-44 rounded-full bg-orange-300/15 blur-2xl" aria-hidden="true" />
              <h3 className="relative text-lg font-bold">{t("ways.demo.title")}</h3>
              <p className="relative mt-2 flex-1 text-sm leading-relaxed text-slate-200">{t("ways.demo.text")}</p>
              <div className="relative mt-5">
                <DemoButton onDark />
              </div>
            </article>
          </Reveal>
          {WAYS.map(({ id, Icon }, i) => (
            <Reveal key={id} as="li" delay={(i + 1) * 70} className="flex">
              <article className="flex w-full flex-col rounded-2xl border border-slate-200 bg-surface p-6 shadow-sm">
                <span className={`flex size-11 items-center justify-center rounded-xl border ${TILE}`}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{t(`ways.${id}.title`)}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{t(`ways.${id}.text`)}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
                  <a href={`mailto:${EMAIL}`} className="text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">
                    {t("ways.writeToUs")}
                  </a>
                  {id === "privacy" ? (
                    <Link href="/privacy" className="text-slate-700 hover:text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500">
                      {footer("privacy")}
                    </Link>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </Block>

      <Block id="more" tag={t("more.tag")} title={t("more.title")} lead={t("more.lead")} tone="white" compact>
        <ul className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3 text-sm font-semibold">
          {[
            { href: "/products", label: footer("compareProducts") },
            { href: "/security", label: nav("security") },
            { href: "/why-synax", label: nav("whySynax") },
          ].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-flex rounded-full border border-slate-300 bg-surface px-4 py-2 text-slate-800 shadow-xs transition-colors hover:border-brand-line hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </Block>

      <CtaBand tone="light" tourTitle="Synax Platform Overview" title={t("cta.title")} text={t("cta.text")} />
    </main>
  );
}
