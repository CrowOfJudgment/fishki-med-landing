import Hero from "@/components/hero-home";
import AndroidTesting from "@/components/cta";
import Premium from "@/components/premium";
import ProductShowcaseSection from "@/components/product-showcase-section";
import StudyDetails from "@/components/study-screenshot-details";
import PlatformActions from "@/components/platform-actions";
import Faq from "@/components/faq";
import { APP_STORE_URL, localizedPath, SITE_URL } from "@/lib/site";
import { siteRequest } from "@/lib/site-request";
import { currentPlans } from "@/lib/current-plans";

export default async function Home() {
  const { android, platform, locale, pricingRegion } = await siteRequest();
  const {messages:t, selling} = await currentPlans(locale);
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
    <div id="top" className="landing">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Hero platform={platform} locale={locale} copy={t.hero} />
      <ProductShowcaseSection />
      <StudyDetails locale={locale} copy={t.screenshotDetails} />
      <Premium copy={t.premium} selling={selling} pricingRegion={pricingRegion} android={android} />
      {!android && <AndroidTesting />}
      <Faq faq={t.faq} />
      <section className="closing">
        <div className="wrap">
          <h2 className="display">{t.hero.closing}</h2>
          <PlatformActions platform={platform} section="closing" />
        </div>
      </section>
    </div>
  );
}
