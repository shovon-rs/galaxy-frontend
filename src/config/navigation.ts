import type { PageKey } from "./site";

type NavigationLink = { href: `/${string}`; key: PageKey };
type NavigationGroup = { key: "explore" | "help" | "company"; links: NavigationLink[] };

const link = (key: PageKey): NavigationLink => ({ href: `/${key}`, key });

export const mainNavigation: NavigationLink[] = [link("shop"), link("scent-finder"), link("about")];

export const footerNavigation: NavigationGroup[] = [
  { key: "explore", links: [link("shop"), link("scent-finder"), link("how-to-use")] },
  { key: "help", links: [link("delivery-returns"), link("faq"), link("contact")] },
  { key: "company", links: [link("about"), link("wholesale")] },
];
