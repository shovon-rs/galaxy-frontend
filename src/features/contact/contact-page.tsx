import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { LineIcon } from "@/components/line-icon";
import { PageHeader, Remark } from "@/components/page-header";
import { contact } from "@/config/contact";
import type { Enquiry } from "@/data/schemas/order";
import { Link } from "@/i18n/navigation";
import { ContactForm } from "./contact-form";

const linkStyle = "inline-flex min-h-11 items-center text-gold underline underline-offset-4";

const helpLinks = [
  { name: "questions", href: "/faq", icon: "question" },
  { name: "delivery", href: "/delivery-returns", icon: "truck" },
  { name: "finder", href: "/scent-finder", icon: "search" },
] as const;

/** Pages that may answer the question at once. */
function HelpLinks() {
  const t = useTranslations("Contact.help");
  return (
    <section className="mt-20 lg:mt-32">
      <h2 data-enter="title" className="text-title-1">
        {t("title")}
      </h2>
      <ul className="mt-8 grid gap-3 sm:gap-4 md:grid-cols-3 lg:mt-12 lg:gap-6">
        {helpLinks.map(({ name, href, icon }) => (
          <li
            key={name}
            data-enter="card"
            className="group relative flex items-start gap-5 rounded-3xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-gold/60 md:flex-col lg:p-8"
          >
            <div data-enter="draw" className="shrink-0">
              <LineIcon name={icon} className="size-10 text-gold lg:size-12" />
            </div>
            <div>
              <h3 className="text-title-3 font-medium">
                <Link
                  href={href}
                  className="group-hover:text-gold-bright after:absolute after:inset-0"
                >
                  {t(`${name}Title`)}
                </Link>
              </h3>
              <p className="mt-1.5 text-muted">{t(`${name}Text`)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const steps = ["one", "two", "three"] as const;
const stepIcons = { one: "message", two: "person", three: "box" } as const;

/** How a wholesale order works, before the form asks for anything. */
function WholesaleSteps() {
  const t = useTranslations("Contact.steps");
  return (
    <section className="mb-20 lg:mb-32">
      <h2 data-enter="title" className="text-title-1">
        {t("title")}
      </h2>
      <ol
        data-enter="fade"
        className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3 lg:mt-12"
      >
        {steps.map((step) => (
          <li key={step} className="flex gap-5 bg-surface p-6 md:flex-col md:gap-6 lg:p-10">
            <div data-enter="draw" className="shrink-0">
              <LineIcon name={stepIcons[step]} className="size-10 text-gold lg:size-13" />
            </div>
            <div data-enter="rise">
              <h3 className="text-title-3 font-medium">{t(`${step}Title`)}</h3>
              <p className="mt-1.5 max-w-[36ch] text-muted">{t(`${step}Text`)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ContactPage({ kind, children }: { kind: Enquiry["kind"]; children?: ReactNode }) {
  const t = useTranslations("Contact");
  const hasContact = Boolean(contact.whatsapp || contact.email);
  const forBusiness = kind === "wholesale";

  return (
    <>
      <PageHeader
        title={t(`title.${kind}`)}
        intro={t(`intro.${kind}`)}
        picture={forBusiness ? "oil" : "iris"}
      />
      <div className="page-margins pt-8 pb-24 lg:pt-16 lg:pb-40">
        {forBusiness && <WholesaleSteps />}
        <section
          data-enter="fade"
          className="grid gap-8 rounded-3xl border border-line bg-surface p-5 sm:p-8 lg:grid-cols-12 lg:p-14"
        >
          <div className="lg:col-span-5 lg:pe-10">
            <h2 className="text-title-1">{t(`formTitle.${kind}`)}</h2>
            <p className="mt-4 max-w-[40ch] text-muted">{t("howText")}</p>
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
          <div className="lg:col-span-7">
            <ContactForm kind={kind} />
          </div>
        </section>
        {!forBusiness && <HelpLinks />}
        {children}
      </div>
    </>
  );
}
