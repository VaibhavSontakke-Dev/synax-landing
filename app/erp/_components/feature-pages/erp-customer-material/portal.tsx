"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { useTranslations } from "next-intl";

/** A demonstration of the customer portal link: what the customer may see, for how long, and taking it back. */
export function PortalLink() {
  const t = useTranslations("FeaturePage.customerMaterial.portal");
  const [show, setShow] = useState([true, true, true]);
  const [days, setDays] = useState(180);
  const [live, setLive] = useState(false);
  const what = t.raw("what") as string[];
  const none = !show.includes(true);

  return (
    <figure className="rounded-3xl bg-[#0f1b33] p-5 text-white shadow-xl">
      <p className="flex items-center gap-2 text-base font-extrabold">
        <Link2 className="size-4 text-orange-300" aria-hidden="true" /> {t("title")}
      </p>
      <p className="mt-1 text-sm text-white/70">{t("lead")}</p>
      <fieldset className="mt-4">
        <legend className="text-xs font-bold text-orange-300 uppercase">{t("can")}</legend>
        {what.map((label, i) => (
          <label key={label} className="mt-2 flex cursor-pointer items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={show[i]}
              onChange={() => {
                setShow(show.map((v, j) => (j === i ? !v : v)));
                setLive(false);
              }}
              className="size-4 cursor-pointer accent-orange-500"
            />
            {label}
          </label>
        ))}
      </fieldset>
      <label className="mt-4 block text-sm font-semibold">
        {t("valid", { n: days })}
        <input
          type="range"
          min={1}
          max={365}
          value={days}
          onChange={(e) => {
            setDays(Number(e.target.value));
            setLive(false);
          }}
          className="mt-2 w-full cursor-pointer accent-orange-500"
        />
      </label>
      <button
        type="button"
        disabled={none}
        onClick={() => setLive(!live)}
        className="mt-4 w-full cursor-pointer rounded-xl bg-white px-4 py-2.5 text-sm font-extrabold text-[#0f1b33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 disabled:cursor-default disabled:opacity-40"
      >
        {live ? t("revoke") : t("create")}
      </button>
      <p className="mt-3 flex min-h-10 items-start gap-2 text-sm text-white/80" aria-live="polite">
        {live && <Check className="mt-0.5 size-4 shrink-0 text-emerald-400" aria-hidden="true" />}
        {live ? t("on", { n: days }) : t("off")}
      </p>
      <figcaption className="text-right text-[11px] text-white/60">{t("demo")}</figcaption>
    </figure>
  );
}
