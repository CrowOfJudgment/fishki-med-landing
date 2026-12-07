"use client";

import LegalDocument, { type LegalDocumentCopy } from "@/components/legal-document";
import { useT } from "@/lib/i18n-context";

export default function PremiumTermsPage() {
  const t = useT();
  return <LegalDocument copy={t.premiumTerms as LegalDocumentCopy} />;
}
