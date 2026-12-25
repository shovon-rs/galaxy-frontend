import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import {
  CylinderGeometry,
  LatheGeometry,
  MathUtils,
  MeshBasicMaterial,
  PlaneGeometry,
  type Group,
  type Mesh,
  type PerspectiveCamera,
} from "three";
import type { Progress } from "@/motion/progress";
import { createGlobeGeometry } from "../objects/globe";
import {
  BOTTLE_HEIGHT,
  bottleProfile,
  capProfile,
  cavityProfile,
  DROP_HEIGHT,
  dropProfile,
} from "../objects/profiles";
import { createGlassSurface, createRefraction } from "../shaders/glass";
import { createDotMaterial, createGlobeSurface, createRouteMaterial } from "../shaders/globe";
import { createGroundMaterial } from "../shaders/ground";
import { createMetalMaterial } from "../shaders/metal";
import { createOilMaterial } from "../shaders/oil";
import { measureAnchors, type Anchors } from "../stage/anchors";
import { FrameMonitor } from "../stage/frame-monitor";
import type { Quality } from "../stage/quality";
import {
  CAVITY_BOTTOM,
  CLOSED_HEIGHT,
  FULL_LEVEL,
  GLOBE_Y,
  storyFrame,
  type ShotName,
} from "./choreography";

const { damp, degToRad, lerp } = MathUtils;

/** Height of the main object in each shot, matched to its still image. */
const shotHeights: Record<ShotName, number> = {
  drop: DROP_HEIGHT,
  bottle: BOTTLE_HEIGHT,
  notes: BOTTLE_HEIGHT,
  sizes: CLOSED_HEIGHT,
  globe: 2,
};

// The row of three is wider on the right, so everything moves a little to stay centred.
const smallBottle = { x: -1.1, scale: 0.6 };
const mediumBottle = { x: 1.14, scale: 0.8 };
const ROW_SHIFT = -0.08;

type StorySceneProps = {
  story: RefObject<HTMLDivElement | null>;
  progress: Progress;
  quality: Quality;
  onReady: () => void;
  onSlow: () => void;
};

function createParts(quality: Quality) {
  const segments = quality === "high" ? 128 : 72;
  const globe = createGlobeGeometry();
  return {
    geometry: {
      drop: new LatheGeometry(dropProfile(), segments),
      bottle: new LatheGeometry(bottleProfile(), segments),
      cavity: new LatheGeometry(cavityProfile(), segments),
      cap: new LatheGeometry(capProfile(), segments),
      rod: new CylinderGeometry(0.028, 0.028, 1.75, 20).translate(0, 1.2, 0),
      ground: new PlaneGeometry(3.4, 3.4),
    },
    material: {
      dropOil: createOilMaterial(),
      bottleOil: createOilMaterial({ depth: FULL_LEVEL - CAVITY_BOTTOM }),
      glass: createGlassSurface(),
      refraction: createRefraction(),
      metal: createMetalMaterial(),
      shadow: createGroundMaterial(),
      globe: createGlobeSurface(),
      dots: createDotMaterial(),
      route: createRouteMaterial(),
      marker: new MeshBasicMaterial({ color: "#9a5216" }),
    },
    globe,
  };
}

type Parts = ReturnType<typeof createParts>;

function disposeParts({ geometry, material, globe }: Parts) {
  [...Object.values(geometry), ...Object.values(material)].forEach((part) => part.dispose());
  [globe.sphere, globe.dots, globe.marker, globe.end, ...globe.routes].forEach((g) => g.dispose());
}

type BottleProps = { parts: Parts; refract: boolean; capRef?: RefObject<Group | null> };

function Bottle({ parts: { geometry, material }, refract, capRef }: BottleProps) {
  return (
    <>
      <mesh
        geometry={geometry.ground}
        material={material.shadow}
        rotation-x={-Math.PI / 2}
        position-y={-0.002}
      />
      <mesh geometry={geometry.cavity} material={material.bottleOil} />
      {refract && <mesh geometry={geometry.bottle} material={material.refraction} />}
      <mesh geometry={geometry.bottle} material={material.glass} renderOrder={2} />
      <group ref={capRef}>
        <mesh geometry={geometry.cap} material={material.metal} />
        <mesh geometry={geometry.rod} material={material.glass} renderOrder={1} />
      </group>
    </>
  );
}

export function StoryScene({ story, progress, quality, onReady, onSlow }: StorySceneProps) {
  const size = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);

  const parts = useMemo(() => createParts(quality), [quality]);
  const drop = useRef<Mesh>(null);
  const bottles = useRef<Group>(null);
  const small = useRef<Group>(null);
  const medium = useRef<Group>(null);
  const cap = useRef<Group>(null);
  const globe = useRef<Group>(null);
  const anchors = useRef<Anchors | null>(null);
  const shown = useRef<number | null>(null);
  const announced = useRef(false);
  const monitor = useRef<FrameMonitor | null>(null);

  useEffect(() => () => disposeParts(parts), [parts]);

  useEffect(() => {
    monitor.current = new FrameMonitor(onSlow);
  }, [onSlow]);

  // Without 3D the notes are simply visible, so remove what the scene wrote when it ends.
  useEffect(() => {
    const element = story.current;
    return () => [1, 2, 3].forEach((n) => element?.style.removeProperty(`--note-${n}`));
  }, [story]);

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
    const places = anchors.current;
    if (!places || !drop.current || !bottles.current || !small.current) return;
    if (!medium.current || !cap.current || !globe.current) return;

    // Follow the scroll with a little weight, like oil.
    const target = progress.value;
    let current = damp(shown.current ?? target, target, 9, Math.min(delta, 1 / 20));
    const moving = Math.abs(target - current) > 0.0005;
    if (!moving) current = target;
    shown.current = current;

    const frame = storyFrame(current);
    const { bottleOil, shadow, dots, route } = parts.material;

    drop.current.visible = frame.dropSize > 0.01;
    drop.current.position.y = frame.dropY;
    const width = frame.dropSize / Math.sqrt(frame.dropStretch);
    drop.current.scale.set(width, frame.dropSize * frame.dropStretch, width);

    bottleOil.uniforms.uLevel.value = frame.level;
    bottleOil.uniforms.uRipple.value = frame.ripple;
    bottleOil.uniforms.uPhase.value = current * 41;
    bottleOil.uniforms.uLayers.value.fromArray(frame.layers);
    shadow.uniforms.uFill.value = (frame.level - CAVITY_BOTTOM) / (FULL_LEVEL - CAVITY_BOTTOM);

    // The other sizes slide out from behind the first bottle.
    bottles.current.visible = current < 5.7;
    bottles.current.position.x = ROW_SHIFT * frame.sizes;
    for (const [group, place] of [
      [small.current, smallBottle],
      [medium.current, mediumBottle],
    ] as const) {
      group.visible = frame.sizes > 0;
      group.position.set(place.x * frame.sizes, 0, -0.9 * (1 - frame.sizes));
      group.scale.setScalar(place.scale * lerp(0.6, 1, frame.sizes));
    }
    cap.current.visible = frame.cap > 0;
    cap.current.position.y = 2.6 * (1 - frame.cap);

    globe.current.visible = current > 4.85;
    globe.current.rotation.set(degToRad(16), degToRad(lerp(-5, -44, frame.routes)), 0);
    route.uniforms.uDrawn.value = frame.routes;
    dots.uniforms.uPixels.value = state.size.height * state.viewport.dpr;

    frame.notes.forEach((shownNote, i) =>
      story.current?.style.setProperty(`--note-${i + 1}`, shownNote.toFixed(3)),
    );

    // Move the camera so each object lands exactly on its still image.
    const camera = state.camera as PerspectiveCamera;
    const { width: w, height: h } = state.size;
    const { from, to, mix } = frame.shot;
    const viewHeight = 2 * Math.tan(degToRad(camera.fov) / 2);
    const distanceTo = (shot: ShotName) =>
      (shotHeights[shot] * h) / (places[shot].height * viewHeight);
    const distance = distanceTo(from) ** (1 - mix) * distanceTo(to) ** mix;
    const angle = degToRad(frame.angle);
    camera.position.set(0, frame.focusY + distance * Math.sin(angle), distance * Math.cos(angle));
    camera.lookAt(0, frame.focusY, 0);
    const x = lerp(places[from].x, places[to].x, mix);
    const y = lerp(places[from].y, places[to].y, mix);
    camera.setViewOffset(w, h, w / 2 - x, h / 2 - y, w, h);

    if (moving) state.invalidate();
    monitor.current?.record(delta, moving);

    if (!announced.current) {
      announced.current = true;
      // Wait until this first frame is on the screen before hiding the still image.
      requestAnimationFrame(() => requestAnimationFrame(onReady));
    }
  });

  const refract = quality === "high";

  return (
    <>
      <mesh ref={drop} geometry={parts.geometry.drop} material={parts.material.dropOil} />
      <group ref={bottles}>
        <Bottle parts={parts} refract={refract} capRef={cap} />
        <group ref={small}>
          <Bottle parts={parts} refract={refract} />
        </group>
        <group ref={medium}>
          <Bottle parts={parts} refract={refract} />
        </group>
      </group>
      <group ref={globe} position-y={GLOBE_Y}>
        <mesh geometry={parts.globe.sphere} material={parts.material.globe} />
        <points geometry={parts.globe.dots} material={parts.material.dots} />
        <mesh
          geometry={parts.globe.marker}
          material={parts.material.marker}
          position={parts.globe.start}
        />
        {parts.globe.routes.map((geometry, i) => (
          <mesh key={geometry.uuid} geometry={geometry} material={parts.material.route}>
            <mesh
              geometry={parts.globe.end}
              material={parts.material.marker}
              position={parts.globe.ends[i]}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}
