import type { SanityImage, SeoOverride } from "./shared";

export const EXPERIENCES_QUERY = `*[_type == "experience"] | order(order asc) {
  _id,
  "slug": slug.current,
  "title": coalesce(title[$locale], title.en),
  "shortDescription": coalesce(shortDescription[$locale], shortDescription.en),
  price,
  priceOnRequest,
  secondFlightPrice,
  durationMinutes,
  "image": mainImage{
    asset,
    hotspot,
    crop,
    "alt": coalesce(alt[$locale], alt.en)
  }
}`;

export interface ExperienceListItem {
  _id: string;
  slug: string;
  title: string;
  shortDescription: string;
  price: number | null;
  priceOnRequest: boolean | null;
  secondFlightPrice: number | null;
  durationMinutes: number | null;
  image: SanityImage | null;
}

export const EXPERIENCE_SLUGS_QUERY = `*[_type == "experience" && defined(slug.current)].slug.current`;

export const EXPERIENCE_QUERY = `*[_type == "experience" && slug.current == $slug][0] {
  _id,
  "slug": slug.current,
  "title": coalesce(title[$locale], title.en),
  "shortDescription": coalesce(shortDescription[$locale], shortDescription.en),
  "description": coalesce(description[$locale], description.en),
  price,
  priceOnRequest,
  secondFlightPrice,
  durationMinutes,
  "includes": includes[]{
    _key,
    "text": coalesce(@[$locale], @.en)
  },
  "schedule": schedule[]{
    _key,
    "label": coalesce(label[$locale], label.en),
    pickupTime,
    returnTime,
    "note": coalesce(note[$locale], note.en)
  },
  "image": mainImage{
    asset,
    hotspot,
    crop,
    "alt": coalesce(alt[$locale], alt.en)
  },
  "seo": seo{
    "title": coalesce(metaTitle[$locale], metaTitle.en),
    "description": coalesce(metaDescription[$locale], metaDescription.en),
  }
}`;

export interface Experience extends ExperienceListItem {
  description: string | null;
  includes:
    | {
        _key: string;
        text: string;
      }[]
    | null;
  schedule:
    | {
        _key: string;
        label: string;
        pickupTime: string | null;
        returnTime: string | null;
        note: string | null;
      }[]
    | null;
  seo: SeoOverride | null;
}

export const EXPERIENCE_SITEMAP_QUERY = `*[_type == "experience" && defined(slug.current)]{
  "slug": slug.current,
  "updatedAt": _updatedAt,
}`;
