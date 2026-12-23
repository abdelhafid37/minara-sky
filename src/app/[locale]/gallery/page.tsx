import GalleryGrid from "@/components/sections/GalleryGrid";
import Section from "@/components/ui/Section";
import { routing } from "@/i18n/routing";
import { client } from "@/lib/sanity/client";
import { GALLERY_QUERY, type GalleryItem } from "@/lib/sanity/queries";
import { buildMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Gallery" });

  return buildMetadata({
    locale,
    path: "/gallery",
    title: t("title"),
    description: t("metaDescription"),
  });
}

async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("Gallery");
  const items = await client.fetch<GalleryItem[]>(GALLERY_QUERY, { locale });

  return (
    <Section tone="paper">
      <h1 className="text-5xl font-semibold lg:text-6xl">{t("title")}</h1>
      <p className="mt-4 max-w-2xl text-lg">{t("intro")}</p>
      {items.length > 0 ? (
        <div className="mt-12">
          <GalleryGrid items={items} />
        </div>
      ) : (
        <p className="mt-12">{t("empty")}</p>
      )}
    </Section>
  );
}

export default GalleryPage;
