"use client";

import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/next";
import { track } from "@vercel/analytics";
import { indexedPaths, unlocalizedPath } from "@/lib/site";
import { useT } from "@/lib/i18n-context";

const preferenceKey = "fishki.website-analytics";
const preferenceEvent = "fishki-analytics-preference";

function approved() {
  try {
    return localStorage.getItem(preferenceKey) === "allowed";
  } catch {
    return false;
  }
}

function analyticsPath() {
  const path = window.location.pathname;
  return indexedPaths.some((entry) => entry === unlocalizedPath(path)) ? path : null;
}

export function trackLanding(target: string, section: string) {
  if (approved() && analyticsPath()) track("Landing Interaction", { target, section });
}

export function AnalyticsPreference() {
  const t = useT();
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const sync = () => setAllowed(approved());
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function toggle() {
    try {
      if (allowed) localStorage.removeItem(preferenceKey);
      else localStorage.setItem(preferenceKey, "allowed");
      setAllowed(approved());
      window.dispatchEvent(new Event(preferenceEvent));
    } catch {
      setAllowed(false);
    }
  }

  return (
    <button type="button" aria-pressed={allowed} onClick={toggle}
      className="mt-4 min-h-11 text-left text-sm font-medium text-[#0F766E] underline underline-offset-2">
      {t.footer.analytics}<span aria-hidden="true"> · {allowed ? t.footer.analyticsOn : t.footer.analyticsOff}</span>
    </button>
  );
}

export default function SiteAnalytics() {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const sync = () => setAllowed(approved());
    sync();
    window.addEventListener(preferenceEvent, sync);
    window.addEventListener("storage", sync);
    const handleClick = (event: MouseEvent) => {
      if (event.type === "auxclick" && event.button !== 1) return;
      const element = event.target instanceof Element
        ? event.target.closest<HTMLElement>("[data-analytics-click]")
        : null;
      if (element?.dataset.analyticsClick) {
        trackLanding(element.dataset.analyticsClick, element.dataset.analyticsSection ?? "navigation");
      }
    };
    document.addEventListener("click", handleClick, { capture: true });
    document.addEventListener("auxclick", handleClick, { capture: true });
    return () => {
      window.removeEventListener(preferenceEvent, sync);
      window.removeEventListener("storage", sync);
      document.removeEventListener("click", handleClick, { capture: true });
      document.removeEventListener("auxclick", handleClick, { capture: true });
    };
  }, []);

  return allowed ? (
    <Analytics beforeSend={(event) => {
      const path = analyticsPath();
      return approved() && path ? { ...event, url: new URL(path, window.location.origin).href } : null;
    }} />
  ) : null;
}
