import urlFor from "@/lib/sanity/image";
import type { GalleryItem } from "@/lib/sanity/queries";
import Image from "next/image";
import Button from "../ui/Button";
import { getTranslations } from "next-intl/server";

async function GalleryTeaser({ items }: { items: GalleryItem[] }) {
  if (items.length === 0) return null;

  const t = await getTranslations("Home");

  return (
    <>
      <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item._id}
            className="relative aspect-4/3 overflow-hidden rounded-lg"
          >
            <Image
              src={urlFor(item.image).width(800).height(600).url()}
              alt={item.image.alt}
              fill
              sizes="(min-width: 1024px) 33vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <Button
        variant="outline"
        className="mt-10 w-full sm:w-auto"
        href="/gallery"
      >
        {t("galleryCta")}
      </Button>
    </>
  );
}

export default GalleryTeaser;
