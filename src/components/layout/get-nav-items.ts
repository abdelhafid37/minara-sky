import { getPageSlugs } from "@/lib/sanity/get-page-slugs";
import { navItems } from "./nav-items";

export async function getNavItems() {
  const approvedPages = await getPageSlugs();
  return navItems.filter(
    (item) => !item.page || approvedPages.includes(item.page),
  );
}
