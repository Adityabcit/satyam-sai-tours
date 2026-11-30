import { SERVICE_PAGES } from "@/data/servicePages";
import ServiceLandingTemplate from "@/components/services/ServiceLandingTemplate";

const pageData = SERVICE_PAGES["patnitop-bhaderwah-taxi"];

export const metadata = {
  title: pageData.metaTitle,
  description: pageData.metaDescription,
};

export default function PatnitopBhaderwahTaxiPage() {
  return <ServiceLandingTemplate page={pageData} />;
}
