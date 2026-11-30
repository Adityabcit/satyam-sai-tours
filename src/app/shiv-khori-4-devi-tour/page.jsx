import { SERVICE_PAGES } from "@/data/servicePages";
import ServiceLandingTemplate from "@/components/services/ServiceLandingTemplate";

const pageData = SERVICE_PAGES["shiv-khori-4-devi-tour"];

export const metadata = {
  title: pageData.metaTitle,
  description: pageData.metaDescription,
};

export default function ShivKhori4DeviTourPage() {
  return <ServiceLandingTemplate page={pageData} />;
}
