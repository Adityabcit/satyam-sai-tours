import { SITE } from "@/data/site";
import { PACKAGES } from "@/data/packages";
import { DESTINATIONS } from "@/data/destinations";

export default function sitemap() {
  const staticRoutes = [
    "",
    "/packages",
    "/kashmir-yatra",
    "/destinations",
    "/fleet",
    "/services",
    "/about",
    "/contact",
    "/booking",
  ].map((route) => ({
    url: `${SITE.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" || route === "/kashmir-yatra" ? 1.0 : 0.8,
  }));

  const packageRoutes = PACKAGES.map((pkg) => ({
    url: `${SITE.siteUrl}/packages/${pkg.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const destinationRoutes = DESTINATIONS.map((dest) => ({
    url: `${SITE.siteUrl}/destinations/${dest.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...packageRoutes, ...destinationRoutes];
}
