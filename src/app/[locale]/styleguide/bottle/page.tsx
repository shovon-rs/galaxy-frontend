import type { Metadata } from "next";
import { BottlePhoto } from "@/three";

// Internal page. scripts/make-oil-photos.mjs photographs it once for each oil.
export const metadata: Metadata = { title: "Bottle photo", robots: { index: false } };

export default function BottlePhotoPage() {
  return (
    <>
      <h1 className="sr-only">Bottle photo</h1>
      <BottlePhoto />
    </>
  );
}
