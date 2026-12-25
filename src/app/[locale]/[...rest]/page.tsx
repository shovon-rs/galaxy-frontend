import { notFound } from "next/navigation";

// Sends unknown addresses to the translated 404 page.
export function generateStaticParams() {
  return [{ rest: ["not", "found"] }];
}

export default function UnknownPage() {
  notFound();
}
