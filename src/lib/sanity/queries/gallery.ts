import { SanityImage } from "./shared";

export const GALLERY_QUERY = `*[_type == "galleryImage"] | order(order asc) {
  _id,
  "caption": coalesce(caption[$locale], caption.en),
  "image": image{
    asset,
    hotspot,
    crop,
    "alt": coalesce(alt[$locale], alt.en)
  }
}`;

export interface GalleryItem {
  _id: string;
  caption: string | null;
  image: SanityImage;
}
