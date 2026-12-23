import FaqAccordion from "@/components/sections/FaqAccordion";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import { routing } from "@/i18n/routing";
import { client } from "@/lib/sanity/client";
import { getSiteSettings } from "@/lib/sanity/get-site-settings";
import { type FaqListItem, FAQS_QUERY } from "@/lib/sanity/queries";
import { buildMetadata } from "@/lib/seo";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Faq" });

  return buildMetadata({
    locale,
    path: "/faq",
    title: t("title"),
    description: t("metaDescription"),
  });
}

async function FaqPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("Faq");
  const faqs = await client.fetch<FaqListItem[]>(FAQS_QUERY, { locale });
  const settings = await getSiteSettings(locale);
  const askUrl = getWhatsAppUrl(settings, t("askMessage")) ?? "/contact";

  return (
    <>
      <Section tone="paper">
        <h1 className="text-5xl font-semibold lg:text-6xl">{t("title")}</h1>
        <p className="mt-4 max-w-2xl text-lg">{t("intro")}</p>
        {faqs.length > 0 ? (
          <div className="mt-12 max-w-3xl">
            <FaqAccordion items={faqs} />
          </div>
        ) : (
          <p className="mt-12">{t("empty")}</p>
        )}
      </Section>
      <Section tone="sand">
        <h2 className="text-4xl font-semibold">{t("stillTitle")}</h2>
        <Button className="mt-8 w-full sm:w-auto" href={askUrl}>
          {t("askCta")}
        </Button>
      </Section>
    </>
  );
}

export default FaqPage;
