"use client";
import { createContext, useContext, useMemo } from "react";
import { translator, type Messages } from "./localize";
import type { Locale } from "./routing";

const Context = createContext({ locale: "fr" as Locale, translate: translator({}) });

export function LanguageProvider({ locale, messages, children }: {
  locale: Locale; messages: Messages; children: React.ReactNode;
}) {
  const value = useMemo(() => ({ locale, translate: translator(messages) }), [locale, messages]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export const useLanguage = () => useContext(Context);
