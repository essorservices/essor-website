import { useLanguage } from "#language";
import { services } from "@/content/services";
import { site, socialLinks } from "@/content/site";

/**
 * schema.org description of the agency, rendered once in the root layout.
 * Optional fields (e-mail, phone, area, social profiles) only appear once filled in `site`.
 */
export function OrganizationJsonLd() {
  const { translate } = useLanguage();
  const localSite = translate(site);
  const localServices = translate(services);
  const localSocialLinks = translate(socialLinks);
  const { email, phone, city } = localSite.contact;
  const absolute = (path: string) => new URL(path, localSite.url).toString();

  const data = {
    "@context": "https://schema.org",
    // TODO: switch back to "ProfessionalService" (a LocalBusiness) with a PostalAddress `address`
    // once the agency address is filled in; Google requires it for that type.
    "@type": "Organization",
    "@id": absolute("/#organisation"),
    name: localSite.name,
    ...(localSite.legalName !== localSite.name ? { legalName: localSite.legalName } : {}),
    url: absolute("/"),
    logo: absolute("/apple-icon.png"),
    image: absolute("/opengraph-image"),
    description: localSite.description,
    slogan: localSite.tagline,
    knowsAbout: localServices.map((s) => s.title),
    ...(email ? { email } : {}),
    ...(phone ? { telephone: phone } : {}),
    ...(city ? { areaServed: city } : {}),
    ...(localSocialLinks.length > 0 ? { sameAs: localSocialLinks.map((s) => s.href) } : {}),
  };

  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps the payload from closing the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
