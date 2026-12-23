import type { PortableTextProps } from "@portabletext/react";
import type { SeoOverride } from "./shared";

export const PAGE_SLUGS_QUERY = `*[_type == "page" && operatorApproved == true && defined(slug.current)].slug.current`;

export const PAGE_QUERY = `*[_type == "page" && slug.current == $slug && operatorApproved == true][0] {
  _id,
  "slug": slug.current,
  "title": coalesce(title[$locale], title.en),
  "intro": coalesce(intro[$locale], intro.en),
  "body": select(count(body[$locale]) > 0 => body[$locale], body.en),
  "seo": seo{
    "title": coalesce(metaTitle[$locale], metaTitle.en),
    "description": coalesce(metaDescription[$locale], metaDescription.en),
  }
}`;

export interface PageData {
  _id: string;
  slug: string;
  title: string;
  intro: string | null;
  body: PortableTextProps["value"] | null;
  seo: SeoOverride | null;
}

export const PAGE_SITEMAP_QUERY = `*[_type == "page" && defined(slug.current) && operatorApproved == true]{
  "slug": slug.current,
  "updatedAt": _updatedAt,
}`;
