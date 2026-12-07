import type { MetadataRoute } from "next";
import { indexedPaths, languageAlternates, localizedPath, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexedPaths.flatMap((path) => (["en", "pl"] as const).map((locale) => ({
    url: new URL(localizedPath(path, locale), SITE_URL).href,
    alternates: {
      languages: Object.fromEntries(
        Object.entries(languageAlternates(path)).map(([language, href]) => [
          language, new URL(href, SITE_URL).href,
        ]),
      ),
    },
  })));
}
