"use client";

import Icon from "./ui/icon";
import type { Messages } from "@/lib/i18n";
import { useLocale } from "@/lib/i18n-context";
import { ANDROID_SECTION, APP_STORE_URL, localizedPath, PLANS_PATH, SUPPORT_EMAIL } from "@/lib/site";

export default function Faq({faq}: {faq: Messages["faq"]}) {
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
    <section id="faq" className="wrap faq" aria-labelledby="questions-title">
      <h2 id="questions-title" className="display">{faq.title}</h2>
      <div>
        {faq.items.map(({ question, answer, link, label }) => {
          const action = links[link];
          return (
            <details id={link === "premium" ? "faq-premium" : undefined} key={question}>
              <summary>
                {question}<Icon name="plus" />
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
    </section>
  );
}
