"use client";
import Link from "next/link";
import { useLanguage } from "./client";
import { localePath } from "./routing";

export default function LocaleLink({ href, ...props }: React.ComponentProps<typeof Link>) {
  const { locale } = useLanguage();
  return <Link {...props} href={typeof href === "string" ? localePath(locale, href) : href} />;
}
