import type { MetadataRoute } from "next";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries: MetadataRoute.Sitemap = PORTFOLIO_DATA.projects.map(
    (project) => ({
      url: `https://nileshvaland.dev/projects/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [
    {
      url: "https://nileshvaland.dev",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectEntries,
  ];
}
