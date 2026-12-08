export const locales = ["fr", "en", "ar"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function basePath(path: string) {
  return path.replace(/^\/(?:fr|en|ar)(?=\/|$)/, "") || "/";
}

export function localePath(locale: Locale, path: string) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (locale === "fr") return path;
  return "/" + locale + (path === "/" ? "" : path.replace(/^\/(?=[#?])/, ""));
}

export function alternates(locale: Locale, path: string) {
  return {
    canonical: localePath(locale, path),
    languages: Object.fromEntries([...locales.map((lang) => [lang, localePath(lang, path)]), ["x-default", path]]),
  };
}
