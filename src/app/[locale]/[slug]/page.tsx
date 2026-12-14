import RichText from "@/components/sections/RichText";
import Section from "@/components/ui/Section";
import { routing } from "@/i18n/routing";
import { client } from "@/lib/sanity/client";
import { getPage } from "@/lib/sanity/get-page";
import { PAGE_SLUGS_QUERY } from "@/lib/sanity/queries";
import { buildMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await client.fetch<string[]>(PAGE_SLUGS_QUERY);

  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = await getPage(slug, locale);
  if (!page) return {};

  return buildMetadata({
    locale,
    path: `/${slug}`,
    title: page.seo?.title ?? page.title,
    description: page.seo?.description ?? page.intro ?? undefined,
  });
}

async function CmsPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const page = await getPage(slug, locale);
  if (!page) notFound();

  return (
    <Section tone="paper">
      <h1 className="text-5xl font-semibold lg:text-6xl">{page.title}</h1>
      {page.intro && <p className="mt-4 max-w-2xl text-lg">{page.intro}</p>}
      {page.body && (
        <div className="mt-10 max-w-3xl">
          <RichText value={page.body} />
        </div>
      )}
    </Section>
  );
}

export default CmsPage;
