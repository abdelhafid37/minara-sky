import { routing } from "@/i18n/routing";
import { client } from "@/lib/sanity/client";
import {
  EXPERIENCE_SITEMAP_QUERY,
  PAGE_SITEMAP_QUERY,
  type SitemapEntry,
} from "@/lib/sanity/queries";
import { SITE_URL } from "@/lib/site-url";
import type { MetadataRoute } from "next";

function entriesFor(
  path: string,
  lastModified?: string,
): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    routing.locales.map((locale) => [locale, `${SITE_URL}/${locale}${path}`]),
  );

  return routing.locales.map((locale) => ({
    url: `${SITE_URL}/${locale}${path}`,
    lastModified,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [experiences, pages] = await Promise.all([
    client.fetch<SitemapEntry[]>(EXPERIENCE_SITEMAP_QUERY),
    client.fetch<SitemapEntry[]>(PAGE_SITEMAP_QUERY),
  ]);

  return [
    ...["", "/experiences", "/gallery", "/faq", "/contact"].flatMap((path) =>
      entriesFor(path),
    ),
    ...experiences.flatMap((e) =>
      entriesFor(`/experiences/${e.slug}`, e.updatedAt),
    ),
    ...pages.flatMap((p) => entriesFor(`/${p.slug}`, p.updatedAt)),
  ];
}
