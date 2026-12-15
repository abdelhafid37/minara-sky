export interface SanityImage {
  asset: { _ref: string };
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  alt: string;
}

export interface SeoOverride {
  title: string | null;
  description: string | null;
}

export interface SitemapEntry {
  slug: string;
  updatedAt: string;
}
