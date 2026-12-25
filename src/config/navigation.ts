import type { ContentPage, LegalPage } from "./site";

type PageKey = ContentPage | LegalPage | "shop" | "scent-finder" | "contact" | "wholesale";
type NavigationLink = { href: `/${string}`; key: PageKey };
type NavigationGroup = {
  key: "explore" | "help" | "company" | "legal";
  links: NavigationLink[];
};

const link = (key: PageKey): NavigationLink => ({ href: `/${key}`, key });
const legal = (key: LegalPage): NavigationLink => ({ href: `/legal/${key}`, key });

export const mainNavigation: NavigationLink[] = [link("shop"), link("scent-finder"), link("about")];

export const menuNavigation: NavigationLink[] = [
  link("shop"),
  link("scent-finder"),
  link("how-to-use"),
  link("delivery-returns"),
  link("faq"),
  link("contact"),
  link("about"),
  link("wholesale"),
];

export const footerNavigation: NavigationGroup[] = [
  { key: "explore", links: [link("shop"), link("scent-finder"), link("how-to-use")] },
  { key: "help", links: [link("delivery-returns"), link("faq"), link("contact")] },
  { key: "company", links: [link("about"), link("wholesale")] },
  { key: "legal", links: [legal("privacy"), legal("terms"), legal("trademarks")] },
];
