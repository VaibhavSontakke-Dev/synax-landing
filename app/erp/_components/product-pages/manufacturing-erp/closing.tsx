import { useTranslations } from "next-intl";
import { ProductTail, faqItems, relatedProduct } from "../shared";

/** This page's related cards and questions, handed to the closing sections every product page shares. */
export function ErpClosing() {
  const t = useTranslations("ProductPage.precision");
  const tf = useTranslations("ProductPage.precision.faq");
  return (
    <ProductTail
      productKey="precision"
      soleTour={4}
      // The industry pages (Precision, Rubber, Aerospace...) are the "Made for" cards above; here only the other two products.
      related={[relatedProduct("hrms", t("related.hrms")), relatedProduct("staffing", t("related.staffing"))]}
      faq={faqItems(
        [
          // Only questions the page does not already answer in a section: the Tally and e-invoice ones are the "Books stay in Tally" section,
          // the machines one is the connect cards (the MES question below covers it).
          "How long does onboarding take?",
          "Is Synax free for small manufacturers?",
        ],
        // Written for this product (messages "ProductPage.precision.faq"); they come first. 4 = the certificate of conformance, 6 = no separate MES, 7 = where data is stored (from the Privacy Policy), 8 = support (from the Terms).
        (["4", "6", "7", "8"] as const).map((n) => ({ q: tf(`q${n}`), a: tf(`a${n}`) })),
      )}
    />
  );
}
