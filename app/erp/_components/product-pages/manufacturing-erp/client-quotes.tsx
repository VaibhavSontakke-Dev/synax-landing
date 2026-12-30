import { Quote } from "lucide-react";
import { useTranslations } from "next-intl";
import { CLIENT_QUOTES } from "../../../_data/client-quotes";
import { Clients } from "../../home-clients";
import { Block } from "../../site-page";

/** Our clients' logos (as on the home page), then what they have said, once _data/client-quotes.ts holds real quotes. */
export function ErpClientQuotes() {
  const t = useTranslations("ProductPage.precision.clients");

  return (
    <>
      <Clients animate={false} />
      {CLIENT_QUOTES.length > 0 && (
        <Block id="clients" tag={t("tag")} title={t("title")} lead={t("lead")}>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CLIENT_QUOTES.map((c) => (
              <li key={c.name + c.company}>
                <figure className="flex h-full flex-col rounded-3xl border border-slate-200 bg-surface p-6 shadow-md">
                  <Quote className="size-7 text-accent-strong" aria-hidden="true" />
                  <blockquote className="mt-3 flex-1 text-base leading-relaxed font-semibold text-slate-700">{c.quote}</blockquote>
                  <figcaption className="mt-5 border-t border-slate-200 pt-4">
                    <span className="block text-sm font-extrabold text-slate-900">{c.name}</span>
                    <span className="block text-xs font-semibold text-slate-500">
                      {c.role} · {c.company}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Block>
      )}
    </>
  );
}
