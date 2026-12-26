"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useState, type RefObject } from "react";
import { createProgress } from "@/motion/progress";
import { startStoryScroll } from "@/motion/story-scroll";
import { StoryScene } from "../scenes/story-scene";
import { BACKGROUND } from "./background";
import { MEASURE_AT_ONCE } from "./measure";
import type { Quality } from "./quality";

type StoryCanvasProps = {
  story: RefObject<HTMLDivElement | null>;
  quality: Quality;
  onReady: () => void;
  onSlow: () => void;
  onLost: () => void;
};

export default function StoryCanvas({ story, quality, onReady, onSlow, onLost }: StoryCanvasProps) {
  const [progress] = useState(createProgress);

  useEffect(() => {
    if (story.current) return startStoryScroll(story.current, progress);
  }, [story, progress]);

  return (
    <Canvas
      flat
      frameloop="demand"
      resize={MEASURE_AT_ONCE}
      dpr={[1, quality === "high" ? 2 : 1.5]}
      camera={{ fov: 24, near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement;
        // A closed canvas also reports this, late. It must not switch off the one that replaced it.
        const lost = () => canvas.isConnected && onLost();
        canvas.addEventListener("webglcontextlost", lost, { once: true });
      }}
    >
      <color attach="background" args={[BACKGROUND]} />
      <StoryScene
        story={story}
        progress={progress}
        quality={quality}
        onReady={onReady}
        onSlow={onSlow}
      />
    </Canvas>
  );
}
