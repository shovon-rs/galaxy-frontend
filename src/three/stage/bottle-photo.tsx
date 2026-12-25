"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const BottlePhotoCanvas = dynamic(() => import("./bottle-photo-canvas"), { ssr: false });

/** Fills the window with one bottle, for scripts/make-oil-photos.mjs. The colour is in the address. */
export function BottlePhoto() {
  const [colour, setColour] = useState<string>();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const read = () => {
      const requested = `#${new URLSearchParams(location.search).get("colour") ?? "9a5216"}`;
      setColour(/^#[0-9a-f]{6}$/i.test(requested) ? requested : "#9a5216");
    };
    read();
  }, []);

  return (
    <div data-photo={ready ? "ready" : "waiting"} className="fixed inset-0 z-50 bg-canvas">
      {colour && <BottlePhotoCanvas colour={colour} onReady={() => setReady(true)} />}
    </div>
  );
}
