import "./css/style.css";
import SiteAnalytics from "@/components/click-analytics";
import { I18nProvider } from "@/lib/i18n-context";
import { getMessages } from "@/lib/i18n";
import { APP_STORE_ID, indexedPaths, languageAlternates, localizedPath, PLANS_PATH, SITE_URL } from "@/lib/site";
import { siteRequest } from "@/lib/site-request";
import type { Metadata, Viewport } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, path } = await siteRequest();
  const t = getMessages(locale);
  const documentTitles: Record<string, string> = {
    "/privacy": t.privacy.title,
    "/terms": t.terms.title,
    [PLANS_PATH]: `${t.premium.comparePlans} | Fishki`,
    "/premium-terms": t.premiumTerms.title,
    "/preorder-terms": t.preorderTerms.title,
    "/delete-account": t.deleteAccount.title,
    "/safety": t.safety.title,
    "/community-rules": t.communityRules.title,
    "/preorder/thank-you": t.preorderThankYou.title,
    "/auth/confirmed": t.seo.accountTitle,
  };
  const title = documentTitles[path] ?? t.seo.title;
  const description = path === "/" ? t.seo.description
    : path === PLANS_PATH ? t.premium.description
    : `${title} | Fishki`;
  const canonical = localizedPath(path, locale);
  const index = indexedPaths.some((entry) => entry === path);
  const image = {
    url: `/images/fishki-share-${locale}.jpg?v=1.0.6`,
    width: 1200,
    height: 630,
    alt: `Fishki – ${t.hero.title} ${t.hero.accent} ${t.header.ios} · ${t.header.android}`,
  };

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical, languages: languageAlternates(path) },
    robots: { index, follow: true },
    other: path === "/" ? { "apple-itunes-app": `app-id=${APP_STORE_ID}` } : undefined,
    openGraph: {
      type: "website", siteName: "Fishki", title, description, url: canonical,
      locale: locale === "pl" ? "pl_PL" : "en_US", images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    icons: {
      icon: [
        {
          url: "/favicon-fishki-ribbon-32.png",
          type: "image/png",
          sizes: "32x32",
        },
        {
          url: "/favicon-fishki-ribbon.ico",
          type: "image/x-icon",
          sizes: "16x16 32x32 48x48 256x256",
        },
      ],
      shortcut: "/favicon-fishki-ribbon.ico",
      apple: "/fishki-icon.png?v=4",
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { locale } = await siteRequest();

  return (
    <html lang={locale} className="scroll-smooth">
      <body className="relative overflow-x-clip bg-[#F4F7F5] font-inter tracking-tight text-[#002838] antialiased selection:bg-[#B9DDD5] selection:text-[#002838]">
        <I18nProvider locale={locale}>
          <div className="flex min-h-screen flex-col overflow-x-clip">
            {children}
            <SiteAnalytics />
          </div>
        </I18nProvider>
      </body>
    </html>
  );
}
