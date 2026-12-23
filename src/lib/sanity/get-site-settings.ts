import { cache } from "react";
import { client } from "./client";
import { SITE_SETTING_QUERY, type SiteSettings } from "./queries";

export const getSiteSettings = cache(async function (locale: string) {
  return await client.fetch<SiteSettings | null>(SITE_SETTING_QUERY, {
    locale,
  });
});
