import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.seastartradings.com/",
      lastModified: new Date("2026-12-05T00:00:00.000Z"),
    },
  ];
}
