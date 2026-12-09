export interface NavItem {
  href: string;
  key: string;
  page?: string;
}

export const navItems: NavItem[] = [
  { href: "/experiences", key: "experiences" },
  { href: "/gallery", key: "gallery" },
  { href: "/about", key: "about", page: "about" },
  { href: "/faq", key: "faq" },
  { href: "/contact", key: "contact" },
];
