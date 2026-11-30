import { SERVICE_PAGES } from "@/data/servicePages";
import ServiceLandingTemplate from "@/components/services/ServiceLandingTemplate";

const pageData = SERVICE_PAGES["leh-ladakh-tour-package"];

export const metadata = {
  title: pageData.metaTitle,
  description: pageData.metaDescription,
};

export default function LehLadakhTourPackagePage() {
  return <ServiceLandingTemplate page={pageData} />;
}
