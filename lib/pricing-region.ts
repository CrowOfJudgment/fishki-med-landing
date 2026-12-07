import type { SiteLocale } from "./site";

export type PricingRegion = "pl" | "eu" | "us";

const EURO_PRICE_COUNTRIES = new Set([
  "AT", "BE", "BG", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR",
  "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK",
]);

export function getPricingRegion(countryCode: string | null, locale: SiteLocale): PricingRegion {
  const country = countryCode?.trim().toUpperCase();
  if (country === "PL") return "pl";
  if (country && EURO_PRICE_COUNTRIES.has(country)) return "eu";
  return !country && locale === "pl" ? "pl" : "us";
}
