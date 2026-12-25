"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { MathUtils } from "three";
import { Bottle, createBottleParts } from "../scenes/bottle";
import { CLOSED_HEIGHT, FULL_LEVEL } from "../scenes/choreography";
import { BACKGROUND } from "./background";

function Photo({ colour, onReady }: { colour: string; onReady: () => void }) {
  const parts = useMemo(() => {
    const created = createBottleParts(160, colour);
    created.material.bottleOil.uniforms.uLevel.value = FULL_LEVEL;
    created.material.shadow.uniforms.uFill.value = 1;
    return created;
  }, [colour]);

  useEffect(
    () => () =>
      [...Object.values(parts.geometry), ...Object.values(parts.material)].forEach((part) =>
        part.dispose(),
      ),
    [parts],
  );

  useFrame(({ camera }) => {
    const angle = MathUtils.degToRad(6);
    const distance = CLOSED_HEIGHT / 0.7 / (2 * Math.tan(MathUtils.degToRad(12)));
    const middle = CLOSED_HEIGHT / 2 + 0.02;
    camera.position.set(0, middle + distance * Math.sin(angle), distance * Math.cos(angle));
    camera.lookAt(0, middle, 0);
    requestAnimationFrame(() => requestAnimationFrame(onReady));
  });

  return <Bottle parts={parts} refract />;
}

export default function BottlePhotoCanvas(props: { colour: string; onReady: () => void }) {
  return (
    <Canvas flat frameloop="demand" dpr={2} camera={{ fov: 24, near: 0.1, far: 60 }}>
      <color attach="background" args={[BACKGROUND]} />
      <Photo {...props} />
    </Canvas>
  );
}
