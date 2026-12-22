import { useTranslations } from "next-intl";
import { DemoButton } from "../../demo-buttons";

/** A short call to book a demo, halfway down: after the reader has seen what the product does. */
export function ErpDemoCall() {
  const t = useTranslations("ProductPage.precision.demoCall");
  return (
    <aside aria-label={t("title")} className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start gap-4 rounded-2xl border border-orange-200 bg-orange-50/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <p className="text-lg font-bold text-slate-900">{t("title")}</p>
          <p className="mt-1 text-sm text-slate-600">{t("text")}</p>
        </div>
        <DemoButton product="Manufacturing ERP" className="shrink-0" />
      </div>
    </aside>
  );
}
