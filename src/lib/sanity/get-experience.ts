import { cache } from "react";
import { client } from "./client";
import { type Experience, EXPERIENCE_QUERY } from "./queries";

export const getExperience = cache(async function (
  slug: string,
  locale: string,
) {
  return await client.fetch<Experience | null>(EXPERIENCE_QUERY, {
    slug,
    locale,
  });
});
