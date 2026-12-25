import { useTranslations } from "next-intl";
import { PageHeader, Remark } from "@/components/page-header";
import { contact } from "@/config/contact";
import type { Enquiry } from "@/data/schemas/order";
import { ContactForm } from "./contact-form";

const linkStyle = "inline-flex min-h-11 items-center text-gold underline underline-offset-4";

export function ContactPage({ kind }: { kind: Enquiry["kind"] }) {
  const t = useTranslations("Contact");
  const hasContact = Boolean(contact.whatsapp || contact.email);

  return (
    <>
      <PageHeader
        title={t(`title.${kind}`)}
        intro={t(`intro.${kind}`)}
        picture={kind === "wholesale" ? "drop" : "ripples"}
      />
      <div className="page-margins grid gap-12 pt-8 pb-24 lg:grid-cols-12 lg:gap-8 lg:pt-16 lg:pb-40">
        <div className="lg:col-span-4">
          <h2 className="text-title-2">{t("howTitle")}</h2>
          <p className="mt-3 max-w-[40ch] text-muted">{t("howText")}</p>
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
          {!hasContact && <Remark>{t("notSet")}</Remark>}
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <ContactForm kind={kind} />
        </div>
      </div>
    </>
  );
}
