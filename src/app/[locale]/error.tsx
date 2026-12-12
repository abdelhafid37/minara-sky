"use client";

import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import { useTranslations } from "next-intl";

function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("Error");

  return (
    <Section tone="paper" className="min-h-[60svh]">
      <h1 className="text-5xl font-semibold lg:text-6xl">{t("title")}</h1>
      <p className="mt-4 max-w-xl text-lg">{t("text")}</p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <button
          type="button"
          onClick={reset}
          className="focus-ring inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-4 py-2 font-semibold text-ink"
        >
          {t("retry")}
        </button>
        <Button href="/" variant="outline">
          {t("home")}
        </Button>
      </div>
    </Section>
  );
}

export default ErrorPage;
