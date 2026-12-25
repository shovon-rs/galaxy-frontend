"use client";

import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/button";
import { HandoffPanel } from "@/components/handoff-panel";
import { TextAreaField, TextField } from "@/components/text-field";
import { createHandoff, writeEnquiry, type Handoff } from "@/data/orders";
import { enquirySchema, type Enquiry } from "@/data/schemas/order";
import { focusField, invalidFields, readForm } from "@/lib/form";
import { useInBrowser } from "@/lib/use-in-browser";

/** Writes a message for WhatsApp or email. The site does not send or store it. */
export function ContactForm({ kind }: { kind: Enquiry["kind"] }) {
  const t = useTranslations("Contact");
  const inBrowser = useInBrowser();
  const [problems, setProblems] = useState<string[]>([]);
  const [ready, setReady] = useState<Handoff>();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const parsed = enquirySchema.safeParse({ ...readForm(form), kind });
    if (!parsed.success) {
      const names = invalidFields(parsed.error);
      setProblems(names);
      focusField(form, names[0]);
      return;
    }
    setProblems([]);
    setReady(createHandoff(t(`subject.${kind}`), writeEnquiry(parsed.data)));
  };

  return (
    <>
      {ready && <HandoffPanel title={t("ready")} {...ready} onEdit={() => setReady(undefined)} />}
      <form noValidate onSubmit={submit} hidden={Boolean(ready)} className="space-y-4">
        <TextField
          name="name"
          autoComplete="name"
          required
          label={t("name")}
          error={problems.includes("name") ? t("errors.name") : undefined}
        />
        {kind === "wholesale" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="company" autoComplete="organization" label={t("company")} />
            <TextField name="country" autoComplete="country-name" label={t("country")} />
          </div>
        )}
        <TextAreaField
          name="message"
          required
          maxLength={1000}
          label={t("message")}
          hint={t(`hint.${kind}`)}
          error={problems.includes("message") ? t("errors.message") : undefined}
        />
        {/* Until the page is ready, the browser would send the form itself and put it in the address. */}
        <Button type="submit" disabled={!inBrowser} className="mt-3 w-full sm:w-auto">
          {t("prepare")}
        </Button>
      </form>
    </>
  );
}
