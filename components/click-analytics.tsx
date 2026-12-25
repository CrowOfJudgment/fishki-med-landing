"use client";

import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/next";
import { track } from "@vercel/analytics";
import { analyticsUrl } from "@/lib/site";

export function trackLanding(target: string, section: string) {
  if (analyticsUrl(window.location.pathname, window.location.origin)) {
    track("Landing Interaction", { target, section });
  }
}

export default function SiteAnalytics() {
  useEffect(() => {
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
      document.removeEventListener("click", handleClick, { capture: true });
      document.removeEventListener("auxclick", handleClick, { capture: true });
    };
  }, []);

  return (
    <Analytics beforeSend={(event) => {
      const url = analyticsUrl(event.url, window.location.origin);
      return url ? { ...event, url } : null;
    }} />
  );
}
