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
