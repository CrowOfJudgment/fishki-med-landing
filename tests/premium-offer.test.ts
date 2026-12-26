import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { describePlans, validOffer } from "../lib/premium-offer.ts";

const keys = [
  "activeExamPlans",
  "advancedStatistics",
  "examReadiness",
  "reviewForecast",
];
const copy = (label: string) => ({
  title: label,
  benefit: label + " benefit",
  detail: label + " detail",
});
const offer = {
  revision: 42,
  features: keys.map((key, i) => ({
    key,
    freeLimit: [3, null, 0, 0][i],
    pl: copy("PL" + i),
    en: copy("EN" + i),
  })),
};
for (const locale of ["pl", "en"] as const) {
  const base = JSON.parse(
    readFileSync(
      new URL(`../messages/${locale}.json`, import.meta.url),
      "utf8",
    ),
  );
  const documents = JSON.parse(
    readFileSync(
      new URL(`../messages/legal-${locale}.json`, import.meta.url),
      "utf8",
    ),
  );
  test(
    locale +
      " comparison, FAQ, subscription and general terms use one revision",
    () => {
      const page = describePlans(base, locale, offer);
      const prefix = locale.toUpperCase();
      const rows = page.messages.premium.sections.at(-1)!.rows;
      assert.equal(rows[1][1], page.messages.premium.fullAccess);
      assert.equal(rows[2][1], "—");
      assert.match(rows[0][1], /3/);
      assert.match(page.scope!, /42/);
      assert.match(page.scope!, new RegExp(prefix + "3 benefit"));
      assert.match(
        page.messages.premium.summary.free,
        new RegExp(prefix + "1 benefit"),
      );
      assert.doesNotMatch(
        page.messages.premium.summary.paid,
        new RegExp(prefix + "1 benefit"),
      );
      assert.match(
        page.messages.faq.items.find((i) => i.link === "premium")!.answer,
        new RegExp(prefix + "2 benefit"),
      );
      for (const doc of [documents.terms, documents.premiumTerms])
        assert.equal(
          doc.sections
            .flatMap((s: { blocks: unknown[] }) => s.blocks)
            .filter((b: { premiumScope?: boolean }) => b.premiumScope).length,
          1,
        );
      assert.notEqual(page.messages, base);
      assert.equal(
        describePlans(base, locale, {
          ...offer,
          features: offer.features.map((f) => ({ ...f, freeLimit: null })),
        }).selling,
        false,
      );
    },
  );
  test(
    locale +
      " distinguishes no events from unlimited access, without a stale lifetime rule",
    () => {
      for (const limit of [0, null]) {
        const updated = {
          ...offer,
          features: offer.features.map((f, i) =>
            i === 0 ? { ...f, freeLimit: limit } : f,
          ),
        };
        const page = describePlans(base, locale, updated);
        const eventRow = page.messages.premium.sections.at(-1)!.rows[0];
        assert.equal(eventRow[1], limit === null ? eventRow[2] : "—");
        assert.doesNotMatch(
          page.scope!,
          /na konto|per account|nie odnawia|does not reset/,
        );
        assert.match(
          page.scope!,
          limit === null
            ? /bez limitu|unlimited events/
            : /wymaga planu Premium|requires Premium/,
        );
      }
    },
  );
  test(
    locale + " no invented stale benefits during outages or invalid edits",
    () => {
      for (const bad of [
        null,
        { ...offer, features: keys.map(() => offer.features[0]) },
        { ...offer, revision: -1 },
      ]) {
        assert.equal(validOffer(bad), false);
        const page = describePlans(base, locale, bad);
        assert.equal(page.selling, false);
        assert.equal(page.scope, undefined);
        assert.doesNotMatch(
          page.messages.premium.summary.free,
          /jednego wydarzenia|one planner event/,
        );
      }
    },
  );
}
