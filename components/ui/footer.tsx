"use client";

import Logo from "./logo";
import { usePathname } from "next/navigation";
import { useLocale, useT } from "@/lib/i18n-context";
import { ANDROID_SECTION, APP_STORE_URL, localizedPath, SUPPORT_EMAIL, unlocalizedPath } from "@/lib/site";

export default function Footer() {
  const t = useT();
  const locale = useLocale();
  const home = unlocalizedPath(usePathname()) === "/" ? "" : localizedPath("/", locale);

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-columns">
          <div>
            <Logo />
            <p>{t.footer.tagline}</p>
          </div>
          <div>
            <h2>{t.footer.product}</h2>
            <a href={APP_STORE_URL} data-analytics-click="app_store" data-analytics-section="footer">{t.hero.appStore}</a>
            <a href={home + "#how-it-works"}>{t.footer.how}</a>
            <a href={home + "#premium"} data-analytics-click="premium_navigation" data-analytics-section="footer">{t.header.premium}</a>
            <a href={home + ANDROID_SECTION} data-analytics-click="android_test" data-analytics-section="footer">{t.footer.android}</a>
            <a href={home + "#faq"}>{t.header.faq}</a>
          </div>
          <div>
            <h2>{t.footer.help}</h2>
            <a href={"mailto:" + SUPPORT_EMAIL}>{SUPPORT_EMAIL}</a>
            <a href={localizedPath("/safety", locale)}>{t.safety.badge}</a>
            <a href={localizedPath("/community-rules", locale)}>{t.communityRules.badge}</a>
            <a href={localizedPath("/delete-account", locale)}>{t.footer.deleteAccount}</a>
          </div>
          <div>
            <h2>{t.footer.legal}</h2>
            <a href={localizedPath("/privacy", locale)}>{t.footer.privacy}</a>
            <a href={localizedPath("/terms", locale)}>{t.footer.terms}</a>
            <a href={localizedPath("/premium-terms", locale)}>{t.footer.premiumTerms}</a>
            <a href={localizedPath("/preorder-terms", locale)}>{t.footer.preorderTerms}</a>
          </div>
        </div>
        <div className="footer-line">
          <span>© {new Date().getFullYear()} Fishki</span>
        </div>
      </div>
    </footer>
  );
}
