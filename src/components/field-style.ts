import { cn } from "@/lib/cn";

/** The box shared by inputs, text areas and select menus. The label sits inside it. */
export const fieldStyle = (error?: string) =>
  cn(
    "peer block min-h-16 w-full rounded-2xl border bg-surface px-5 pt-7 pb-2 text-body transition-[border-color,box-shadow,background-color] duration-300",
    "focus:shadow-[0_0_0_4px] focus:outline-none focus:shadow-gold/20",
    "disabled:border-line disabled:bg-canvas disabled:text-muted",
    error
      ? "border-error focus:shadow-error/20"
      : "border-control hover:border-ink focus:border-gold",
  );

/** A small label at the top of the box. */
export const labelStyle =
  "pointer-events-none absolute start-5 top-3 max-w-[calc(100%-2.5rem)] truncate text-small text-muted transition-all duration-300 ease-oil peer-focus:text-gold";

/** The label starts in the middle of an empty box and moves up when it is used. */
export const floatingLabelStyle = cn(
  labelStyle,
  "peer-placeholder-shown:top-4.5 peer-placeholder-shown:text-body peer-focus:top-3 peer-focus:text-small peer-autofill:top-3 peer-autofill:text-small",
);
