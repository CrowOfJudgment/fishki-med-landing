"use client";

import { createContext, useContext } from "react";
import { getMessages, type Locale, type Messages } from "./i18n";

const I18nContext = createContext<{
  locale: Locale;
  messages: Messages;
} | null>(null);

export function I18nProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const t = getMessages(locale);

  return (
    <I18nContext.Provider value={{ locale, messages: t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useT() {
  return useContext(I18nContext)?.messages ?? getMessages("en");
}

export function useLocale() {
  return useContext(I18nContext)?.locale ?? "en";
}
