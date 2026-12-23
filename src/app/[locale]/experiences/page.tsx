import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { client } from "@/lib/sanity/client";
import {
  type ExperienceListItem,
  EXPERIENCES_QUERY,
} from "@/lib/sanity/queries";
import Section from "@/components/ui/Section";
import ExperienceCard from "@/components/sections/ExperienceCard";
import { buildMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Experiences" });

  return buildMetadata({
    locale,
    path: "/experiences",
    title: t("title"),
    description: t("metaDescription"),
  });
}

async function ExperiencesPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("Experiences");
  const experiences = await client.fetch<ExperienceListItem[]>(
    EXPERIENCES_QUERY,
    { locale },
  );

  return (
    <Section tone="paper">
      <h1 className="text-5xl font-semibold lg:text-6xl">{t("title")}</h1>
      <p className="mt-4 max-w-2xl text-lg">{t("intro")}</p>

      {experiences.length > 0 ? (
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {experiences.map((experience) => (
            <ExperienceCard key={experience._id} experience={experience} />
          ))}
        </div>
      ) : (
        <p className="mt-12">{t("empty")}</p>
      )}
    </Section>
  );
}

export default ExperiencesPage;
