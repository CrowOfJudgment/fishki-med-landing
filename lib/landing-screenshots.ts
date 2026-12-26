import type { SiteLocale } from "./site";

export const SCREENSHOT_WIDTH = 1260;
export const SCREENSHOT_HEIGHT = 2736;
const directory = "/images/app-screenshots/landing";

export const tourKeys = ["plan", "import", "mask", "review", "groups"] as const;
export type TourKey = typeof tourKeys[number];

export function recording(key: TourKey, locale: SiteLocale) {
  const base = `${directory}/${key}-${locale}`;
  return { src: base + ".webp", video: base + ".mp4" };
}

export function captures(locale: SiteLocale) {
  const asset = (key: string, width: number, height: number) => ({
    src: `${directory}/${key}-${locale}.webp`, width, height,
  });

  return {
    editor: asset("editor", SCREENSHOT_WIDTH, SCREENSHOT_HEIGHT),
    decks: asset("decks", 1140, 591),
    today: asset("today", 1140, 426),
    progress: asset("progress", 1164, 622),
    session: asset("session", 1164, 738),
  };
}
