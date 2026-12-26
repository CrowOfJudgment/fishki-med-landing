import type { Locale, Messages } from "./i18n";

const keys = [
  "activeExamPlans",
  "advancedStatistics",
  "examReadiness",
  "reviewForecast",
] as const;
type Copy = { title: string; benefit: string; detail: string };
type Feature = {
  key: (typeof keys)[number];
  freeLimit: number | null;
  pl: Copy;
  en: Copy;
};
type Offer = { revision: number; features: Feature[] };

function validCopy(c: Copy | undefined) {
  return (
    c &&
    [c.title, c.benefit, c.detail].every(
      (v, i) =>
        typeof v === "string" &&
        v.trim().length > 0 &&
        v.length <= [64, 80, 240][i],
    )
  );
}

export function validOffer(value: unknown): value is Offer {
  const offer = value as Offer | null;
  return (
    !!offer &&
    Number.isSafeInteger(offer.revision) &&
    offer.revision > 0 &&
    Array.isArray(offer.features) &&
    offer.features.length === keys.length &&
    offer.features.every(
      (f) =>
        f &&
        keys.includes(f.key) &&
        validCopy(f.pl) &&
        validCopy(f.en) &&
        (f.freeLimit === null ||
          f.freeLimit === 0 ||
          (f.key === "activeExamPlans" &&
            Number.isInteger(f.freeLimit) &&
            f.freeLimit > 0 &&
            f.freeLimit <= 200)),
    ) &&
    new Set(offer.features.map((f) => f.key)).size === keys.length
  );
}

// Project one response onto every current plan description, never archived preorder terms.
export function describePlans(
  messages: Messages,
  locale: Locale,
  input: unknown,
) {
  if (!validOffer(input)) return { messages, scope: undefined, selling: false };
  const result = structuredClone(messages);
  const pl = locale === "pl";
  const { premium, faq } = result;
  const event = input.features.find((f) => f.key === "activeExamPlans")!;
  const unlimited = pl ? "Bez limitu" : "Unlimited";
  const allowance = (n: number) => (pl ? `${n} na konto` : `${n} per account`);
  const extra = input.features.filter((f) => f.freeLimit !== null);
  const included = input.features.filter(
    (f) => f.freeLimit === null && f !== event,
  );
  const benefits = (items: Feature[]) =>
    items.map((f) => f[locale].benefit.trim().replace(/\.$/, ""));
  const names = (items: Feature[]) =>
    new Intl.ListFormat(locale).format(
      benefits(items).map((name) => (pl ? `„${name}”` : `“${name}”`)),
    );
  const eventRule =
    event.freeLimit === null
      ? pl
        ? "W planie Free możesz dodawać wydarzenia bez limitu."
        : "Free includes unlimited events."
      : event.freeLimit === 0
        ? pl
          ? "Dodawanie wydarzeń wymaga planu Premium."
          : "Adding events requires Premium."
        : pl
          ? `W planie Free limit wydarzeń z nauką lub bez wynosi ${allowance(event.freeLimit)}.`
          : `Free limits events with or without study to ${allowance(event.freeLimit)}.`;
  const retained = event.freeLimit
    ? pl
      ? " Zakończenie lub usunięcie wydarzenia nie odnawia limitu."
      : " Finishing or deleting an event does not reset this limit."
    : "";
  const available = included.length
    ? (pl ? " Plan Free obejmuje też " : " Free also includes ") +
      names(included) +
      "."
    : "";
  const allFree = pl
    ? "Wszystkie funkcje są dostępne w planie Free."
    : "All features are included in Free.";
  premium.summary.free += " " + eventRule + available;
  premium.summary.paid = extra.length
    ? benefits(extra).join(". ") + "."
    : allFree;
  const paid = extra.length
    ? (pl ? "Plan Premium dodatkowo obejmuje " : "Premium also includes ") +
      names(extra) +
      "."
    : allFree;
  const differences = eventRule + retained + available + " " + paid;
  const item = faq.items.find((i) => i.link === "premium");
  if (item) item.answer = differences;
  premium.sections.push({
    title: pl ? "Planowanie i statystyki" : "Planning and statistics",
    rows: input.features.map((f) => {
      const full = f === event ? unlimited : premium.fullAccess;
      return [
        f[locale].title,
        f.freeLimit === null
          ? full
          : f.freeLimit === 0
            ? "—"
            : allowance(f.freeLimit),
        full,
      ];
    }),
  });
  const version = pl ? "Wersja oferty" : "Offer revision";
  return {
    messages: result,
    scope: `${differences} ${version} ${input.revision}.`,
    selling: extra.length > 0,
  };
}
