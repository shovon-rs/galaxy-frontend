"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Button } from "./button";

type HandoffPanelProps = {
  title: string;
  reference?: string;
  text: string;
  links: { whatsapp?: string; email?: string };
  onEdit: () => void;
};

const linkStyle =
  "inline-flex min-h-13 items-center justify-center rounded-full px-7 font-medium transition-colors duration-150";

/** Shows a written message and the ways to send it. The site itself never sends anything. */
export function HandoffPanel({ title, reference, text, links, onEdit }: HandoffPanelProps) {
  const t = useTranslations("Handoff");
  const heading = useRef<HTMLHeadingElement>(null);
  const [copied, setCopied] = useState<"yes" | "failed">();
  const hasLink = Boolean(links.whatsapp || links.email);

  useEffect(() => heading.current?.focus(), []);

  const copy = () =>
    navigator.clipboard.writeText(text).then(
      () => setCopied("yes"),
      () => setCopied("failed"),
    );

  return (
    <section className="opening [--rise:0rem]">
      <h2 ref={heading} tabIndex={-1} className="text-title-1 outline-none">
        {title}
      </h2>
      <p className="mt-3 max-w-[52ch] text-muted">{hasLink ? t("send") : t("copyOnly")}</p>
      {reference && <p className="mt-3">{t("reference", { reference })}</p>}
      <pre
        tabIndex={0}
        aria-label={t("message")}
        className="mt-6 max-h-80 overflow-auto rounded-2xl border border-line bg-surface p-6 leading-relaxed font-sans text-small whitespace-pre-wrap"
      >
        {text}
      </pre>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        {links.whatsapp && (
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(linkStyle, "bg-gold text-canvas hover:bg-gold-bright")}
          >
            {t("whatsapp")}
          </a>
        )}
        {links.email && (
          <a href={links.email} className={cn(linkStyle, "border border-control hover:border-ink")}>
            {t("email")}
          </a>
        )}
        <Button variant={hasLink ? "text" : "main"} onClick={copy}>
          {t("copy")}
        </Button>
        <Button variant="text" onClick={onEdit}>
          {t("edit")}
        </Button>
      </div>
      <p role="status" className="mt-3 text-small">
        {copied === "yes" && t("copied")}
        {copied === "failed" && t("copyFailed")}
      </p>
    </section>
  );
}
