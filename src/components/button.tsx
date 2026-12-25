import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

type Variant = "main" | "secondary" | "text";

const base =
  "inline-flex min-h-13 items-center justify-center gap-2 font-medium transition-[color,background-color,border-color,box-shadow] duration-300 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  main: "rounded-full bg-gold px-7 text-canvas hover:bg-gold-bright hover:shadow-[0_0_2.5rem] hover:shadow-gold/35 active:bg-gold-bright disabled:bg-line disabled:text-muted disabled:shadow-none",
  secondary:
    "rounded-full border border-control px-7 hover:border-ink active:bg-line disabled:border-line disabled:text-muted",
  text: "text-gold underline decoration-1 underline-offset-4 hover:text-gold-bright disabled:text-muted",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: Variant;
  /** Text shown while work is in progress. The button cannot be pressed meanwhile. */
  loadingText?: string;
};

export function Button({
  variant = "main",
  loadingText,
  className,
  children,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || Boolean(loadingText)}
      aria-busy={loadingText ? true : undefined}
      className={cn(base, variants[variant], className)}
      {...props}
    >
      {loadingText ?? children}
    </button>
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant };

export function ButtonLink({ variant = "main", className, ...props }: ButtonLinkProps) {
  return <Link className={cn(base, variants[variant], className)} {...props} />;
}
