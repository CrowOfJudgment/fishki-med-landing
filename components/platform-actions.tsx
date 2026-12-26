"use client";

import Image from "next/image";
import { useRef } from "react";
import { useLocale, useT } from "@/lib/i18n-context";
import { ANDROID_SECTION, APP_STORE_URL, localizedPath, type SitePlatform } from "@/lib/site";
import Icon from "./ui/icon";
import { AndroidSignup } from "./cta";

function AppStoreCode() {
  const { hero, header } = useT();
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <div className="store-code">
      <button type="button" className="qr-open" aria-haspopup="dialog" aria-label={hero.qr + " · " + hero.qrAction}
        data-analytics-click="app_store_qr" data-analytics-section="hero"
        onClick={(event) => {
          // Give Safari a focus target when the modal closes.
          event.currentTarget.focus({ preventScroll: true });
          dialog.current?.showModal();
        }}>
        <Image unoptimized src="/images/ios-qr.svg" alt="" width={116} height={116} loading="eager" />
        <span>{hero.qr} <Icon name="expand" size={14} /></span>
      </button>
      <dialog ref={dialog} aria-labelledby="qr-title" aria-describedby="qr-body"
        className="qr-dialog" onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}>
        <div>
          <button type="button" className="round-control" aria-label={header.close} onClick={() => dialog.current?.close()}>
            <Icon name="close" />
          </button>
          <h2 id="qr-title" className="display">{hero.qrTitle}</h2>
          <p id="qr-body">{hero.qrBody}</p>
          <Image unoptimized src="/images/ios-qr.svg" alt={hero.qr} width={259} height={259} />
          <a href={APP_STORE_URL} className="action" data-analytics-click="app_store" data-analytics-section="qr">
            <Icon name="apple" />{hero.appStore}
          </a>
        </div>
      </dialog>
      <noscript><style>{".qr-open span { display: none; }"}</style></noscript>
    </div>
  );
}

export default function PlatformActions({ platform, section = "hero" }: {
  platform: SitePlatform;
  section?: "hero" | "closing" | "plans";
}) {
  const { hero } = useT();
  const locale = useLocale();
  const home = section === "plans" ? localizedPath("/", locale) : "";
  const android = platform === "android";
  const opening = section === "hero";
  const ios = (
    <a key="ios" href={APP_STORE_URL} data-analytics-click="app_store" data-analytics-section={section}
      className={android ? "action secondary" : "action"}>
      <Icon name="apple" size={23} />{hero.appStore}
    </a>
  );
  const testing = (
    <a key="android" href={home + ANDROID_SECTION} data-analytics-click="android_test" data-analytics-section={section}
      className={android ? "action" : "action secondary"}>
      <Icon name="android" size={25} />{hero.android}
    </a>
  );

  if (android && opening) return <AndroidSignup inline />;

  return (
    <div className="platform-actions" data-platform={platform}>
      {opening && platform === "desktop" && <AppStoreCode />}
      <div className="action-row">
        {opening && platform === "ios" ? ios : android ? [testing, ios] : [ios, testing]}
      </div>
    </div>
  );
}
