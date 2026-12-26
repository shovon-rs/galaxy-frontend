"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { MathUtils, type Group } from "three";
import { Bottle, createBottleParts } from "../scenes/bottle";
import { CLOSED_HEIGHT, FULL_LEVEL } from "../scenes/choreography";
import { BACKGROUND } from "./background";
import { MEASURE_AT_ONCE } from "./measure";
import { FrameMonitor } from "./frame-monitor";
import type { Quality } from "./quality";

const { damp, degToRad, lerp } = MathUtils;

const FOOT = 0.5; // where the base touches the table when the bottle leans
const CAP_LIFT = 1.5; // enough to show the whole applicator

export type BottleViewProps = {
  colour: string;
  quality: Quality;
  /** Degrees. Above 0 leans to the right. */
  tilt: number;
  open: boolean;
  fromAbove: boolean;
  /** Jump to each position instead of moving there. */
  still: boolean;
  onReady: () => void;
  onSlow: () => void;
  onLost: () => void;
};

function View(props: BottleViewProps) {
  const { colour, quality, tilt, open, fromAbove, still, onReady, onSlow } = props;
  const invalidate = useThree((state) => state.invalidate);
  const body = useRef<Group>(null);
  const cap = useRef<Group>(null);
  const now = useRef({ lean: 0, open: 0, above: 0, oil: 0, oilSpeed: 0 });
  const announced = useRef(false);
  const monitor = useRef<FrameMonitor | null>(null);

  const parts = useMemo(() => {
    const created = createBottleParts(quality === "high" ? 128 : 72, colour);
    created.material.bottleOil.uniforms.uLevel.value = FULL_LEVEL;
    created.material.shadow.uniforms.uFill.value = 1;
    return created;
  }, [colour, quality]);

  useEffect(
    () => () =>
      [...Object.values(parts.geometry), ...Object.values(parts.material)].forEach((part) =>
        part.dispose(),
      ),
    [parts],
  );

  useEffect(() => {
    monitor.current = new FrameMonitor(onSlow);
  }, [onSlow]);

  useEffect(() => invalidate(), [tilt, open, fromAbove, invalidate]);

  useFrame(({ camera, invalidate: drawAgain }, delta) => {
    if (!body.current || !cap.current) return;
    const step = Math.min(delta, 1 / 30);
    const at = now.current;
    const target = { lean: -degToRad(tilt), open: Number(open), above: Number(fromAbove) };

    let moving = false;
    for (const key of ["lean", "open", "above"] as const) {
      const next = still ? target[key] : damp(at[key], target[key], 7, step);
      const arrived = Math.abs(target[key] - next) < 0.0005;
      at[key] = arrived ? target[key] : next;
      moving ||= !arrived;
    }

    // The oil follows the bottle like a loose spring, so it swings before it settles level.
    if (still) {
      at.oil = at.lean;
    } else {
      at.oilSpeed += ((at.lean - at.oil) * 90 - at.oilSpeed * 5) * step;
      at.oil += at.oilSpeed * step;
      const settled = Math.abs(at.lean - at.oil) < 0.0008 && Math.abs(at.oilSpeed) < 0.004;
      if (settled) {
        at.oil = at.lean;
        at.oilSpeed = 0;
      }
      moving ||= !settled;
    }
    parts.material.bottleOil.uniforms.uLean.value = -Math.tan(at.oil);

    // Lean on the edge of the base, as a real bottle does, instead of sinking into the table.
    const side = at.lean < 0 ? 1 : -1;
    body.current.rotation.z = at.lean;
    body.current.position.set(
      side * FOOT * (1 - Math.cos(at.lean)),
      FOOT * Math.abs(Math.sin(at.lean)),
      0,
    );
    cap.current.position.y = CAP_LIFT * at.open;

    // Closed and upright, this is exactly the view in the product photo.
    const angle = degToRad(lerp(6, 34, at.above));
    const closest = CLOSED_HEIGHT / 0.7 / (2 * Math.tan(degToRad(12)));
    const distance = closest * lerp(1, 1.42, at.open);
    const middle = CLOSED_HEIGHT / 2 + 0.02 + (CAP_LIFT / 2) * at.open;
    camera.position.set(0, middle + distance * Math.sin(angle), distance * Math.cos(angle));
    camera.lookAt(0, middle, 0);

    if (moving) drawAgain();
    monitor.current?.record(delta, moving);
    if (!announced.current) {
      announced.current = true;
      requestAnimationFrame(() => requestAnimationFrame(onReady));
    }
  });

  return <Bottle parts={parts} refract={quality === "high"} bodyRef={body} capRef={cap} />;
}

export default function BottleViewCanvas(props: BottleViewProps) {
  const { quality, onLost } = props;
  return (
    <Canvas
      flat
      frameloop="demand"
      resize={MEASURE_AT_ONCE}
      dpr={[1, quality === "high" ? 2 : 1.5]}
      camera={{ fov: 24, near: 0.1, far: 60 }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement;
        // A closed canvas also reports this, late. It must not switch off the one that replaced it.
        const lost = () => canvas.isConnected && onLost();
        canvas.addEventListener("webglcontextlost", lost, { once: true });
      }}
    >
      <color attach="background" args={[BACKGROUND]} />
      <View {...props} />
    </Canvas>
  );
}
