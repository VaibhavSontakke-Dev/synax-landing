import { hrefFor } from "../../../_data/products";
import { QuestionRows } from "../question-rows";

/** One hard question each, in the order of a working day; `sub` is the feature page that answers it. */
const MOMENTS = ["customer-material", "route-cards", "rubber-compounds", "gst-tally"].map((sub, i) => ({ id: `m${i + 1}`, href: `${hrefFor("precision")}/${sub}` }));

export function ProblemBoard() {
  return <QuestionRows namespace="ProductPage.precision.problems" moments={MOMENTS} product="Manufacturing ERP" />;
}
