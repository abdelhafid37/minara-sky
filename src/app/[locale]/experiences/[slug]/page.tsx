import JsonLd from "@/components/JsonLd";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import formatPrice from "@/lib/format-price";
import { client } from "@/lib/sanity/client";
import { getExperience } from "@/lib/sanity/get-experience";
import { getSiteSettings } from "@/lib/sanity/get-site-settings";
import urlFor from "@/lib/sanity/image";
import { EXPERIENCE_SLUGS_QUERY } from "@/lib/sanity/queries";
import { buildMetadata } from "@/lib/seo";
import { tripData } from "@/lib/structured-data";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowLeftIcon, Check } from "lucide-react";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await client.fetch<string[]>(EXPERIENCE_SLUGS_QUERY);

  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const experience = await getExperience(slug, locale);

  if (!experience) return {};

  return buildMetadata({
    locale,
    path: `/experiences/${slug}`,
    title: experience.seo?.title ?? experience.title,
    description: experience.seo?.description ?? experience.shortDescription,
    image: experience.image,
  });
}

async function ExperiencePage({ params }: Props) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const experience = await getExperience(slug, locale);
  if (!experience) notFound();

  const settings = await getSiteSettings(locale);
  const t = await getTranslations("Experience");
  const tNav = await getTranslations("Nav");

  const bookingUrl =
    getWhatsAppUrl(
      settings,
      t("whatsappMessage", { experience: experience.title }),
    ) ?? "/contact";

  const operator = settings?.operatorName ?? "Sky Experience";

  return (
    <>
      <JsonLd data={tripData(experience, settings, locale)} />
      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="lg:order-last">
            {experience.image && (
              <Image
                src={urlFor(experience.image).width(1400).height(1050).url()}
                alt={experience.image.alt}
                width={1400}
                height={1050}
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
                className="h-auto w-full rounded-lg object-cover"
              />
            )}
          </div>

          <div>
            <Link
              href="/experiences"
              className="text-sm font-medium focus-ring hover:underline inline-flex items-center gap-2"
            >
              <ArrowLeftIcon size={16} aria-hidden />
              {tNav("experiences")}
            </Link>
            <h1 className="mt-4 text-5xl font-semibold lg:text-6xl">
              {experience.title}
            </h1>
            <p className="mt-4 text-lg">{experience.shortDescription}</p>
            <div className="mt-6">
              {experience.priceOnRequest || !experience.price ? (
                <p className="text-2xl font-semibold">{t("priceOnRequest")}</p>
              ) : (
                <>
                  <p className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-3xl font-semibold">
                      {formatPrice(experience.price, locale)}
                    </span>
                    <span className="text-base">{t("perPerson")}</span>
                  </p>
                  {experience.secondFlightPrice != null && (
                    <p className="mt-1 text-sm">
                      {t("secondFlightUsually", {
                        price: formatPrice(
                          experience.secondFlightPrice,
                          locale,
                        ),
                      })}
                    </p>
                  )}
                </>
              )}
              {experience.durationMinutes != null && (
                <p className="mt-3 text-sm">
                  {t("duration", { minutes: experience.durationMinutes })}
                </p>
              )}
              <Button className="mt-8 w-full sm:w-auto" href={bookingUrl}>
                {t("bookCta")}
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="sand">
        {experience.description && (
          <p className="max-w-3xl whitespace-pre-line text-lg">
            {experience.description}
          </p>
        )}
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          {experience.includes && experience.includes.length > 0 && (
            <div>
              <h2 className="text-3xl font-semibold">{t("includesTitle")}</h2>
              <ul className="mt-6 space-y-3">
                {experience.includes.map((include) => (
                  <li key={include._key} className="flex gap-3">
                    <Check size={20} aria-hidden className="mt-0.5 shrink-0" />
                    {include.text}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {experience.schedule && experience.schedule.length > 0 && (
            <div>
              <h2 className="text-3xl font-semibold">{t("scheduleTitle")}</h2>
              <ul className="mt-6 space-y-6">
                {experience.schedule.map((schedule) => (
                  <li key={schedule._key}>
                    <h3 className="text-xl font-semibold">{schedule.label}</h3>
                    {schedule.pickupTime && (
                      <p className="text-sm">
                        {t("pickup", { time: schedule.pickupTime })}
                      </p>
                    )}
                    {schedule.returnTime && (
                      <p className="text-sm">
                        {t("returnTime", { time: schedule.returnTime })}
                      </p>
                    )}
                    {schedule.note && (
                      <p className="text-sm">{schedule.note}</p>
                    )}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm">{t("scheduleNote")}</p>
            </div>
          )}
        </div>
      </Section>

      <Section tone="ink">
        <h2 className="text-4xl font-semibold">{t("closingTitle")}</h2>
        <p className="mt-4">{t("operatedBy", { operator })}</p>
        <Button href={bookingUrl} className="mt-8 w-full sm:w-auto">
          {t("bookCta")}
        </Button>
      </Section>
    </>
  );
}

export default ExperiencePage;
