import {
  BufferAttribute,
  BufferGeometry,
  QuadraticBezierCurve3,
  SphereGeometry,
  TubeGeometry,
  Vector3,
} from "three";
import { landDots } from "./land-dots";

const DUBAI: [number, number] = [25.2, 55.3];

// Illustration only. Replace with the real delivery areas once the client confirms them.
const destinations: [number, number][] = [
  [51.5, -0.1],
  [41, 29],
  [6.5, 3.4],
  [-1.3, 36.8],
  [-26.2, 28],
  [19.1, 72.9],
  [1.3, 103.8],
  [22.3, 114.2],
];

function onGlobe([latitude, longitude]: [number, number], radius = 1): Vector3 {
  const a = (latitude * Math.PI) / 180;
  const b = (longitude * Math.PI) / 180;
  return new Vector3(
    Math.cos(a) * Math.sin(b),
    Math.sin(a),
    Math.cos(a) * Math.cos(b),
  ).multiplyScalar(radius);
}

function createDots(): BufferGeometry {
  const bytes = Uint8Array.from(atob(landDots), (letter) => letter.charCodeAt(0));
  const places = new Int16Array(bytes.buffer);
  const positions = new Float32Array((places.length / 2) * 3);
  for (let i = 0; i < places.length / 2; i++) {
    onGlobe([places[i * 2] / 100, places[i * 2 + 1] / 100], 1.002).toArray(positions, i * 3);
  }
  return new BufferGeometry().setAttribute("position", new BufferAttribute(positions, 3));
}

export function createGlobeGeometry() {
  const start = onGlobe(DUBAI, 1.004);
  const routes = destinations.map((place) => {
    const end = onGlobe(place, 1.004);
    const height = 1 + 0.42 * start.distanceTo(end);
    const middle = start.clone().add(end).normalize().multiplyScalar(height);
    return new TubeGeometry(new QuadraticBezierCurve3(start, middle, end), 48, 0.0045, 6);
  });
  return {
    sphere: new SphereGeometry(1, 72, 48),
    dots: createDots(),
    marker: new SphereGeometry(0.024, 20, 14),
    end: new SphereGeometry(0.012, 14, 10),
    routes,
    start,
    ends: destinations.map((place) => onGlobe(place, 1.004)),
  };
}
