"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import cn from "@/lib/cn";
import { useLocale, useTranslations } from "next-intl";

const languageNames = { en: "English", fr: "Français", es: "Español" } as const;

interface LanguageSwitcherProps {
  showFullNames?: boolean;
  className?: string;
}

function LanguageSwitcher({
  showFullNames = false,
  className,
}: LanguageSwitcherProps) {
  const t = useTranslations("Nav");
  const currentLocale = useLocale();
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={t("language")}
      className={cn("flex items-center gap-5", className)}
    >
      {routing.locales.map((locale) => {
        const isActive = locale === currentLocale;

        return (
          <Link
            key={locale}
            href={pathname}
            locale={locale}
            lang={locale}
            aria-label={languageNames[locale]}
            aria-current={isActive ? "true" : undefined}
            className="inline-flex min-h-11 items-center focus-ring"
          >
            <span
              className={cn(
                "border-b-2 font-semibold transition-colors duration-300",
                showFullNames ? "text-lg" : "text-sm uppercase tracking-wide",
                isActive
                  ? "border-accent"
                  : "border-transparent hover:border-current",
              )}
            >
              {showFullNames ? languageNames[locale] : locale}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export default LanguageSwitcher;
