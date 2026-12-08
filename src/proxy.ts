import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/content/projects";
import { basePath, isLocale } from "@/i18n/routing";

const pages = new Set(["/", "/contact", "/mentions-legales", "/projets", "/projets/opengraph-image",
  ...projects.flatMap(({ slug }) => ["/projets/" + slug, "/projets/" + slug + "/opengraph-image"]),
]);

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const segment = url.pathname.split("/")[1];
  const path = basePath(url.pathname);
  if (isLocale(segment) && path === "/introuvable") return NextResponse.next({ status: 404 });
  const locale = isLocale(segment) ? segment : "fr";
  if (!pages.has(path)) {
    url.pathname = "/" + locale + "/introuvable";
    return NextResponse.rewrite(url, { status: 404 });
  }
  if (!isLocale(segment)) {
    url.pathname = "/fr" + (path === "/" ? "" : path);
    return NextResponse.rewrite(url);
  }
}

export const config = { matcher: ["/((?!_next|api/|brand-card$|opengraph-image$|.*\\.[^/]+$).*)"] };
