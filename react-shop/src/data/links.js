const SITE = import.meta.env.VITE_SITE_URL;

export const NAV_LINKS = [
  { label: "Home", href: SITE + "index.html" },
  { label: "Restocks", href: SITE + "index.html#restock" },
  { label: "Our story", href: SITE + "story.html" },
  { label: "Contact", href: SITE + "contact.html" }
];

export const HELP_LINKS = [
  { label: "Delivery and returns", href: SITE + "contact.html#faq" },
  { label: "Bag care", href: SITE + "story.html#care" }
];
