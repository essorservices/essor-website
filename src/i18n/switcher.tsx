"use client";
import { useLanguage } from "./client";
import { basePath, isLocale, localePath, locales, type Locale } from "./routing";

const names = { fr: "Français", en: "English", ar: "العربية" };

function switchTo(language: Locale) {
  window.location.assign(localePath(language, basePath(location.pathname)) + location.search + location.hash);
}

export function LanguageSwitcher({ dark }: { dark: boolean }) {
  const { locale, translate } = useLanguage();
  return (
    <span className={`relative flex h-12 min-w-[4.25rem] items-center justify-center gap-1.5 rounded-full border border-current/20 px-3.5 text-sm font-semibold leading-none lg:h-10 lg:min-w-0 lg:gap-2 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-coral ${dark ? "text-white" : "text-navy"}`}>
      <span aria-hidden="true" dir="ltr" className="lg:hidden">{locale.toUpperCase()}</span>
      <span aria-hidden="true" className="hidden lg:inline">{names[locale]}</span>
      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="m2 4 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <select
        aria-label={translate("Langue du site")}
        value={locale}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        onChange={(event) => {
          const language = event.target.value;
          if (isLocale(language)) switchTo(language);
        }}
      >
        {locales.map((language) => (
          <option key={language} value={language} lang={language} className="bg-white text-navy">{names[language]}</option>
        ))}
      </select>
    </span>
  );
}
