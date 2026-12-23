import { Link } from "@/i18n/navigation";
import formatPrice from "@/lib/format-price";
import urlFor from "@/lib/sanity/image";
import type { ExperienceListItem } from "@/lib/sanity/queries";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";

interface Props {
  experience: ExperienceListItem;
  headingLevel?: "h2" | "h3";
}

async function ExperienceCard({
  experience,
  headingLevel: Heading = "h2",
}: Props) {
  const locale = await getLocale();
  const t = await getTranslations("Experience");

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg bg-sand has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
      {experience.image && (
        <Image
          src={urlFor(experience.image).width(1200).height(800).url()}
          alt={experience.image.alt}
          width={1200}
          height={800}
          sizes="(min-width: 640px) 50vw, 100vw"
          className="h-auto w-full object-cover"
        />
      )}
      <div className="flex flex-1 flex-col p-5">
        <Heading className="text-2xl font-semibold">
          <Link
            href={`/experiences/${experience.slug}`}
            className="outline-none after:absolute after:inset-0 group-hover:underline"
          >
            {experience.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-3">{experience.shortDescription}</p>
        <div className="mt-auto pt-4">
          {experience.priceOnRequest || !experience.price ? (
            <p className="font-semibold">{t("priceOnRequest")}</p>
          ) : (
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-xl font-semibold">
                {formatPrice(experience.price, locale)}
              </span>
              <span className="text-sm">{t("perPerson")}</span>
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

export default ExperienceCard;
