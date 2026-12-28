import type { SiteLocale } from "./site";

export const SCREENSHOT_WIDTH = 1320;
export const SCREENSHOT_HEIGHT = 2868;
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
    decks: asset("decks", 1320, 1020),
    today: asset("today", 1224, 582),
    progress: asset("progress", 1224, 568),
    session: asset("session", 1320, 1042),
  };
}
