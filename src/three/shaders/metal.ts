import { DoubleSide, ShaderMaterial } from "three";

/** Polished gold: it is mostly what it reflects, here a dark studio with bright side panels. */
export function createMetalMaterial(): ShaderMaterial {
  return new ShaderMaterial({
    side: DoubleSide,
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
      varying vec3 vNormal;
      varying vec3 vView;
      float panel(float at, float centre, float width, float blur) {
        return smoothstep(width + blur, width, abs(at - centre));
      }
      void main() {
        vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
        vec3 r = reflect(-normalize(vView), n);
        float tone = mix(0.36, 0.62, smoothstep(-0.6, 0.9, r.y));
        tone = mix(tone, 0.055, panel(r.x, -0.42, 0.1, 0.2));
        tone = mix(tone, 0.98, panel(r.x, -0.84, 0.1, 0.12));
        tone = mix(tone, 0.88, panel(r.x, 0.12, 0.1, 0.3));
        tone = mix(tone, 0.07, panel(r.x, 0.74, 0.08, 0.2));
        tone = mix(tone, 0.8, panel(r.x, 0.97, 0.02, 0.06));
        tone = mix(tone, 0.72, smoothstep(0.75, 0.98, n.y));
        // Gold colours its reflections; only the brightest ones turn pale.
        vec3 gold = mix(vec3(0.72, 0.36, 0.09), vec3(1.0, 0.76, 0.42), smoothstep(0.3, 1.0, tone));
        gl_FragColor = vec4(gold * tone * tone * 0.95, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
}
