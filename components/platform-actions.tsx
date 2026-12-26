"use client";

import Image from "next/image";
import { useRef } from "react";
import { useLocale, useT } from "@/lib/i18n-context";
import { ANDROID_SECTION, APP_STORE_URL, localizedPath } from "@/lib/site";
import Icon from "./ui/icon";

export default function PlatformActions({ android, section = "hero" }: {
  android: boolean;
  section?: "hero" | "closing" | "plans";
}) {
  const { hero, header } = useT();
  const locale = useLocale();
  const home = section === "plans" ? localizedPath("/", locale) : "";
  const dialog = useRef<HTMLDialogElement>(null);
  const ios = (
    <a key="ios" href={APP_STORE_URL} data-analytics-click="app_store" data-analytics-section={section}
      className={android ? "action secondary" : "action"}>
      <Icon name="apple" size={22} />{hero.appStore}
    </a>
  );
  const testing = (
    <a key="android" href={home + ANDROID_SECTION} data-analytics-click="android_test" data-analytics-section={section}
      className={android ? "action" : "action secondary"}>
      <Icon name="android" size={24} />{hero.android}
    </a>
  );

  return (
    <div className="platform-actions">
      <div className="action-row">{android ? [testing, ios] : [ios, testing]}</div>
      {section === "hero" && (
        <div className="action-notes">
          <span><Icon name="check" size={18} />{hero.free}</span>
          {!android && (
            <>
              <button type="button" className="qr-open" aria-haspopup="dialog"
                data-analytics-click="app_store_qr" data-analytics-section={section}
                onClick={(event) => {
                  // Safari does not focus clicked buttons. Give the dialog a return target.
                  event.currentTarget.focus({ preventScroll: true });
                  dialog.current?.showModal();
                }}>
                <Icon name="qr" size={17} />{hero.qr}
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
                  <Image unoptimized src="/images/ios-qr.svg" alt={hero.qr} width={222} height={222} />
                  <a href={APP_STORE_URL} className="action" data-analytics-click="app_store" data-analytics-section="qr">
                    <Icon name="apple" />{hero.appStore}
                  </a>
                </div>
              </dialog>
              <noscript><style>{".qr-open { display: none !important }"}</style></noscript>
            </>
          )}
        </div>
      )}
    </div>
  );
}
