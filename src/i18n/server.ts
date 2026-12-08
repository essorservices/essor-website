import { cache, use } from "react";
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale } from "./routing";
import { translator, type Messages } from "./localize";

export const getLanguage = cache(async () => {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  const messages: Messages = locale === "fr" ? {} : locale === "en"
    ? (await import("./en.json")).default : (await import("./ar.json")).default;
  return { locale, messages, translate: translator(messages) };
});

export function useLanguage() {
  return use(getLanguage());
}
