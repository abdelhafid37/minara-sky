export const EXPERIENCES_QUERY = `*[_type == "experience"] | order(order asc) {
  _id,
  "slug": slug.current,
  "title": coalesce(title[$locale], title.en),
  "shortDescription": coalesce(shortDescription[$locale], shortDescription.en),
  price,
  priceOnRequest,
  secondFlightPrice,
  durationMinutes
}`;

export type ExperienceListItem = {
  _id: string;
  slug: string;
  title: string;
  shortDescription: string;
  price: number | null;
  priceOnRequest: boolean | null;
  secondFlightPrice: number | null;
  durationMinutes: number | null;
};

export const SITE_SETTING_QUERY = `*[_type == "siteSettings"][0] {
  whatsappNumber,
  operatorName,
  mapUrl,
  "launchLocationName": coalesce(launchLocationName[$locale], launchLocationName.en),
  "footerNote": coalesce(footerNote[$locale], footerNote.en),
}`;

export type SiteSettings = {
  whatsappNumber: string | null;
  operatorName: string | null;
  launchLocationName: string | null;
  mapUrl: string | null;
  footerNote: string | null;
};
