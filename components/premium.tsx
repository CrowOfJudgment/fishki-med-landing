"use client";

import Link from "next/link";
import { useLocale, useT } from "@/lib/i18n-context";
import type { Messages } from "@/lib/i18n";
import type { PricingRegion } from "@/lib/pricing-region";
import Icon from "./ui/icon";
import { ANDROID_SECTION, APP_STORE_URL, localizedPath, PLANS_PATH } from "@/lib/site";

const appStorePrices = {
  pl: { currency: "PLN", monthly: 14.99, yearly: 129.99 },
  eu: { currency: "EUR", monthly: 3.99, yearly: 29.99 },
  us: { currency: "USD", monthly: 5.99, yearly: 34.99 },
} as const satisfies Record<PricingRegion, { currency: string; monthly: number; yearly: number }>;

export default function Premium({ pricingRegion, android, copy, selling }: { copy: Messages["premium"]; selling: boolean; pricingRegion: PricingRegion; android: boolean }) {
  const t = useT();
  const locale = useLocale();
  const prices = appStorePrices[pricingRegion];
  const formatter = new Intl.NumberFormat(locale === "pl" ? "pl-PL" : "en-US", {
    style: "currency",
    currency: prices.currency,
    minimumFractionDigits: 0,
  });

  return (
    <section id="premium" className="wrap plans" aria-labelledby="plans-title">
      <div>
        <p className="eyebrow">{t.header.premium}</p>
        <h2 id="plans-title" className="display">{copy.title}</h2>
        <a href={android ? ANDROID_SECTION : APP_STORE_URL}
          data-analytics-click={android ? "android_test" : "app_store"} data-analytics-section="premium" className="action">
          <Icon name={android ? "android" : "apple"} />{android ? t.hero.android : t.hero.appStore}
        </a>
      </div>
      <div className="plan-list">
        <article>
          <h3>Free <span>{formatter.format(0)}</span></h3>
          <p>{copy.summary.free}</p>
        </article>
        <article>
          <h3><span aria-hidden="true">✦</span> Premium</h3>
          <p>{copy.summary.paid}</p>
          {selling && <dl>
            <div><dt>{copy.pricing.monthly}</dt><dd>{formatter.format(prices.monthly)}</dd></div>
            <div><dt>{copy.pricing.yearly}</dt><dd>{formatter.format(prices.yearly)}</dd></div>
          </dl>}
        </article>
        <div className="plan-links">
          <Link href={localizedPath(PLANS_PATH, locale)} data-analytics-click="premium_navigation"
            data-analytics-section="premium">{copy.comparePlans} <Icon name="arrow" size={17} /></Link>
          <Link href={localizedPath("/premium-terms", locale)} data-analytics-click="premium_terms"
            data-analytics-section="premium">{t.footer.premiumTerms}</Link>
        </div>
      </div>
    </section>
  );
}
