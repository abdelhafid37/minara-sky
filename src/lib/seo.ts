import type { Metadata } from "next";
import type { SanityImage } from "./sanity/queries";
import { getSiteSettings } from "./sanity/get-site-settings";
import { routing } from "@/i18n/routing";
import urlFor from "./sanity/image";

export const SITE_NAME = "MINARA SKY MOROCCO";

const openGraphLocales: Record<string, string> = {
  en: "en_US",
  fr: "fr_FR",
  es: "es_ES",
};

interface Options {
  locale: string;
  path: string;
  title: string;
  description?: string;
  image?: SanityImage | null;
  absoluteTitle?: boolean;
}

export async function buildMetadata({
  locale,
  path,
  absoluteTitle = false,
  description,
  image,
  title,
}: Options): Promise<Metadata> {
  const settings = await getSiteSettings(locale);
  const picture = image ?? settings?.heroImage;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`])),
        "x-default": `/${routing.defaultLocale}${path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: absoluteTitle ? title : `${title} | ${SITE_NAME}`,
      description,
      url: `/${locale}${path}`,
      locale: openGraphLocales[locale],
      images: picture
        ? [
            {
              url: urlFor(picture).width(1200).height(630).url(),
              width: 1200,
              height: 630,
              alt: picture.alt,
            },
          ]
        : undefined,
    },
    twitter: { card: "summary_large_image" },
  };
}
