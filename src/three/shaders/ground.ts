import { Color, CustomBlending, OneFactor, ShaderMaterial } from "three";

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv * 2.0 - 1.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Dark, slow gradients show bands of colour on many screens. A little noise hides them.
const noise = /* glsl */ `
  float noise() {
    return fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) / 160.0;
  }
`;

// The picture seen through the glass is mixed in linear light, which would look too bright.
const matchPage = /* glsl */ `
  float matchPage(float alpha) {
    bool linear = linearToOutputTexel(vec4(0.5)).r < 0.51;
    return linear ? pow(alpha, 2.2) : alpha;
  }
`;

// Clear glass only shows what is drawn with the solid objects. So this light is drawn with them,
// and custom blending still lets it fade into the page.
const seenThroughGlass = {
  transparent: false,
  blending: CustomBlending,
  blendSrcAlpha: OneFactor,
  depthWrite: false,
} as const;

/** The table under the bottle: warm light that has passed through the oil. */
export function createGroundMaterial(colour = "#d08630"): ShaderMaterial {
  return new ShaderMaterial({
    ...seenThroughGlass,
    uniforms: {
      uFill: { value: 0 },
      uTint: { value: new Color(colour).lerp(new Color("#e09a45"), 0.4) },
    },
    vertexShader,
    fragmentShader: /* glsl */ `
      uniform float uFill;
      uniform vec3 uTint;
      varying vec2 vUv;
      ${noise}
      ${matchPage}
      void main() {
        float pool = smoothstep(1.0, 0.0, length(vUv));
        float glow = smoothstep(0.6, 0.0, length((vUv - vec2(0.3, 0.06)) * vec2(1.0, 1.4)));
        float contact = smoothstep(0.4, 0.27, length(vUv));
        float alpha = (0.2 * pool * pool + 0.5 * glow * glow) * mix(0.35, 1.0, uFill);
        alpha = clamp(alpha * (1.0 - 0.7 * contact) + noise() * pool, 0.0, 1.0);
        gl_FragColor = vec4(uTint, matchPage(alpha));
        #include <colorspace_fragment>
      }
    `,
  });
}

/** Soft light on the wall behind the bottle, so clear glass stands out from the dark page. */
export function createHaloMaterial(): ShaderMaterial {
  return new ShaderMaterial({
    ...seenThroughGlass,
    uniforms: { uTint: { value: new Color("#b87a3a") } },
    vertexShader,
    fragmentShader: /* glsl */ `
      uniform vec3 uTint;
      varying vec2 vUv;
      ${noise}
      ${matchPage}
      void main() {
        float light = smoothstep(1.0, 0.0, length(vUv));
        gl_FragColor = vec4(uTint, matchPage(clamp(0.6 * light * light + noise() * light, 0.0, 1.0)));
        #include <colorspace_fragment>
      }
    `,
  });
}
