import { cache } from "react";
import { client } from "./client";
import { PAGE_SLUGS_QUERY } from "./queries";

export const getPageSlugs = cache(async function () {
  return await client.fetch<string[]>(PAGE_SLUGS_QUERY);
});
