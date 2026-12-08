import { isLocale, localePath } from "@/i18n/routing";
import type { Messages } from "@/i18n/localize";

// A route handler can send both a complete, readable document and a 404 before streaming.
export async function GET(_request: Request, { params }: RouteContext<"/[lang]/introuvable">) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "fr";
  const messages: Messages = locale === "fr" ? {} : locale === "en"
    ? (await import("@/i18n/en.json")).default : (await import("@/i18n/ar.json")).default;
  const t = (key: string) => messages[key] ?? key;
  const title = t("Page introuvable");
  const html = `<!doctype html>
<html lang="${locale}" dir="${locale === "ar" ? "rtl" : "ltr"}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${title} | essor</title>
<style>
*{box-sizing:border-box}body{margin:0;padding:clamp(.5rem,1vw,1rem);background:#e3ecff;color:#0f1045;font:1.125rem/1.55 system-ui,sans-serif}
main{min-height:calc(100svh - 2rem);padding:clamp(1.5rem,6vw,6rem);border-radius:2rem;background:white;display:flex;flex-direction:column;align-items:flex-start}
img{width:7rem}section{margin:auto 0;padding:3rem 0;max-width:52rem}small{font-weight:600}h1{font-size:clamp(2.5rem,6vw,6rem);line-height:1.15;margin:1rem 0}p{max-width:40rem}
nav{display:flex;flex-wrap:wrap;gap:.75rem;margin-top:2rem}nav a{border:1px solid #0f1045;border-radius:3rem;padding:.7rem 1.25rem;color:inherit;text-decoration:none}nav a:first-child{background:#0f1045;color:white}a:focus-visible{outline:3px solid #ff5c5c;outline-offset:3px}
</style></head><body><main><a href="${localePath(locale, "/")}"><img src="/brand/essor-logo.svg" alt="essor"></a>
<section><small>404 · ${title}</small><h1>${t("Cette page a pris son essor… un peu trop loin.")}</h1>
<p>${t("Le lien est peut-être ancien, ou l’adresse contient une petite faute de frappe. Le reste du site, lui, est bien à sa place.")}</p>
<nav><a href="${localePath(locale, "/")}">${t("Retour à l’accueil")}</a><a href="${localePath(locale, "/projets")}">${t("Voir les projets")}</a></nav>
</section></main></body></html>`;
  return new Response(html, { status: 404, headers: { "Content-Type": "text/html; charset=utf-8" } });
}
