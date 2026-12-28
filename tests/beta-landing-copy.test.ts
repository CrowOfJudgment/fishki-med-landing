import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { getPricingRegion } from "../lib/pricing-region.ts";
import { analyticsUrl, languageAlternates, preferredLocale, sitePlatform } from "../lib/site.ts";
import {
  captures,
  recording,
  SCREENSHOT_WIDTH,
  SCREENSHOT_HEIGHT,
  tourKeys,
} from "../lib/landing-screenshots.ts";

test("Premium pricing follows the detected country and always has a currency", () => {
  assert.equal(getPricingRegion("pl", "en"), "pl");
  assert.equal(getPricingRegion("DE", "pl"), "eu");
  assert.equal(getPricingRegion("US", "pl"), "us");
  assert.equal(getPricingRegion("GB", "pl"), "us");
  assert.equal(getPricingRegion(null, "pl"), "pl");
  assert.equal(getPricingRegion(null, "en"), "us");
});

test("public pages offer stable locale URLs with automatic language at the entry URL", () => {
  assert.equal(preferredLocale("fr,en-US;q=0.5,pl-PL;q=0.9"), "pl");
  assert.equal(preferredLocale("pl;q=0,en;q=1"), "en");
  assert.deepEqual(languageAlternates("/plans"), {
    en: "/en/plans",
    pl: "/pl/plans",
    "x-default": "/plans",
  });
});

type LandingMessages = {
  hero: { appStore: string; android: string; androidAvailability: string; free: string; subtitle: string };
  demo: {
    showcaseIntro: string;
    fixedScreens: Array<{ key: string; label: string; shortLabel: string; alt: string; description: string }>;
  };
  faq: { items: Array<{ question: string; answer: string }> };
  premium: { sections: { rows: string[][] }[] };
  footer: Record<string, string>;
};

function messages(locale: "pl" | "en") {
  return JSON.parse(
    readFileSync(
      new URL(`../messages/${locale}.json`, import.meta.url),
      "utf8",
    ),
  ) as LandingMessages;
}

test("platform detection handles iPhones, iPad desktop browsing, Android and unknown browsers", () => {
  assert.equal(sitePlatform("Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X)"), "ios");
  assert.equal(sitePlatform("Mozilla/5.0 (Macintosh; Intel Mac OS X) Mobile/15E148 Safari/604.1"), "ios");
  assert.equal(sitePlatform("Mozilla/5.0 (Linux; Android 15; Pixel 8) Mobile"), "android");
  assert.equal(sitePlatform("Mozilla/5.0 (Macintosh; Intel Mac OS X) Safari/605.1"), "desktop");
  assert.equal(sitePlatform(null), "desktop");
});

test("hero communicates public iOS availability and closed Android testing", () => {
  for (const locale of ["en", "pl"] as const) {
    const { hero } = messages(locale);
    assert.match(hero.appStore, /App Store/);
    assert.match(hero.android, /Android/);
    assert.match(hero.subtitle, /Anki.*Quizlet/);
    assert.match(hero.subtitle, /exam|egzamin/);
    assert.match(hero.free, /bez limitu|unlimited/i);
    assert.match(hero.androidAvailability, /closed testing|testy zamknięte/);
    assert.doesNotMatch(JSON.stringify(hero), /preorder|waitlist|lista oczekujących|beta/i);
  }
});

test("interaction measurement uses public paths without form data, callback links or URL parameters", () => {
  const origin = "https://example.test";
  assert.equal(analyticsUrl("/pl?email=a@b.test#android-testing", origin), origin + "/pl");
  assert.equal(analyticsUrl("/en/plans?from=faq", origin), origin + "/en/plans");
  for (const path of ["/auth/confirmed", "/en/auth/confirmed?code=abc", "/pl/preorder/thank-you", "/api/android-testers", "https://other.test/pl"]) {
    assert.equal(analyticsUrl(path, origin), null);
  }
  for (const locale of ["en", "pl"] as const) {
    assert.ok(!Object.keys(messages(locale).footer).some((key) => key.startsWith("analytics")));
  }
});

test("product showcase contains only released features", () => {
  assert.deepEqual(tourKeys, ["plan", "import", "mask", "review", "groups"]);
  for (const locale of ["pl", "en"] as const) {
    const copy = messages(locale);
    const showcase = JSON.stringify(copy.demo.fixedScreens);

    assert.deepEqual(
      copy.demo.fixedScreens.map((screen) => screen.key),
      tourKeys,
    );
    for (const screen of copy.demo.fixedScreens) {
      assert.ok(screen.alt && screen.label && screen.shortLabel && screen.description);
    }
    assert.doesNotMatch(showcase, /test.?mode|tryb test|coming soon|wkrótce/i);
    assert.doesNotMatch(showcase, /folder|entire subject|cały przedmiot/i);
  }
});

test("showcase uses real screens with the Android CTA in dedicated platform navigation", () => {
  const page = readFileSync(
    new URL("../app/(default)/page.tsx", import.meta.url),
    "utf8",
  );
  const showcaseSection = readFileSync(
    new URL("../components/product-showcase-section.tsx", import.meta.url),
    "utf8",
  );
  const header = readFileSync(
    new URL("../components/ui/header.tsx", import.meta.url),
    "utf8",
  );
  const footer = readFileSync(
    new URL("../components/ui/footer.tsx", import.meta.url),
    "utf8",
  );

  assert.doesNotMatch(page, /AppDemo|StaticDemo|PhoneMockup/);
  assert.doesNotMatch(header, /\/#demo/);
  assert.doesNotMatch(footer, /\/#demo/);
  assert.doesNotMatch(showcaseSection, /DemoAppScreen|PhoneMockup|StaticDemo/);
  assert.doesNotMatch(showcaseSection, /postDemoLink|ANDROID_SECTION/);
  assert.doesNotMatch(showcaseSection, /href="#preorder"/);
});

test("header section links follow the landing page order", () => {
  const header = readFileSync(
    new URL("../components/ui/header.tsx", import.meta.url),
    "utf8",
  );
  const orderedSections = [
    '["#how-it-works"',
    '["#premium"',
    '[ANDROID_SECTION',
    '["#faq"',
  ];

  const positions = orderedSections.map((section) => header.indexOf(section));
  assert.ok(positions.every((position) => position >= 0));
  assert.deepEqual(
    positions,
    positions.toSorted((a, b) => a - b),
  );
});

test("screenshot introduction describes real app screens without card-count filler", () => {
  for (const locale of ["pl", "en"] as const) {
    const intro = messages(locale).demo.showcaseIntro;
    assert.doesNotMatch(
      intro,
      /15|realistycznych fiszek|realistic medical flashcards/i,
    );
    assert.match(intro, /Fishki/);
  }
});

function screenshotDimensions(src: string) {
  const image = readFileSync(new URL(`../public${src}`, import.meta.url));
  assert.equal(image.toString("ascii", 8, 16), "WEBPVP8 ");
  assert.equal(image.subarray(23, 26).toString("hex"), "9d012a");
  return [image.readUInt16LE(26) & 0x3fff, image.readUInt16LE(28) & 0x3fff];
}

test("the carousel supports swipe, pause, reduced motion and a full video before advancing", () => {
  const showcaseSection = readFileSync(
    new URL("../components/product-showcase-section.tsx", import.meta.url),
    "utf8",
  );

  assert.doesNotMatch(showcaseSection, /setInterval/);
  assert.match(showcaseSection, /visibilitychange/);
  assert.match(showcaseSection, /SWIPE_THRESHOLD_PX = 48/);
  assert.match(showcaseSection, /aria-roledescription="carousel"/);
  assert.match(showcaseSection, /IntersectionObserver/);
  assert.match(showcaseSection, /onEnded=/);
  assert.match(showcaseSection, /muted playsInline preload="none"/);
  assert.match(showcaseSection, /prefers-reduced-motion/);
  assert.match(showcaseSection, /controls\.pause/);
  assert.doesNotMatch(showcaseSection, /xl:grid-cols-5|lg:grid-cols-3/);
});

for (const locale of ["pl", "en"] as const) {
  test(`${locale} uses localized screenshots and five silent, fast-start iOS clips`, () => {
    const images = captures(locale);
    assert.deepEqual(screenshotDimensions(images.editor.src), [SCREENSHOT_WIDTH, SCREENSHOT_HEIGHT]);
    for (const { src, width, height } of Object.values(images)) {
      assert.ok(src.endsWith(`-${locale}.webp`));
      assert.deepEqual(screenshotDimensions(src), [width, height], src);
    }
    for (const key of tourKeys) {
      const { src, video } = recording(key, locale);
      assert.ok(src.endsWith(`/${key}-${locale}.webp`));
      assert.deepEqual(screenshotDimensions(src), [SCREENSHOT_WIDTH, SCREENSHOT_HEIGHT], src);
      assert.ok(video.endsWith(`/${key}-${locale}.mp4`));
      const file = readFileSync(new URL(`../public${video}`, import.meta.url));
      assert.equal(file.toString("ascii", 4, 8), "ftyp");
      assert.ok(file.indexOf("moov") > 0 && file.indexOf("moov") < file.indexOf("mdat"), video);
      assert.ok(file.includes("avc1"));
      assert.ok(!file.includes("soun"));
      // The final two 16.16 fields of the video track header are its display dimensions.
      const header = file.indexOf("tkhd");
      assert.ok(header > 4 && header < file.indexOf("mdat"), video);
      const end = header - 4 + file.readUInt32BE(header - 4);
      const width = file.readUInt32BE(end - 8) / 65536;
      const height = file.readUInt32BE(end - 4) / 65536;
      assert.ok(width > 0 && height > 0, video);
      assert.equal(width * SCREENSHOT_HEIGHT, height * SCREENSHOT_WIDTH, video);
    }
  });

  test(`${locale} free study includes unlimited imports and image occlusion`, () => {
    const copy = messages(locale);
    const rows = copy.premium.sections.flatMap((group) => group.rows);
    const unlimited = locale === "pl" ? "Bez limitu" : "Unlimited";
    for (const name of [/Anki \/ Quizlet/, /PDF \/ DOCX \/ XLSX/, /CSV \/ TXT/, /Maskowanie obrazu|Image Occlusion/]) {
      assert.deepEqual(rows.find(([label]) => name.test(label))?.slice(1), [unlimited, unlimited]);
    }
    for (const [, free, paid] of rows.filter(([, value]) => value.includes(" MB"))) {
      assert.equal(free, paid);
    }
    assert.doesNotMatch(JSON.stringify(copy.faq), /import quotas|limity liczby.*importów/i);
  });

  test(`${locale} current terms reflect the same free imports and image occlusion as the comparison`, () => {
    const documents = JSON.parse(readFileSync(new URL(`../messages/legal-${locale}.json`, import.meta.url), "utf8"));
    for (const document of [documents.terms, documents.premiumTerms]) {
      const text = JSON.stringify(document.sections);
      assert.match(text, /liczba importów i fiszek z maskowaniem obrazu jest nieograniczona|unlimited imports and image occlusion cards/i);
      assert.doesNotMatch(text, /zwiększa limity rozmiaru|raises file size limits|planera, maskowania|planning, image occlusion/i);
    }
    assert.match(JSON.stringify(documents.premiumTerms.sections), /takie same limity rozmiaru plików|same supported file formats and file size limits/i);
  });
}

test("screenshot documentation covers the supplied real app flows", () => {
  const plan = readFileSync(
    new URL("../docs/LANDING_SCREENSHOTS.md", import.meta.url),
    "utf8",
  );
  assert.match(plan, /wyłącznie zrzuty.*działającej aplikacji/is);
  for (const locale of ["pl", "en"] as const) {
    const clips = tourKeys.map((key) => recording(key, locale));
    for (const { src } of [...Object.values(captures(locale)), ...clips]) {
      assert.ok(plan.includes(src.split("/").at(-1)!), src);
    }
    for (const { video } of clips) assert.ok(plan.includes(video.split("/").at(-1)!), video);
  }
});

test("offline section describes local study", () => {
  for (const locale of ["pl", "en"] as const) {
    const source = readFileSync(
      new URL(`../messages/${locale}.json`, import.meta.url),
      "utf8",
    );

    assert.doesNotMatch(source, /entire subject|cały przedmiot/i);
    assert.doesNotMatch(source, /offlineFolder|offlineSubject/);
  }
});

for (const locale of ["pl", "en"] as const) {
  test(`${locale} FAQ covers product availability and free study`, () => {
    const copy = messages(locale);
    assert.doesNotMatch(JSON.stringify(copy.faq), /preorder/i);
    assert.match(JSON.stringify(copy.faq), /bezpłatn|free/i);
  });

  test(`${locale} features include FSRS and avoid future promises`, () => {
    const features = JSON.stringify(messages(locale).demo.fixedScreens);
    assert.match(features, /FSRS/i);
    assert.doesNotMatch(features, /planowan|planned|coming soon|wkrótce/i);
  });
}

test("legal copy preserves its existing punctuation", () => {
  for (const locale of ["pl", "en"] as const) {
    const source = readFileSync(
      new URL(`../messages/${locale}.json`, import.meta.url),
      "utf8",
    );
    const legalSource = readFileSync(
      new URL(`../messages/legal-${locale}.json`, import.meta.url),
      "utf8",
    );

    assert.ok(source);
    assert.doesNotMatch(legalSource, /[—–]/);
  }
});

test("preorder terms define the public full version without promising features", () => {
  for (const locale of ["pl", "en"] as const) {
    const source = readFileSync(
      new URL(`../messages/${locale}.json`, import.meta.url),
      "utf8",
    );

    assert.match(source, /publiczne udostępnienie|publicly available/i);
    assert.match(source, /nie oznacza gwarancji|does not guarantee/i);
  }
});

test("active legal documents disclose Resend and use the Fishki support address", () => {
  for (const locale of ["pl", "en"] as const) {
    const landing = readFileSync(
      new URL(`../messages/${locale}.json`, import.meta.url),
      "utf8",
    );
    const legal = readFileSync(
      new URL(`../messages/legal-${locale}.json`, import.meta.url),
      "utf8",
    );
    const activeDocuments = `${landing}\n${legal}`;

    assert.match(activeDocuments, /support@fishki-med\.com/);
    assert.match(activeDocuments, /Resend/);
    assert.doesNotMatch(activeDocuments, /mateuszbuczak1@gmail\.com/);
    assert.match(
      legal,
      /zgłoszeń dotyczących wsparcia|support requests, bug reports/i,
    );
  }
});

test("retired preorder preserves original contracts and removes purchase surfaces", () => {
  for (const locale of ["pl", "en"] as const) {
    const current = JSON.parse(readFileSync(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));
    const archived = JSON.parse(readFileSync(new URL(`../legal/archive/2026-11-07-before-app-legal-update/${locale}.json`, import.meta.url), "utf8"));
    assert.deepEqual(current.preorderTerms.sections, archived.preorderTerms.sections);
    assert.ok(current.preorderTerms.archiveNotice);
    assert.equal(current.preorder, undefined);
  }
  for (const file of ["app/(default)/page.tsx", "components/hero-home.tsx", "components/product-showcase-section.tsx", "components/ui/header.tsx"]) {
    const source = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
    assert.doesNotMatch(source, /href=["']#preorder|href: ["']\/#preorder|<Preorder/);
  }
});

test("group privacy and reporting guidance are available in both languages", () => {
  for (const locale of ["pl", "en"]) {
    const documents = JSON.parse(readFileSync(new URL(`../messages/legal-${locale}.json`, import.meta.url), "utf8"));
    const safety = JSON.stringify(documents.safety);
    const privacy = JSON.stringify(documents.privacy);
    assert.match(safety, /support@fishki-med\.com/);
    assert.match(safety, /nie musisz podawać tych danych|may omit these details/);
    assert.match(safety, /dokładne i kompletne|accurate and complete/);
    assert.match(privacy, /zachować kopię fiszek|keep a copy of your flashcards/);
    assert.match(privacy, /wyłącznie zgłoszone treści|only reported content/);
    assert.doesNotMatch(safety + privacy, /\bOCR\b|manual review before sharing|ręczną ocenę przed udostępnieniem/i);
    assert.match(documents.terms.lastUpdated, /2026-12-25\.1/);
  }
});
