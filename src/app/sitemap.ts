import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { locales, localePath } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/projets", ...projects.map((p) => "/projets/" + p.slug), "/contact", "/mentions-legales"];
  const absolute = (path: string) => new URL(path, site.url).toString();
  return paths.flatMap((path) => {
    const languages = Object.fromEntries([...locales.map((locale) => [locale, absolute(localePath(locale, path))]), ["x-default", absolute(path)]]);
    return locales.map((locale) => ({
      url: languages[locale], alternates: { languages },
      changeFrequency: path === "/" || path === "/projets" ? "monthly" as const : "yearly" as const,
      priority: path === "/" ? 1 : path === "/projets" ? 0.8 : path === "/contact" ? 0.7 : path === "/mentions-legales" ? 0.2 : 0.6,
    }));
  });
}
