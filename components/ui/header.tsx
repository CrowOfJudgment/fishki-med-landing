"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./logo";
import Icon from "./icon";
import { useLocale, useT } from "@/lib/i18n-context";
import { ANDROID_SECTION, APP_STORE_URL, localizedPath, unlocalizedPath } from "@/lib/site";

export default function Header({ android }: { android: boolean }) {
  const t = useT();
  const locale = useLocale();
  const path = unlocalizedPath(usePathname());
  const home = path === "/" ? "" : localizedPath("/", locale);
  const targetLocale = locale === "pl" ? "en" : "pl";
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !toggle.current?.closest("header")?.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  function closeMenu() {
    setOpen(false);
    toggle.current?.focus();
  }

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) closeMenu();
    }} onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <a href="#main" className="skip">{t.header.skip}</a>
      <div className="wrap header-row" onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
      }}>
        <Logo />
        <button ref={toggle} type="button" className="nav-toggle round-control" aria-expanded={open}
          aria-controls="navigation" aria-label={open ? t.header.close : t.header.menu}
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            setOpen(!open);
          }}>
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav id="navigation" aria-label={t.header.navigation} data-open={open}>
          {[
            ["#how-it-works", t.header.how],
            ["#premium", t.header.premium],
            [ANDROID_SECTION, t.header.android],
            ["#faq", t.header.faq],
          ].filter(([hash]) => !android || hash !== ANDROID_SECTION).map(([hash, label]) => (
            <a key={hash} href={home + hash}
              data-analytics-click={hash === ANDROID_SECTION ? "android_test" : hash === "#premium" ? "premium_navigation" : undefined}
              data-analytics-section="header">
              {label}
            </a>
          ))}
          {!path.startsWith("/auth/") && !path.startsWith("/preorder/") && (
            <a href={localizedPath(path, targetLocale)} className="locale-link" hrefLang={targetLocale}
              lang={targetLocale} aria-label={targetLocale.toUpperCase() + " · " + t.header.switchLanguage}>
              <Icon name="globe" size={17} />{targetLocale.toUpperCase()}
            </a>
          )}
        </nav>
        <a href={android ? home + ANDROID_SECTION : APP_STORE_URL}
          data-analytics-click={android ? "android_test" : "app_store"}
          data-analytics-section="header" className="action header-action">
          {android ? t.header.join : t.header.ios}
          <Icon name={android ? "android" : "external"} size={16} />
        </a>
      </div>
    </header>
  );
}
