import { useTranslations } from "next-intl";
import { Block } from "../../site-page";
import { ProblemBoard } from "./problem-board";

/** What goes wrong today: four problems, before the page shows how it answers them. */
export function ErpProblems() {
  const t = useTranslations("ProductPage.precision.problems");
  return (
    <Block id="problems" tag={t("tag")} title={t("title")} lead={t("lead")} tone="white">
      <ProblemBoard />
    </Block>
  );
}
