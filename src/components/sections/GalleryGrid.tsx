"use client";

import urlFor from "@/lib/sanity/image";
import type { GalleryItem } from "@/lib/sanity/queries";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRef, useState } from "react";

const iconButton =
  "focus-ring inline-flex size-11 items-center justify-center rounded-md";

function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const t = useTranslations("Gallery");

  const [selected, setSelected] = useState<number | null>(null);
  const current = selected === null ? null : items[selected];

  const openerRef = useRef<HTMLButtonElement | null>(null);

  const go = (step: number) =>
    setSelected((index) =>
      index === null ? null : (index + step + items.length) % items.length,
    );

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {items.map((item, index) => (
          <li key={item._id}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={(event) => {
                openerRef.current = event.currentTarget;
                setSelected(index);
              }}
              className="focus-ring relative block aspect-4/3 w-full overflow-hidden rounded-lg"
            >
              <Image
                src={urlFor(item.image).width(800).height(600).url()}
                alt={item.image.alt}
                fill
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="object-cover"
              />
            </button>
          </li>
        ))}
      </ul>

      <Dialog.Root
        open={current !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Content
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              openerRef.current?.focus();
            }}
            aria-describedby={undefined}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") go(1);
              if (event.key === "ArrowLeft") go(-1);
            }}
            className="fixed inset-0 z-50 flex flex-col bg-ink p-4 text-paper"
          >
            <Dialog.Title className="sr-only">{t("lightbox")}</Dialog.Title>
            <div className="flex items-center justify-between">
              <p className="text-sm">
                {(selected ?? 0) + 1} / {items.length}
              </p>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label={t("close")}
                  className={iconButton}
                >
                  <X aria-hidden />
                </button>
              </Dialog.Close>
            </div>

            {current && (
              <div className="relative my-4 min-h-0 flex-1">
                <Image
                  src={urlFor(current.image).width(1600).url()}
                  alt={current.image.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            )}

            {current?.caption && (
              <p className="text-center">{current.caption}</p>
            )}

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                aria-label={t("previous")}
                onClick={() => go(-1)}
                className={iconButton}
              >
                <ChevronLeft aria-hidden />
              </button>
              <button
                type="button"
                aria-label={t("next")}
                onClick={() => go(1)}
                className={iconButton}
              >
                <ChevronRight aria-hidden />
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}

export default GalleryGrid;
