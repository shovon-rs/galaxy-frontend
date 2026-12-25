import { Color, ShaderMaterial } from "three";

/** Soft shadow under the bottle, warmed by light passing through the oil. */
export function createGroundMaterial(colour = "#d08630"): ShaderMaterial {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uFill: { value: 0 }, uTint: { value: new Color(colour) } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uFill;
      uniform vec3 uTint;
      varying vec2 vUv;
      void main() {
        float contact = smoothstep(0.42, 0.2, length(vUv));
        float shade = smoothstep(1.0, 0.0, length(vUv - vec2(0.12, 0.0)));
        float glow = smoothstep(0.55, 0.0, length((vUv - vec2(0.36, -0.06)) * vec2(1.0, 1.5))) * uFill;
        vec3 colour = mix(vec3(0.02, 0.025, 0.027), uTint, clamp(glow * 1.4, 0.0, 1.0));
        float alpha = 0.2 * contact + 0.2 * shade * shade + 0.34 * glow;
        gl_FragColor = vec4(colour, alpha);
        #include <colorspace_fragment>
      }
    `,
  });
}
