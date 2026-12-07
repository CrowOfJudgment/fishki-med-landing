export const MAX_TESTER_EMAIL_LENGTH = 254;

export function normalizeTesterEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  const local = email.split("@")[0];
  const valid = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;
  return email.length <= MAX_TESTER_EMAIL_LENGTH && local.length <= 64 && valid.test(email)
    ? email
    : null;
}

export async function registerAndroidTester(email: string) {
  const { ANDROID_TESTERS_SUPABASE_URL: url, ANDROID_TESTERS_SUPABASE_SECRET: secret } =
    process.env;
  if (!url || !secret) throw new Error("Android tester storage is unavailable");

  const endpoint = new URL("/rest/v1/android_test_signups", url);
  endpoint.searchParams.set("on_conflict", "email");
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      apikey: secret,
      ...(!secret.startsWith("sb_secret_") && { Authorization: `Bearer ${secret}` }),
      "Content-Type": "application/json",
      Prefer: "resolution=ignore-duplicates,return=minimal",
    },
    body: JSON.stringify({ email }),
    signal: AbortSignal.timeout(6000),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Android tester storage rejected the request");
}
