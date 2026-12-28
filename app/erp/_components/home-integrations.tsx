import { useTranslations } from "next-intl";
import { Bot, CalendarDays, Cpu, Fingerprint, LayoutGrid, MessageCircle, ReceiptText, BookOpen } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Block } from "./site-page";

/** What Synax works with: only systems already named on the site or in the legal pages. Words: "Home.integrations". */
const ITEMS: { id: "tally" | "gst" | "machines" | "biometric" | "m365" | "google" | "whatsapp" | "ai"; Icon: LucideIcon }[] = [
  { id: "tally", Icon: BookOpen },
  { id: "gst", Icon: ReceiptText },
  { id: "machines", Icon: Cpu },
  { id: "biometric", Icon: Fingerprint },
  { id: "m365", Icon: LayoutGrid },
  { id: "google", Icon: CalendarDays },
  { id: "whatsapp", Icon: MessageCircle },
  { id: "ai", Icon: Bot },
];

export function HomeIntegrations() {
  const t = useTranslations("Home.integrations");
  return (
    <Block id="integrations" tag={t("tag")} title={t("title")} lead={t("lead")} tone="white" compact>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {ITEMS.map(({ id, Icon }) => (
          <li key={id} className="flex flex-col items-center rounded-2xl border border-slate-200 bg-surface p-4 text-center shadow-sm">
            <span className="flex size-11 items-center justify-center rounded-xl border border-sky-200 bg-sky-100 text-brand">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <p className="mt-3 text-sm font-bold text-slate-900">{t(`${id}.name`)}</p>
            <p className="mt-1 text-xs leading-snug text-slate-600">{t(`${id}.note`)}</p>
          </li>
        ))}
      </ul>
    </Block>
  );
}
