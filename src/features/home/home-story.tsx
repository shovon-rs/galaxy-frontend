import { StoryStage } from "@/three";
import { GlobeScene, NotesScene, QualityScene, SizesScene } from "./scenes";

/** The four 3D scenes. Their order must match sceneHeights in motion/story-layout.ts. */
export function HomeStory() {
  return (
    <StoryStage>
      <QualityScene />
      <NotesScene />
      <SizesScene />
      <GlobeScene />
    </StoryStage>
  );
}
