import { Path, Vector2 } from "three";
import { CAVITY_BOTTOM } from "../scenes/choreography";

export const BOTTLE_HEIGHT = 2.1;

export function bottleProfile(): Vector2[] {
  const path = new Path();
  path.moveTo(0, 0.03);
  path.lineTo(0.4, 0);
  path.quadraticCurveTo(0.54, 0, 0.54, 0.12);
  path.lineTo(0.54, 1.36);
  path.bezierCurveTo(0.54, 1.62, 0.21, 1.58, 0.2, 1.8);
  path.lineTo(0.2, 1.98);
  path.quadraticCurveTo(0.245, 1.98, 0.245, 2.02);
  path.lineTo(0.245, 2.06);
  path.quadraticCurveTo(0.245, BOTTLE_HEIGHT, 0.2, BOTTLE_HEIGHT);
  path.lineTo(0.15, BOTTLE_HEIGHT);
  return path.getPoints(24);
}

/** The hollow inside the glass. The liquid uses this shape and is cut off at its level. */
export function cavityProfile(): Vector2[] {
  const path = new Path();
  path.moveTo(0, CAVITY_BOTTOM);
  path.lineTo(0.34, CAVITY_BOTTOM);
  path.quadraticCurveTo(0.47, CAVITY_BOTTOM, 0.47, 0.3);
  path.lineTo(0.47, 1.34);
  path.bezierCurveTo(0.47, 1.55, 0.15, 1.52, 0.14, 1.78);
  path.lineTo(0.14, BOTTLE_HEIGHT);
  return path.getPoints(24);
}

/** Polished cap that covers the neck. Its rim rests on the shoulder. */
export function capProfile(): Vector2[] {
  const path = new Path();
  path.moveTo(0.262, 1.86);
  path.lineTo(0.275, 1.845);
  path.lineTo(0.288, 1.86);
  path.lineTo(0.288, 2.4);
  path.quadraticCurveTo(0.288, 2.44, 0.25, 2.44);
  path.lineTo(0, 2.44);
  return path.getPoints(12);
}
