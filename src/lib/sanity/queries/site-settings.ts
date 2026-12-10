export const SITE_SETTING_QUERY = `*[_type == "siteSettings"][0] {
  whatsappNumber,
  operatorName,
  mapUrl,
  "launchLocationName": coalesce(launchLocationName[$locale], launchLocationName.en),
  "footerNote": coalesce(footerNote[$locale], footerNote.en),
  cardFeeMAD,
}`;

export interface SiteSettings {
  whatsappNumber: string | null;
  operatorName: string | null;
  launchLocationName: string | null;
  mapUrl: string | null;
  footerNote: string | null;
  cardFeeMAD: number | null;
}
