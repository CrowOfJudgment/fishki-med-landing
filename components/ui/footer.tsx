"use client";

import Link from "next/link";
import Logo from "./logo";
import { useLocale, useT } from "@/lib/i18n-context";

import { AnalyticsPreference } from "../click-analytics";
import { ANDROID_SECTION, APP_STORE_URL, localizedPath, SUPPORT_EMAIL } from "@/lib/site";

export default function Footer({ border = false }: { border?: boolean }) {
  const t = useT();
  const locale = useLocale();
  const year = new Date().getFullYear();

  const links = [
    { href: "/#how-it-works", label: t.footer.how },
    { href: "/#premium", label: t.header.premium, event: "premium_navigation" },
    { href: `/${ANDROID_SECTION}`, label: t.footer.android, event: "android_test" },
    { href: "/#faq", label: t.header.faq },
    { href: "/terms", label: t.footer.terms },
    { href: "/premium-terms", label: t.footer.premiumTerms },
    { href: "/privacy", label: t.footer.privacy },
    { href: "/delete-account", label: t.footer.deleteAccount },
    { href: "/safety", label: t.safety.badge },
    { href: "/community-rules", label: t.communityRules.badge },
    { href: "/preorder-terms", label: t.footer.preorderTerms },
  ];

  return (
    <footer
      className={`relative pb-10 pt-16 sm:pt-20 ${
        border ? "border-t border-[#B9DDD5]" : ""
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-[#B9DDD5] bg-white/70 px-5 py-8 shadow-[0_24px_70px_rgba(39,77,83,0.08)] backdrop-blur-xl sm:px-8 sm:py-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 top-0 h-48 w-48 rounded-full bg-[#B9DDD5]/50 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-[#78C2B7]/15 blur-3xl"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.8fr_0.8fr]">
            <div className="max-w-md">
              <Logo horizontal className="w-[150px] sm:w-[180px]" />
              <p className="mt-5 text-sm leading-7 text-[#274D53]">
                {t.footer.tagline}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#274D53]/70">
                {t.footer.product}
              </p>
              <ul className="mt-5 space-y-3">
                <li>
                  <a href={APP_STORE_URL} data-analytics-click="app_store" data-analytics-section="footer"
                    className="text-sm font-semibold text-[#0F766E] underline underline-offset-2">{t.hero.appStore}</a>
                </li>
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href.startsWith("/#")
                        ? `${localizedPath("/", locale)}${link.href.slice(1)}`
                        : localizedPath(link.href, locale)}
                      data-analytics-click={link.event}
                      data-analytics-section="footer"
                      className="group inline-flex items-center gap-2 text-sm font-medium text-[#274D53] transition hover:text-[#002838]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#78C2B7] transition group-hover:bg-[#0F766E]" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="rounded-2xl border border-[#B9DDD5] bg-[#F4F7F5] p-5">
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-sm font-semibold text-[#0F766E] transition hover:text-[#002838]"
                >
                  {SUPPORT_EMAIL}
                </a>
                <div><AnalyticsPreference /></div>
                <p className="mt-4 text-sm leading-6 text-[#274D53]">
                  © {year} Fishki
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
