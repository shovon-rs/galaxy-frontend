import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import { LatheGeometry, MathUtils, type Mesh, type PerspectiveCamera, PlaneGeometry } from "three";
import type { Progress } from "@/motion/progress";
import {
  BOTTLE_HEIGHT,
  bottleProfile,
  cavityProfile,
  DROP_HEIGHT,
  dropProfile,
} from "../objects/profiles";
import { createGlassSurface, createRefraction } from "../shaders/glass";
import { createGroundMaterial } from "../shaders/ground";
import { createOilMaterial } from "../shaders/oil";
import { measureAnchors, type Anchors } from "../stage/anchors";
import { FrameMonitor } from "../stage/frame-monitor";
import type { Quality } from "../stage/quality";
import { CAVITY_BOTTOM, FULL_LEVEL, storyFrame } from "./choreography";

const { damp, degToRad, lerp } = MathUtils;
const BOTTLE_VIEW_ANGLE = degToRad(7);

type OpeningSceneProps = {
  story: RefObject<HTMLDivElement | null>;
  progress: Progress;
  quality: Quality;
  onReady: () => void;
  onSlow: () => void;
};

function createParts(quality: Quality) {
  const segments = quality === "high" ? 128 : 72;
  return {
    drop: new LatheGeometry(dropProfile(), segments),
    bottle: new LatheGeometry(bottleProfile(), segments),
    cavity: new LatheGeometry(cavityProfile(), segments),
    ground: new PlaneGeometry(3.4, 3.4),
    dropOil: createOilMaterial(),
    bottleOil: createOilMaterial({ depth: FULL_LEVEL - CAVITY_BOTTOM }),
    glass: createGlassSurface(),
    refraction: createRefraction(),
    shadow: createGroundMaterial(),
  };
}

export function OpeningScene({ story, progress, quality, onReady, onSlow }: OpeningSceneProps) {
  const size = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);

  const parts = useMemo(() => createParts(quality), [quality]);
  const dropRef = useRef<Mesh>(null);
  const liquidRef = useRef<Mesh>(null);
  const anchors = useRef<Anchors | null>(null);
  const shown = useRef<number | null>(null);
  const announced = useRef(false);
  const monitor = useRef<FrameMonitor | null>(null);

  useEffect(() => () => Object.values(parts).forEach((part) => part.dispose()), [parts]);

  useEffect(() => {
    monitor.current = new FrameMonitor(onSlow);
  }, [onSlow]);

  // Draw only when the page scrolls or changes size.
  useEffect(() => progress.subscribe(() => invalidate()), [progress, invalidate]);
  useEffect(() => {
    const update = () => {
      if (story.current) anchors.current = measureAnchors(story.current);
      invalidate();
    };
    update();
    void document.fonts.ready.then(update);
  }, [story, size, invalidate]);

  useFrame((state, delta) => {
    const drop = dropRef.current;
    const liquid = liquidRef.current;
    const places = anchors.current;
    if (!drop || !liquid || !places) return;

    // Follow the scroll with a little weight, like oil.
    const target = progress.value;
    const previous = shown.current ?? target;
    let current = damp(previous, target, 9, Math.min(delta, 1 / 20));
    const moving = Math.abs(target - current) > 0.0002;
    if (!moving) current = target;
    shown.current = current;

    const frame = storyFrame(current);

    drop.visible = frame.dropSize > 0.01;
    drop.position.y = frame.dropY;
    const width = frame.dropSize / Math.sqrt(frame.dropStretch);
    drop.scale.set(width, frame.dropSize * frame.dropStretch, width);

    parts.bottleOil.uniforms.uLevel.value = frame.level;
    parts.bottleOil.uniforms.uRipple.value = frame.ripple;
    parts.bottleOil.uniforms.uPhase.value = current * 90;
    liquid.visible = frame.level > CAVITY_BOTTOM + 0.001;
    parts.shadow.uniforms.uFill.value =
      (frame.level - CAVITY_BOTTOM) / (FULL_LEVEL - CAVITY_BOTTOM);

    // Move the camera from a close view of the drop to the whole bottle.
    const camera = state.camera as PerspectiveCamera;
    const { width: w, height: h } = state.size;
    const t = frame.camera;
    const viewHeight = 2 * Math.tan(degToRad(camera.fov) / 2);
    const near = (DROP_HEIGHT * h) / (places.drop.height * viewHeight);
    const far = (BOTTLE_HEIGHT * h) / (places.bottle.height * viewHeight);
    const distance = near ** (1 - t) * far ** t;
    const focus = frame.focusY;
    const angle = BOTTLE_VIEW_ANGLE * t;
    camera.position.set(0, focus + distance * Math.sin(angle), distance * Math.cos(angle));
    camera.lookAt(0, focus, 0);
    const x = lerp(places.drop.x, places.bottle.x, t);
    const y = lerp(places.drop.y, places.bottle.y, t);
    camera.setViewOffset(w, h, w / 2 - x, h / 2 - y, w, h);

    if (moving) state.invalidate();
    monitor.current?.record(delta, moving);

    if (!announced.current) {
      announced.current = true;
      // Wait until this first frame is on the screen before hiding the still image.
      requestAnimationFrame(() => requestAnimationFrame(onReady));
    }
  });

  return (
    <>
      <mesh
        geometry={parts.ground}
        material={parts.shadow}
        rotation-x={-Math.PI / 2}
        position-y={-0.002}
      />
      <mesh ref={dropRef} geometry={parts.drop} material={parts.dropOil} />
      <mesh ref={liquidRef} geometry={parts.cavity} material={parts.bottleOil} />
      {quality === "high" && <mesh geometry={parts.bottle} material={parts.refraction} />}
      <mesh geometry={parts.bottle} material={parts.glass} renderOrder={2} />
    </>
  );
}
