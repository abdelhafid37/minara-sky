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

export interface SanityImage {
  asset: { _ref: string };
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  alt: string;
}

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

export const SITE_SETTING_QUERY = `*[_type == "siteSettings"][0] {
  whatsappNumber,
  operatorName,
  mapUrl,
  "launchLocationName": coalesce(launchLocationName[$locale], launchLocationName.en),
  "footerNote": coalesce(footerNote[$locale], footerNote.en),
}`;

export interface SiteSettings {
  whatsappNumber: string | null;
  operatorName: string | null;
  launchLocationName: string | null;
  mapUrl: string | null;
  footerNote: string | null;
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
}

export const FAQS_QUERY = `*[_type == "faq"] | order(order asc) {
  _id,
  "question": coalesce(question[$locale], question.en),
  "answer": coalesce(answer[$locale], answer.en),
}`;

export interface FaqListItem {
  _id: string;
  question: string;
  answer: string;
}
