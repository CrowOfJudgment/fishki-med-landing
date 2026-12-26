export const SITE_URL = "https://fishki-med.com";
export const APP_STORE_ID = "6809584475";
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
export const SUPPORT_EMAIL = "support@fishki-med.com";
export const ANDROID_SECTION = "#android-testing";
export const PLANS_PATH = "/plans";

export const indexedPaths = ["/", PLANS_PATH, "/privacy", "/terms", "/premium-terms", "/delete-account", "/safety", "/community-rules"] as const;
export type SiteLocale = "en" | "pl";

export type SitePlatform = "desktop" | "ios" | "android";

export function sitePlatform(agent: string | null): SitePlatform {
  if (/Android/i.test(agent ?? "")) return "android";
  if (/iPhone|iPad|iPod|Macintosh.*Mobile/i.test(agent ?? "")) return "ios";
  return "desktop";
}

export function localizedPath(path: string, locale: SiteLocale) {
  return `/${locale}${path === "/" ? "" : path}`;
}

export function localeFromPath(path: string): SiteLocale | undefined {
  return /^\/(en|pl)(?:\/|$)/.exec(path)?.[1] as SiteLocale | undefined;
}

export function unlocalizedPath(path: string) {
  return localeFromPath(path) ? path.slice(3) || "/" : path;
}

// Only known public routes may be measured. Drop query strings and fragments
// for both page views and custom events, including links from email.
export function analyticsUrl(value: string, origin: string) {
  const url = new URL(value, origin);
  if (url.origin !== origin || !indexedPaths.some((path) => path === unlocalizedPath(url.pathname))) {
    return null;
  }
  return origin + url.pathname;
}

export function languageAlternates(path: string) {
  return {
    en: localizedPath(path, "en"),
    pl: localizedPath(path, "pl"),
    "x-default": path,
  };
}

export function preferredLocale(header: string | null): SiteLocale {
  const preferred = (header ?? "").split(",").map((part) => {
    const [range, weight] = part.trim().toLowerCase().split(";").map((value) => value.trim());
    return { language: range.split("-")[0], quality: weight ? Number(weight.replace(/^q=/, "")) : 1 };
  }).sort((a, b) => b.quality - a.quality).find(({ language, quality }) =>
    quality > 0 && (language === "en" || language === "pl"),
  );
  return preferred?.language === "pl" ? "pl" : "en";
}
