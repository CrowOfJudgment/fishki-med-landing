import { normalizeTesterEmail, registerAndroidTester } from "../../../lib/android-testers.ts";

const MAX_BODY_BYTES = 2048;

function result(code: string, status: number) {
  return Response.json({ code }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (request.headers.get("sec-fetch-site") === "cross-site" ||
      (origin && new URL(request.url).origin !== origin)) {
    return result("invalid", 403);
  }

  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return result("invalid", 415);
  }

  let payload: { email?: unknown; website?: unknown };
  try {
    if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES || !request.body) {
      return result("invalid", 413);
    }
    const reader = request.body.getReader();
    const decoder = new TextDecoder();
    let size = 0;
    let body = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        return result("invalid", 413);
      }
      body += decoder.decode(value, { stream: true });
    }
    payload = JSON.parse(body + decoder.decode());
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return result("invalid", 400);
    }
  } catch {
    return result("invalid", 400);
  }

  if (payload.website) return result("received", 200);
  const email = normalizeTesterEmail(payload.email);
  if (!email) return result("invalid_email", 400);

  try {
    await registerAndroidTester(email);
    // Duplicate and new applications have the same response to protect tester addresses.
    return result("received", 200);
  } catch {
    return result("unavailable", 503);
  }
}
