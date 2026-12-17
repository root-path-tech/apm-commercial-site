import type { MetadataRoute } from "next";
import { SITE_URL, businessHref } from "@/lib/constants";
import { BUSINESSES } from "@/lib/businesses";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    ...BUSINESSES.map((business) => ({
      url: `${SITE_URL}${businessHref(business.slug)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
