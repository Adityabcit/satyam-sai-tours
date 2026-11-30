import { SERVICE_PAGES } from "@/data/servicePages";
import ServiceLandingTemplate from "@/components/services/ServiceLandingTemplate";

const pageData = SERVICE_PAGES["kashmir-taxi-service"];

export const metadata = {
  title: pageData.metaTitle,
  description: pageData.metaDescription,
};

export default function KashmirTaxiServicePage() {
  return <ServiceLandingTemplate page={pageData} />;
}
