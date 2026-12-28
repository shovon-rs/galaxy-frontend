import { useTranslations } from "next-intl";
import { LineIcon, type LineIconName } from "@/components/line-icon";

const promises = {
  oil: "drop",
  dubai: "truck",
  person: "person",
  payment: "shield",
} as const satisfies Record<string, LineIconName>;

/** The same promises as on the homepage, close to the decision to buy. */
export function Promises() {
  const t = useTranslations("Home.why");
  return (
    <ul
      data-enter="fade"
      className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
    >
      {(Object.keys(promises) as (keyof typeof promises)[]).map((name) => (
        <li key={name} className="flex items-start gap-4 bg-surface p-5 lg:flex-col lg:p-7">
          <div data-enter="draw" className="shrink-0">
            <LineIcon name={promises[name]} className="size-9 text-gold lg:size-11" />
          </div>
          <div data-enter="rise">
            <p className="font-medium">{t(`${name}Title`)}</p>
            <p className="mt-1 text-small text-muted">{t(`${name}Text`)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
