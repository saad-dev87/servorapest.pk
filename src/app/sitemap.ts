import type { MetadataRoute } from "next";
import { services } from "./business";
import { origin, serviceUrl } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: origin + "/" },
    ...services.map((name) => ({ url: serviceUrl(name) })),
  ];
}
