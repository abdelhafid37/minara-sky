import { getTranslations, setRequestLocale } from "next-intl/server";
import { client } from "@/lib/sanity/client";
import {
  EXPERIENCES_QUERY,
  type ExperienceListItem,
} from "@/lib/sanity/queries";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");

  const experiences = await client.fetch<ExperienceListItem[]>(
    EXPERIENCES_QUERY,
    { locale },
  );

  return (
    <div>
      <h1 className="text-5xl font-medium">{t("title")}</h1>
      <ul className="mt-8 space-y-2">
        {experiences.map((experience) => (
          <li key={experience._id}>{experience.title}</li>
        ))}
      </ul>
    </div>
  );
}
