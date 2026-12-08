import type { Metadata } from "next";
import { site } from "@/content/site";
import { alternates, localePath } from "./routing";
import { getLanguage } from "./server";

export async function pageMetadata(path: string, heading: string, summary: string, article = false): Promise<Metadata> {
  const { locale, translate } = await getLanguage();
  const title = translate(heading);
  const description = translate(summary);
  const shareTitle = path === "/" ? `${site.name} | ${title}` : `${title} | ${site.name}`;
  const images = locale === "fr" && path.startsWith("/projets") ? undefined :
    [{ url: locale === "fr" ? "/opengraph-image" : "/brand-card", alt: site.name, width: 1200, height: 630 }];
  return {
    title: { absolute: shareTitle }, description, alternates: alternates(locale, path),
    openGraph: {
      type: article ? "article" : "website", title: shareTitle, description,
      siteName: site.name, url: localePath(locale, path), locale: { fr: "fr_FR", en: "en_GB", ar: "ar_DZ" }[locale], images,
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
  };
}
