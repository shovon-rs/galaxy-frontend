// The only entry point for the rest of the site. It does not import Three.js itself.
export { StoryStage } from "./stage/story-stage";
export { BottlePhoto } from "./stage/bottle-photo";
export { loadBottleView } from "./stage/load-bottle-view";
export { detectViewerQuality, type Quality } from "./stage/quality";
export type { BottleViewProps } from "./stage/bottle-view-canvas";
