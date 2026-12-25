import { StoryStage } from "@/three";
import { Hero } from "./hero";
import { QualityScene } from "./quality-scene";

export function OpeningStory() {
  return (
    <StoryStage>
      <Hero />
      <QualityScene />
    </StoryStage>
  );
}
