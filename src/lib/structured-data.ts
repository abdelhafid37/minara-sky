import urlFor from "./sanity/image";
import type { Experience, SiteSettings } from "./sanity/queries";
import { SITE_NAME } from "./seo";
import { SITE_URL } from "./site-url";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export function organizationData(
  settings: SiteSettings | null,
  locale: string,
) {
  const digits = settings?.whatsappNumber?.replace(/\D/g, "");

  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/${locale}`,
    image: settings?.heroImage
      ? urlFor(settings.heroImage).width(1200).height(630).url()
      : undefined,
    telephone: digits ? `+${digits}` : undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Marrakech",
      addressCountry: "MA",
    },
  };
}

export function tripData(
  experience: Experience,
  settings: SiteSettings | null,
  locale: string,
) {
  const url = `${SITE_URL}/${locale}/experiences/${experience.slug}`;
  const hasPrice = !experience.priceOnRequest && !!experience.price;

  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: experience.title,
    description: experience.shortDescription,
    url,
    image: experience.image
      ? urlFor(experience.image).width(1200).height(800).url()
      : undefined,
    provider: {
      "@type": "Organization",
      name: settings?.operatorName ?? "Sky Experience",
    },
    offers: hasPrice
      ? {
          "@type": "Offer",
          price: experience.price,
          priceCurrency: "MAD",
          url,
          seller: { "@id": ORGANIZATION_ID },
        }
      : undefined,
  };
}
