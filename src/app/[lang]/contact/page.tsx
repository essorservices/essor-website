import { pageMetadata } from "@/i18n/metadata";
import { BriefPage } from "@/components/brief/brief-page";
import { briefPage } from "@/content/brief";

const description =
  "Parlez-nous de votre business : identité visuelle, stratégie, vidéos, site web, application ou automatisations. Quatre étapes, environ trois minutes.";

export const generateMetadata = () => pageMetadata("/contact", briefPage.label, description);

export default function ContactPage() {
  return <BriefPage />;
}
