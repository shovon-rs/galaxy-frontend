import type { z } from "zod";

/** Reads a form as plain text values. Names with a dot, like "address.city", become groups. */
export function readForm(form: HTMLFormElement): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [name, value] of new FormData(form)) {
    const [group, key] = name.split(".");
    if (key) result[group] = { ...(result[group] as object), [key]: value };
    else result[name] = value;
  }
  return result;
}

/** The names of the fields that need attention, in the order they appear in the schema. */
export function invalidFields(error: z.ZodError): string[] {
  return [...new Set(error.issues.map(({ path }) => path.join(".")))];
}

/** Moves to the first field with a problem, so keyboard and screen reader users find it. */
export function focusField(form: HTMLFormElement, name?: string) {
  const field = name ? form.elements.namedItem(name) : null;
  if (field instanceof HTMLElement) field.focus();
}
