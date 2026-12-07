"use client";

import { useLocale, useT } from "@/lib/i18n-context";
import { ANDROID_SECTION, APP_STORE_URL, localizedPath, PLANS_PATH, SUPPORT_EMAIL } from "@/lib/site";

export default function Faq() {
  const { faq } = useT();
  const locale = useLocale();
  const links: Record<string, { href: string; event?: string }> = {
    store: { href: APP_STORE_URL, event: "app_store" },
    android: { href: ANDROID_SECTION, event: "android_test" },
    premium: { href: `${localizedPath(PLANS_PATH, locale)}?from=faq`, event: "premium_navigation" },
    terms: { href: localizedPath("/premium-terms", locale), event: "premium_terms" },
    deletion: { href: localizedPath("/delete-account", locale) },
    support: { href: `mailto:${SUPPORT_EMAIL}` },
  };

  return (
    <section id="faq" className="scroll-mt-28 py-10 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center font-display text-3xl font-semibold text-[#002838] sm:text-4xl">
          {faq.title}
        </h2>
        <div className="mt-7 space-y-3">
          {faq.items.map(({ question, answer, link, label }) => {
            const action = links[link];
            return (
              <details id={link === "premium" ? "faq-premium" : undefined} key={question} className="scroll-mt-24 rounded-2xl border border-[#B9DDD5] bg-white/70 p-5">
                <summary className="cursor-pointer text-sm font-semibold leading-6 text-[#002838]">
                  {question}
                </summary>
                <p className="mt-3 text-sm leading-7 text-[#274D53]">{answer}</p>
                {action && (
                  <a href={action.href} data-analytics-click={action.event} data-analytics-section="faq"
                    className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-[#0F766E] underline underline-offset-2">
                    {label}
                  </a>
                )}
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
