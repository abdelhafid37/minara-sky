import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import { getTranslations } from "next-intl/server";

async function NotFoundPage() {
  const t = await getTranslations("NotFound");

  return (
    <Section tone="paper" className="min-h-[60svh]">
      <p aria-hidden className="font-display text-7xl font-bold text-accent">
        404
      </p>
      <h1 className="mt-2 text-5xl font-semibold lg:text-6xl">{t("title")}</h1>
      <p className="mt-4 max-w-xl text-lg">{t("text")}</p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Button href="/">{t("home")}</Button>
        <Button href="/experiences" variant="outline">
          {t("experiences")}
        </Button>
      </div>
    </Section>
  );
}

export default NotFoundPage;
