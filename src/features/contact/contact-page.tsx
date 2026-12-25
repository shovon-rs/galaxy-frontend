import { useTranslations } from "next-intl";
import { contact } from "@/config/contact";
import type { Enquiry } from "@/data/schemas/order";
import { ContactForm } from "./contact-form";

const linkStyle = "inline-flex min-h-11 items-center text-amber underline underline-offset-4";

export function ContactPage({ kind }: { kind: Enquiry["kind"] }) {
  const t = useTranslations("Contact");
  const hasContact = Boolean(contact.whatsapp || contact.email);

  return (
    <div className="page-margins pt-10 pb-24 lg:grid lg:grid-cols-12 lg:gap-8 lg:pt-20 lg:pb-40">
      <header className="lg:col-span-5">
        <h1 className="text-title-1">{t(`title.${kind}`)}</h1>
        <p className="mt-5 max-w-[36ch] text-title-3 text-muted">{t(`intro.${kind}`)}</p>
        <ul className="mt-6">
          {contact.whatsapp && (
            <li>
              <a href={`https://wa.me/${contact.whatsapp}`} className={linkStyle}>
                {t("whatsapp")} <bdi className="ms-1.5">+{contact.whatsapp}</bdi>
              </a>
            </li>
          )}
          {contact.email && (
            <li>
              <a href={`mailto:${contact.email}`} className={linkStyle}>
                {contact.email}
              </a>
            </li>
          )}
        </ul>
        {!hasContact && (
          <p className="mt-6 border-s-2 border-amber ps-4 text-small">{t("notSet")}</p>
        )}
      </header>
      <div className="mt-12 lg:col-span-6 lg:col-start-7 lg:mt-0">
        <ContactForm kind={kind} />
      </div>
    </div>
  );
}
