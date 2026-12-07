"use client";

import Link from "next/link";
import { useLocale, useT } from "@/lib/i18n-context";
import type { PricingRegion } from "@/lib/pricing-region";
import { APP_STORE_URL, localizedPath, PLANS_PATH } from "@/lib/site";

const appStorePrices = {
  pl: { currency: "PLN", monthly: 14.99, yearly: 129.99 },
  eu: { currency: "EUR", monthly: 3.99, yearly: 29.99 },
  us: { currency: "USD", monthly: 5.99, yearly: 34.99 },
} as const satisfies Record<PricingRegion, { currency: string; monthly: number; yearly: number }>;

export default function Premium({ pricingRegion }: { pricingRegion: PricingRegion }) {
  const t = useT();
  const locale = useLocale();
  const copy = t.premium;
  const prices = appStorePrices[pricingRegion];
  const formatter = new Intl.NumberFormat(locale === "pl" ? "pl-PL" : "en-US", {
    style: "currency",
    currency: prices.currency,
  });

  return (
    <section id="premium" className="scroll-mt-24 py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center text-2xl font-bold text-[#002838]">{copy.title}</h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-[22px] border border-[#B9DDD5] bg-white p-[18px]">
            <h3 className="text-lg font-bold text-[#002838]">Free</h3>
            <p className="mt-1.5 text-sm leading-6 text-[#274D53]">{copy.summary.free}</p>
          </div>
          <div className="rounded-[22px] border border-[#E8D19C] bg-[#F7EAC8] p-[18px]">
            <h3 className="text-lg font-bold text-[#805C16]">✦ Premium</h3>
            <p className="mt-1.5 text-sm leading-6 text-[#002838]">{copy.summary.paid}</p>
          </div>
        </div>

        <div>
          <dl className="mt-6 grid w-full max-w-[18rem] grid-cols-2 gap-2 sm:gap-3">
            <div className="rounded-2xl border border-[#B9DDD5] bg-[#F4F7F5] px-3 py-2.5">
              <dt className="text-sm font-semibold">{copy.pricing.monthly}</dt>
              <dd className="mt-1 font-semibold tabular-nums">{formatter.format(prices.monthly)}</dd>
            </div>
            <div className="rounded-2xl border border-[#B9DDD5] bg-[#F4F7F5] px-3 py-2.5">
              <dt className="text-sm font-semibold">{copy.pricing.yearly}</dt>
              <dd className="mt-1 font-semibold tabular-nums">{formatter.format(prices.yearly)}</dd>
            </div>
          </dl>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href={APP_STORE_URL} data-analytics-click="app_store" data-analytics-section="premium"
              className="inline-flex min-h-11 items-center rounded-full bg-[#0F766E] px-5 text-sm font-semibold text-white hover:bg-[#002838]">{t.hero.appStore}</a>
            <Link href={localizedPath(PLANS_PATH, locale)} data-analytics-click="premium_navigation" data-analytics-section="premium"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-[#0F766E] underline underline-offset-2">{copy.comparePlans}</Link>
            <Link href={localizedPath("/premium-terms", locale)} data-analytics-click="premium_terms" data-analytics-section="premium"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-[#0F766E] underline underline-offset-2">{t.footer.premiumTerms}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
