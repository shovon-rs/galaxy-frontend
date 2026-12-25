import { StoryStage } from "@/three";
import { DropScene } from "./drop-scene";
import { GlobeScene, NotesScene, QualityScene, SizesScene } from "./scenes";

/** The five 3D scenes. Their order must match sceneHeights in motion/story-layout.ts. */
export function HomeStory() {
  return (
    <StoryStage>
      <DropScene />
      <QualityScene />
      <NotesScene />
      <SizesScene />
      <GlobeScene />
    </StoryStage>
  );
}
