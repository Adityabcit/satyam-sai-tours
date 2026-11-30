import { SERVICE_PAGES } from "@/data/servicePages";
import ServiceLandingTemplate from "@/components/services/ServiceLandingTemplate";

const pageData = SERVICE_PAGES["himachal-amritsar-taxi"];

export const metadata = {
  title: pageData.metaTitle,
  description: pageData.metaDescription,
};

export default function HimachalAmritsarTaxiPage() {
  return <ServiceLandingTemplate page={pageData} />;
}
