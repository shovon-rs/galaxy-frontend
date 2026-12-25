import type { RefObject } from "react";
import { CylinderGeometry, LatheGeometry, PlaneGeometry, type Group } from "three";
import { bottleProfile, capProfile, cavityProfile } from "../objects/profiles";
import { createGlassSurface, createRefraction } from "../shaders/glass";
import { createGroundMaterial, createHaloMaterial } from "../shaders/ground";
import { createMetalMaterial } from "../shaders/metal";
import { createOilMaterial } from "../shaders/oil";
import { CAVITY_BOTTOM, FULL_LEVEL } from "./choreography";

export function createBottleParts(segments: number, colour?: string) {
  return {
    geometry: {
      bottle: new LatheGeometry(bottleProfile(), segments),
      cavity: new LatheGeometry(cavityProfile(), segments),
      cap: new LatheGeometry(capProfile(), segments),
      rod: new CylinderGeometry(0.028, 0.028, 1.75, 20).translate(0, 1.2, 0),
      ground: new PlaneGeometry(3.4, 3.4),
      halo: new PlaneGeometry(3.6, 4.2),
    },
    material: {
      bottleOil: createOilMaterial({ depth: FULL_LEVEL - CAVITY_BOTTOM, colour }),
      glass: createGlassSurface(),
      refraction: createRefraction(),
      metal: createMetalMaterial(),
      shadow: createGroundMaterial(colour),
      halo: createHaloMaterial(),
    },
  };
}

type BottleParts = ReturnType<typeof createBottleParts>;

type BottleProps = {
  parts: BottleParts;
  refract: boolean;
  /** Everything except the shadow. */
  bodyRef?: RefObject<Group | null>;
  capRef?: RefObject<Group | null>;
};

export function Bottle({ parts: { geometry, material }, refract, bodyRef, capRef }: BottleProps) {
  return (
    <>
      <mesh
        geometry={geometry.halo}
        material={material.halo}
        position={[0, 1.25, -0.9]}
        renderOrder={-1}
      />
      <mesh
        geometry={geometry.ground}
        material={material.shadow}
        rotation-x={-Math.PI / 2}
        position-y={-0.002}
      />
      <group ref={bodyRef}>
        <mesh geometry={geometry.cavity} material={material.bottleOil} />
        {refract && <mesh geometry={geometry.bottle} material={material.refraction} />}
        <mesh geometry={geometry.bottle} material={material.glass} renderOrder={2} />
        <group ref={capRef}>
          <mesh geometry={geometry.cap} material={material.metal} />
          <mesh geometry={geometry.rod} material={material.glass} renderOrder={1} />
        </group>
      </group>
    </>
  );
}
