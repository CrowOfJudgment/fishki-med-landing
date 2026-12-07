import Hero from "@/components/hero-home";
import AndroidTesting from "@/components/cta";
import Premium from "@/components/premium";
import ProductShowcaseSection from "@/components/product-showcase-section";
import { StudySetup, StudyStatistics } from "@/components/study-screenshot-details";
import OfflineFirst from "@/components/offline-first";
import Problem from "@/components/problem";
import UseCases from "@/components/use-cases";
import Faq from "@/components/faq";
import ResearchInsight from "@/components/research-insight";
import { APP_STORE_URL, localizedPath, SITE_URL } from "@/lib/site";
import { siteRequest } from "@/lib/site-request";
import { getMessages } from "@/lib/i18n";

export default async function Home() {
  const { android, locale, pricingRegion } = await siteRequest();
  const t = getMessages(locale);
  const schema = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Fishki",
    description: t.seo.description,
    url: new URL(localizedPath("/", locale), SITE_URL).href,
    downloadUrl: APP_STORE_URL,
    operatingSystem: "iOS 16.4 or later",
    applicationCategory: "EducationalApplication",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, url: APP_STORE_URL },
    inLanguage: ["en", "pl"],
  };

  return (
    <div id="top" className="flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Hero android={android} />
      <ProductShowcaseSection />
      <StudySetup copy={t.screenshotDetails.setup} />
      <Problem />
      <StudyStatistics copy={t.screenshotDetails.statistics} />
      <UseCases />
      <OfflineFirst />
      <ResearchInsight />
      <Premium pricingRegion={pricingRegion} />
      <AndroidTesting />
      <Faq />
    </div>
  );
}
