import { useTranslations } from "next-intl";
import { Block } from "../../site-page";
import { TeamBoard } from "./team-board";

/** Who gets their answer: reports, checks, maintenance and follow-ups, arranged by the person who needs them. */
export function ErpMore() {
  const t = useTranslations("ProductPage.precision.more");
  return (
    <Block id="more" tag={t("tag")} title={t("title")} lead={t("lead")} tone="white">
      <TeamBoard />
    </Block>
  );
}
