"use client";

import Link from "next/link";
import Logo from "./logo";
import { useLocale, useT } from "@/lib/i18n-context";
import { ANDROID_SECTION, APP_STORE_URL, localizedPath } from "@/lib/site";

export default function Header({ android }: { android: boolean }) {
  const t = useT();
  const locale = useLocale();
  const navClass = "min-h-11 items-center justify-center rounded-full px-1 text-center text-xs font-semibold transition sm:whitespace-nowrap sm:px-2 sm:text-sm md:px-3";
  const androidClass = android ? "bg-[#0F766E] text-white hover:bg-[#002838]" : "text-[#0F766E] hover:bg-[#E7F1EE]";
  const storeClass = android ? "hover:bg-[#E7F1EE]" : "bg-[#E7F1EE] hover:bg-[#B9DDD5]";

  return (
    <header className="fixed inset-x-0 top-2 z-40 sm:top-3">
      <div className="mx-auto max-w-7xl px-2 sm:px-5">
        <div className="flex items-center justify-between gap-1 rounded-[1.25rem] border border-[#B9DDD5] bg-[#F4F7F5]/95 p-1.5 shadow-[0_16px_50px_rgba(39,77,83,0.1)] backdrop-blur-xl sm:rounded-[1.4rem] sm:px-4 sm:py-3">
          <Logo horizontal className="text-sm sm:text-base" />
          <nav aria-label={t.header.navigation} className="flex min-w-0 items-center gap-0.5 sm:gap-1">
            {[
              ["#how-it-works", t.header.how],
              ["#premium", t.header.premium],
              [ANDROID_SECTION, t.header.android],
              ["#faq", t.header.faq],
            ].map(([hash, label]) => (
              <Link key={hash} href={`${localizedPath("/", locale)}${hash}`}
                data-analytics-click={hash === ANDROID_SECTION ? "android_test" : hash === "#premium" ? "premium_navigation" : undefined}
                data-analytics-section="header" className={`inline-flex ${navClass} ${hash === ANDROID_SECTION ? androidClass : "hover:bg-[#E7F1EE]"}`}>
                {label}
              </Link>
            ))}
            <a href={APP_STORE_URL} aria-label={t.hero.appStore}
              data-analytics-click="app_store" data-analytics-section="header"
              className={`hidden sm:inline-flex ${navClass} ${storeClass}`}>App Store</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
