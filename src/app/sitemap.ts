import type { MetadataRoute } from "next";
import { excursiones, destinations } from "@/data/excursiones";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const locales = siteConfig.locale.supported;

  const entries: MetadataRoute.Sitemap = [];

  // Home por locale
  for (const locale of locales) {
    entries.push({
      url: `${baseUrl}/${locale}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    });

    // Catálogo
    entries.push({
      url: `${baseUrl}/${locale}/excursiones`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    });

    // Destinos
    for (const d of destinations) {
      entries.push({
        url: `${baseUrl}/${locale}/destinos/${d.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    // Excursiones individuales
    for (const exc of excursiones) {
      entries.push({
        url: `${baseUrl}/${locale}/excursiones/${exc.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    // Páginas legales
    for (const legal of ["privacidade", "termos", "cancelamento"]) {
      entries.push({
        url: `${baseUrl}/${locale}/legal/${legal}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.3,
      });
    }
  }

  return entries;
}
