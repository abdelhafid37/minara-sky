import { cache } from "react";
import { client } from "./client";
import { PAGE_QUERY, type PageData } from "./queries";

export const getPage = cache(async function (slug: string, locale: string) {
  return await client.fetch<PageData | null>(PAGE_QUERY, { slug, locale });
});
