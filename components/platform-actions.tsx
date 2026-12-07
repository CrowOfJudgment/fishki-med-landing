"use client";

import { useState } from "react";
import { useLocale, useT } from "@/lib/i18n-context";
import { ANDROID_SECTION, APP_STORE_URL } from "@/lib/site";

const badgeLocales = { en: "en-us", pl: "pl-pl" };

export default function PlatformActions({ android }: { android: boolean }) {
  const { hero } = useT();
  const locale = useLocale();
  const [badgeFailed, setBadgeFailed] = useState(false);

  const appStore = (
    <div key="ios" className="flex flex-col items-center gap-2">
      <a href={APP_STORE_URL} aria-label={hero.appStore} data-analytics-click="app_store"
        data-analytics-section="hero" className="inline-flex min-h-12 items-center justify-center rounded-lg">
        {badgeFailed ? (
          <span className="inline-flex min-h-12 items-center rounded-lg bg-[#002838] px-4 text-sm font-semibold text-white">
            {hero.appStore}
          </span>
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={`https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/${badgeLocales[locale]}?size=250x83`}
            width="150" height="50" alt={hero.appStore}
            referrerPolicy="no-referrer" onError={() => setBadgeFailed(true)}
            className="h-[50px] w-[150px] object-contain"
          />
        )}
      </a>
      <p className="text-sm text-[#274D53]">{hero.iosAvailability}</p>
    </div>
  );

  const androidTest = (
    <div key="android" className="flex flex-col items-center gap-2">
      <a href={ANDROID_SECTION} data-analytics-click="android_test" data-analytics-section="hero"
        className={`inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#0F766E] px-5 py-3 text-sm font-semibold transition ${android
          ? "bg-[#0F766E] text-white hover:bg-[#002838]"
          : "text-[#0F766E] hover:bg-[#E7F1EE]"}`}>
        {hero.android}
      </a>
      <p className="text-sm text-[#274D53]">{hero.androidAvailability}</p>
    </div>
  );

  return (
    <div className="mt-8 flex flex-wrap items-start justify-center gap-x-6 gap-y-4">
      {android ? [androidTest, appStore] : [appStore, androidTest]}
    </div>
  );
}
