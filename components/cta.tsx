"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Icon from "./ui/icon";
import { useLocale, useT } from "@/lib/i18n-context";
import { localizedPath, SUPPORT_EMAIL } from "@/lib/site";
import { normalizeTesterEmail, MAX_TESTER_EMAIL_LENGTH } from "@/lib/android-testers";
import { trackLanding } from "./click-analytics";

type FormStatus = "idle" | "sending" | "received" | "invalid" | "error";

export default function AndroidTesting() {
  const { androidTesting: copy, hero } = useT();
  const locale = useLocale();
  const [status, setStatus] = useState<FormStatus>("idle");
  const started = useRef(false);
  const sending = useRef(false);
  const emailInput = useRef<HTMLInputElement>(null);

  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "received" || status === "error") result.current?.focus();
  }, [status]);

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
    <section id="android-testing" className="android-testing" aria-labelledby="tester-title">
      <div className="wrap">
        <div>
          <p className="eyebrow"><Icon name="android" size={26} />{hero.androidAvailability}</p>
          <h2 className="display" id="tester-title">{copy.title}</h2>
          <p>{copy.description}</p>
        </div>
        <div className="signup">
          {status !== "received" && (
            <form className="android-test-form" method="post" action="/api/android-testers"
              onSubmit={submit} noValidate aria-busy={status === "sending"}>
              <label htmlFor="tester-email">{copy.emailLabel}</label>
              <p id="tester-email-hint">{copy.emailHint}</p>
              <input id="tester-email" name="email" type="email" autoComplete="email" required
                maxLength={MAX_TESTER_EMAIL_LENGTH} ref={emailInput} placeholder={copy.placeholder}
                autoCapitalize="none" spellCheck={false} readOnly={status === "sending"}
                aria-describedby={status === "invalid" ? "tester-email-hint tester-error" : "tester-email-hint"}
                aria-invalid={status === "invalid" || undefined}
                onChange={() => {
                  start();
                  if (status === "invalid" || status === "error") setStatus("idle");
                }}
              />
              <div hidden>
                <label htmlFor="tester-website">Website</label>
                <input id="tester-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              {status === "invalid" && <p role="alert" id="tester-error">{copy.invalid}</p>}
              <button type="submit" className="action" disabled={status === "sending"}>
                {status === "sending" ? copy.sending : copy.submit} <Icon name="arrow" size={19} />
              </button>
              <p>{copy.invitation}</p>
              <p className="privacy-note">
                {copy.privacyNote}{" "}
                <a href={localizedPath("/privacy", locale)} target="_blank" rel="noopener noreferrer">{copy.privacyLink}</a>
              </p>
            </form>
          )}
          <noscript><style>{".android-test-form { display: none; }"}</style>
            <p>{copy.noScript} <a href={`mailto:${SUPPORT_EMAIL}?subject=Fishki%20Android%20testing`}>{SUPPORT_EMAIL}</a>.</p>
          </noscript>
          <div ref={result} tabIndex={-1} role="status" aria-live="polite">
            {status === "received" && <>
              <h3><Icon name="check" />{copy.received}</h3>
              <p>{copy.nextSteps}</p>
            </>}
            {status === "error" && (
              <p role="alert">
                {copy.error} <a href={`mailto:${SUPPORT_EMAIL}?subject=Fishki%20Android%20testing`}>{SUPPORT_EMAIL}</a>.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
