import { useTranslations } from "next-intl";
import { Block } from "../../site-page";
import { QualityBoard } from "./quality-board";

/** Quality and audit: the answer to the "audit is on Monday" problem at the top of the page. */
export function ErpQuality() {
  const t = useTranslations("ProductPage.precision.quality");
  return (
    <Block id="quality" tag={t("tag")} title={t("title")} lead={t("lead")}>
      <QualityBoard />
    </Block>
  );
}
