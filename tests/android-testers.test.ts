import assert from "node:assert/strict";
import test from "node:test";
import { POST } from "../app/api/android-testers/route.ts";
import { normalizeTesterEmail } from "../lib/android-testers.ts";

const endpoint = "https://fishki-med.com/api/android-testers";

function request(body: string, headers: HeadersInit = {}) {
  const requestHeaders = new Headers(headers);
  if (!requestHeaders.has("Content-Type")) requestHeaders.set("Content-Type", "application/json");
  return new Request(endpoint, { method: "POST", headers: requestHeaders, body });
}

test("normalizes Google account addresses, including external domains and plus aliases", () => {
  assert.equal(normalizeTesterEmail(" Hello+Android@Example.org "), "hello+android@example.org");
  for (const invalid of [null, 123, "a..b@example.org", "a@example", "a".repeat(65) + "@example.org"]) {
    assert.equal(normalizeTesterEmail(invalid), null);
  }
});

test("validates request shape, size, content type and origin", async () => {
  assert.equal((await POST(request("{}"))).status, 400);
  assert.equal((await POST(request("null"))).status, 400);
  assert.equal((await POST(request("{"))).status, 400);
  assert.equal((await POST(request("x".repeat(2049)))).status, 413);
  assert.equal((await POST(request("{}", { "Content-Type": "text/plain" }))).status, 415);
  assert.equal((await POST(request("{}", { origin: "https://example.org" }))).status, 403);
});

test("registers once, hides duplicates and handles storage errors and spam", async ({ mock }) => {
  const originalUrl = process.env.ANDROID_TESTERS_SUPABASE_URL;
  const originalSecret = process.env.ANDROID_TESTERS_SUPABASE_SECRET;
  process.env.ANDROID_TESTERS_SUPABASE_URL = "https://fishki-test.example";
  process.env.ANDROID_TESTERS_SUPABASE_SECRET = "sb_secret_test";
  const persisted = new Set<string>();
  let unavailable = false;
  const storage = mock.method(globalThis, "fetch", async (input: URL, init: RequestInit) => {
    assert.equal(input.pathname, "/rest/v1/android_test_signups");
    assert.equal(input.searchParams.get("on_conflict"), "email");
    const headers = new Headers(init.headers);
    assert.equal(headers.get("Prefer"), "resolution=ignore-duplicates,return=minimal");
    assert.equal(headers.get("apikey"), "sb_secret_test");
    const data = JSON.parse(String(init.body));
    assert.deepEqual(Object.keys(data), ["email"]);
    if (unavailable) return new Response(null, { status: 500 });
    persisted.add(data.email);
    return new Response(null, { status: 201 });
  });
  const reply = async (email: string, website = "") => {
    const response = await POST(request(JSON.stringify({ email, website }), { origin: "https://fishki-med.com" }));
    assert.equal(response.headers.get("Cache-Control"), "no-store");
    return { status: response.status, body: await response.json() };
  };

  try {
    assert.deepEqual(await reply(" INVALID "), { status: 400, body: { code: "invalid_email" } });
    assert.deepEqual(await reply("spam@example.org", "https://example.org"), { status: 200, body: { code: "received" } });
    assert.equal(storage.mock.callCount(), 0);

    const success = await reply(" Tester@example.org ");
    assert.deepEqual(success, { status: 200, body: { code: "received" } });
    assert.deepEqual(await reply("tester@example.org"), success);
    assert.deepEqual([...persisted], ["tester@example.org"]);

    unavailable = true;
    assert.deepEqual(await reply("another@example.org"), { status: 503, body: { code: "unavailable" } });
    delete process.env.ANDROID_TESTERS_SUPABASE_SECRET;
    assert.deepEqual(await reply("another@example.org"), { status: 503, body: { code: "unavailable" } });
  } finally {
    if (originalUrl === undefined) delete process.env.ANDROID_TESTERS_SUPABASE_URL;
    else process.env.ANDROID_TESTERS_SUPABASE_URL = originalUrl;
    if (originalSecret === undefined) delete process.env.ANDROID_TESTERS_SUPABASE_SECRET;
    else process.env.ANDROID_TESTERS_SUPABASE_SECRET = originalSecret;
  }
});
