import { getLanguage } from "@/i18n/server";
import { LanguageProvider } from "@/i18n/client";
import { locales } from "@/i18n/routing";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Mono, DM_Sans, Noto_Sans_Arabic } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { OrganizationJsonLd } from "@/components/seo/json-ld";
import { Providers } from "@/components/providers/providers";
import { site } from "@/content/site";
import "../globals.css";

const arabic = Noto_Sans_Arabic({ variable: "--font-arabic", subsets: ["arabic"], preload: false, display: "swap" });

const display = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

const sans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const mono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
};

export const viewport: Viewport = {
  themeColor: "#E3ECFF",
  colorScheme: "light",
};

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, messages, translate } = await getLanguage();
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${display.variable} ${sans.variable} ${mono.variable} ${locale === "ar" ? arabic.variable : ""}`} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">
        <LanguageProvider locale={locale} messages={messages}>
          <OrganizationJsonLd />
          <a
            href="#contenu"
            className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-navy px-5 py-3 font-semibold text-white transition-transform focus-visible:translate-y-0"
          >
            {translate("Aller au contenu")}
          </a>
          <Providers>
            <Header />
            <main id="contenu" className="flex flex-1 flex-col gap-2 pb-2 pt-2 sm:gap-3 sm:pb-3 sm:pt-3">
              {children}
            </main>
            <Footer />
          </Providers>
        </LanguageProvider>
      </body>
    </html>
  );
}
