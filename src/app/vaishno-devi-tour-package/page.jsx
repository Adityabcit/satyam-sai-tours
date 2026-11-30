import { SERVICE_PAGES } from "@/data/servicePages";
import ServiceLandingTemplate from "@/components/services/ServiceLandingTemplate";

const pageData = SERVICE_PAGES["vaishno-devi-tour-package"];

export const metadata = {
  title: pageData.metaTitle,
  description: pageData.metaDescription,
};

export default function VaishnoDeviTourPackagePage() {
  return <ServiceLandingTemplate page={pageData} />;
}
