import { Color, DoubleSide, FrontSide, MeshPhysicalMaterial, ShaderMaterial } from "three";

/** The surface of clear glass: darker edges and soft window reflections. Cheap enough for phones. */
export function createGlassSurface(): ShaderMaterial {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
    uniforms: { uEdge: { value: new Color("#4d595c") } },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
        vView = -viewPosition.xyz;
        gl_Position = projectionMatrix * viewPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uEdge;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float side = gl_FrontFacing ? 1.0 : -1.0;
        vec3 n = normalize(vNormal) * side;
        vec3 v = normalize(vView);
        float edge = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.6);
        vec3 r = reflect(-v, n);
        float left = smoothstep(0.1, 0.0, abs(r.x + 0.8) - 0.07) * smoothstep(0.5, 0.0, abs(r.y - 0.1) - 0.3);
        float right = smoothstep(0.05, 0.0, abs(r.x - 0.93) - 0.015) * smoothstep(0.5, 0.0, abs(r.y - 0.1) - 0.3);
        float light = gl_FrontFacing ? max(0.75 * left, 0.5 * right) : 0.0;
        float alpha = max(edge * (gl_FrontFacing ? 0.62 : 0.22), light);
        gl_FragColor = vec4(mix(uEdge, vec3(1.0), light / max(alpha, 0.001)), alpha + 0.015);
        #include <colorspace_fragment>
      }
    `,
  });
}

/**
 * Bends what is behind the glass, so the oil fills it to the edge as in real life.
 * It draws the scene twice, so only strong computers use it, underneath the surface above.
 */
export function createRefraction(): MeshPhysicalMaterial {
  return new MeshPhysicalMaterial({
    side: FrontSide,
    roughness: 0,
    transmission: 1,
    ior: 1.45,
    thickness: 0.12,
    specularIntensity: 0,
  });
}
