import { headers } from "next/headers";
import { getPricingRegion } from "./pricing-region";
import type { SiteLocale } from "./site";

export async function siteRequest() {
  const request = await headers();
  const locale: SiteLocale = request.get("x-fishki-locale") === "pl" ? "pl" : "en";
  return {
    locale,
    path: request.get("x-fishki-path") ?? "/",
    pricingRegion: getPricingRegion(request.get("x-vercel-ip-country"), locale),
    android: /Android/i.test(request.get("user-agent") ?? ""),
  };
}
