import { headers } from "next/headers";
import { getPricingRegion } from "./pricing-region";
import { sitePlatform, type SiteLocale } from "./site";

export async function siteRequest() {
  const request = await headers();
  const locale: SiteLocale = request.get("x-fishki-locale") === "pl" ? "pl" : "en";
  const platform = sitePlatform(request.get("user-agent"));
  return {
    locale,
    path: request.get("x-fishki-path") ?? "/",
    pricingRegion: getPricingRegion(request.get("x-vercel-ip-country"), locale),
    platform,
    android: platform === "android",
  };
}
