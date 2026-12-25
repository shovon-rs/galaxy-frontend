import Image, { type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { sceneHeights, type SceneName } from "@/motion/story-layout";

type SceneProps = {
  name: Exclude<SceneName, "hero">;
  /** Name the 3D uses to find this picture. */
  still: string;
  image: StaticImageData;
  imageClassName: string;
  sizes: string;
  leaves?: boolean;
  children: ReactNode;
};

/**
 * One pinned scene: a picture and its text. The extra height gives the 3D time to move
 * while the text stays in place. With reduced motion the scene is one normal screen.
 */
export function Scene({
  name,
  still,
  image,
  imageClassName,
  sizes,
  leaves = true,
  children,
}: SceneProps) {
  return (
    <section
      data-scene={name}
      style={{ "--scene-height": `${sceneHeights[name] * 100}svh` } as CSSProperties}
      className="motion-safe:min-h-(--scene-height)"
    >
      <div
        data-pinned
        className="page-margins sticky top-0 grid min-h-svh grid-cols-[minmax(0,1fr)] grid-rows-[1fr_auto] gap-6 overflow-x-clip pt-20 pb-10 short:gap-4 short:pt-18 short:pb-5 wide:grid-cols-12 wide:grid-rows-1 wide:items-center wide:pb-16 flat:pt-16 flat:pb-5"
      >
        <div className="flex min-h-0 items-center justify-center wide:order-2 wide:col-span-5">
          <div
            data-still={still}
            className="shrink-0 transition-opacity duration-600 group-data-[stage=ready]/story:opacity-0"
          >
            <Image
              src={image}
              alt=""
              sizes={sizes}
              className={cn("w-auto max-w-none", imageClassName)}
            />
          </div>
        </div>
        <div data-story-leave={leaves || undefined} className="wide:order-1 wide:col-span-6">
          {children}
        </div>
      </div>
    </section>
  );
}
