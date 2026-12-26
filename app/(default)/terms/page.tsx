import LegalDocument, { LegalDocumentCopy } from "@/components/legal-document";
import { currentPlans } from "@/lib/current-plans";
import { siteRequest } from "@/lib/site-request";

export default async function TermsPage() {
  const {locale} = await siteRequest();
  const {messages:t,scope} = await currentPlans(locale);

  return <LegalDocument offerScope={scope} copy={t.terms as LegalDocumentCopy} />;
}
