"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useLocale, useT } from "@/lib/i18n-context";
import { localizedPath, SUPPORT_EMAIL } from "@/lib/site";
import { normalizeTesterEmail, MAX_TESTER_EMAIL_LENGTH } from "@/lib/android-testers";
import { trackLanding } from "./click-analytics";

type FormStatus = "idle" | "sending" | "received" | "invalid" | "error";

export default function AndroidTesting() {
  const copy = useT().androidTesting;
  const locale = useLocale();
  const [status, setStatus] = useState<FormStatus>("idle");
  const started = useRef(false);
  const sending = useRef(false);
  const emailInput = useRef<HTMLInputElement>(null);

  function start() {
    if (started.current) return;
    started.current = true;
    trackLanding("android_form_start", "android");
  }

  function invalid() {
    start();
    setStatus("invalid");
    trackLanding("android_form_error", "android");
    emailInput.current?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    start();
    const data = new FormData(event.currentTarget);
    const email = normalizeTesterEmail(data.get("email"));
    if (!email) {
      invalid();
      return;
    }

    sending.current = true;
    setStatus("sending");
    try {
      const response = await fetch("/api/android-testers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website: data.get("website") ?? "" }),
        signal: AbortSignal.timeout(10000),
      });
      const reply = await response.json();
      if (response.ok && reply.code === "received") {
        setStatus("received");
        trackLanding("android_form_success", "android");
      } else if (reply.code === "invalid_email") {
        invalid();
      } else {
        throw new Error("Signup failed");
      }
    } catch {
      setStatus("error");
      trackLanding("android_form_error", "android");
    } finally {
      sending.current = false;
    }
  }

  return (
    <section id="android-testing" className="scroll-mt-24 py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-8 rounded-[2.25rem] border border-[#B9DDD5] bg-[#E7F1EE] p-5 shadow-[0_30px_90px_rgba(39,77,83,0.1)] sm:p-9 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="font-display text-3xl font-semibold leading-tight text-balance sm:text-4xl">{copy.title}</h2>
            <p className="mt-4 leading-7 text-[#274D53]">{copy.description}</p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-[#274D53] marker:text-[#0F766E]">
              {copy.benefits.map((benefit: string) => <li key={benefit}>{benefit}</li>)}
            </ul>
          </div>
          <div className="rounded-3xl border border-[#B9DDD5] bg-white p-5 sm:p-6">
            {status !== "received" && (
              <form className="android-test-form" method="post" action="/api/android-testers" onSubmit={submit} noValidate aria-busy={status === "sending"}>
                <label htmlFor="tester-email" className="block font-semibold">{copy.emailLabel}</label>
                <p id="tester-email-hint" className="mt-1 text-sm leading-6 text-[#274D53]">{copy.emailHint}</p>
                <input id="tester-email" name="email" type="email" autoComplete="email" required
                  maxLength={MAX_TESTER_EMAIL_LENGTH} ref={emailInput}
                  aria-describedby={status === "invalid" ? "tester-email-hint tester-error" : "tester-email-hint"}
                  aria-invalid={status === "invalid" || undefined}
                  onChange={() => {
                    start();
                    if (status === "invalid" || status === "error") setStatus("idle");
                  }}
                  className="mt-3 min-h-12 w-full rounded-xl border-[#5D797D] bg-[#F4F7F5] text-base text-[#002838]"
                />
                <div hidden>
                  <label htmlFor="tester-website">Website</label>
                  <input id="tester-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
                </div>
                <p className="mt-3 text-xs leading-5 text-[#274D53]">
                  {copy.privacyNote}{" "}
                  <Link href={localizedPath("/privacy", locale)} className="font-semibold underline underline-offset-2">{copy.privacyLink}</Link>
                </p>
                <button type="submit" disabled={status === "sending"}
                  className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#002838] disabled:opacity-70 sm:w-auto">
                  {status === "sending" ? copy.sending : copy.submit}
                </button>
              </form>
            )}
            <noscript><style>{".android-test-form { display: none; }"}</style><p className="text-sm">{copy.noScript} <a className="underline" href={`mailto:${SUPPORT_EMAIL}?subject=Fishki%20Android%20testing`}>{SUPPORT_EMAIL}</a>.</p></noscript>
            <div role="status" aria-live="polite">
              {status === "received" && <><p className="font-semibold">{copy.received}</p><p className="mt-2 text-sm leading-6 text-[#274D53]">{copy.nextSteps}</p></>}
            </div>
            <div role="alert">
              {status === "invalid" && <p id="tester-error" className="mt-3 text-sm font-medium text-[#982D32]">{copy.invalid}</p>}
              {status === "error" && (
                <p className="mt-3 text-sm leading-6 text-[#982D32]">
                  {copy.error} <a className="break-all font-semibold underline" href={`mailto:${SUPPORT_EMAIL}?subject=Fishki%20Android%20testing`}>{SUPPORT_EMAIL}</a>.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
