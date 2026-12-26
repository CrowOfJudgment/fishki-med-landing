import { cache } from "react";
import { getMessages, type Locale } from "./i18n";
import { describePlans } from "./premium-offer";

async function readOffer(): Promise<unknown> {
  const base = process.env.FISHKI_API_URL?.trim().replace(/\/+$/, "");
  if (!base) return null;
  try {
    const response = await fetch(`${base}/v1/premium/offer`, {
      cache: "no-store",
      signal: AbortSignal.timeout(2500),
      redirect: "error",
    });
    return response.ok ? await response.json() : null;
  } catch {
    // No obsolete limits, sample prices or unsupported benefits on a backend outage.
    return null;
  }
}

// Deduplicate requests within an SSR render only. A new page request sees the latest SQL revision.
export const currentPlans = cache(async (locale: Locale) =>
  describePlans(getMessages(locale), locale, await readOffer()),
);
