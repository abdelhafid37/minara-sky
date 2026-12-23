"use client";

import { Link, usePathname } from "@/i18n/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import Container from "../ui/Container";
import type { NavItem } from "./nav-items";
import LanguageSwitcher from "./LanguageSwitcher";
import Button from "../ui/Button";

interface Props {
  items: NavItem[];
  bookingUrl: string;
}

function MobileMenu({ bookingUrl, items }: Props) {
  const [open, setOpen] = useState<boolean>(false);

  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [locale, pathname]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={t("openMenu")}
          className="inline-flex size-11 items-center justify-center rounded-md lg:hidden focus-ring"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Content
          className="fixed inset-0 z-50 overflow-y-auto bg-ink text-paper"
          aria-describedby={undefined}
        >
          <Dialog.Title className="sr-only">{t("menu")}</Dialog.Title>

          <Container className="flex min-h-full flex-col py-4">
            <div className="flex justify-end">
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label={t("closeMenu")}
                  className="inline-flex size-11 items-center justify-center rounded-md focus-ring"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </Dialog.Close>
            </div>

            <nav aria-label={t("mainNavigation")} className="mt-6">
              <ul className="flex flex-col">
                {items.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block py-3 font-display text-5xl focus-ring"
                    >
                      {t(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto flex flex-col gap-6 pb-6 pt-10">
              <LanguageSwitcher showFullNames />
              <Button href={bookingUrl} onClick={() => setOpen(false)}>
                {t("bookNow")}
              </Button>
            </div>
          </Container>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default MobileMenu;
