import { Color, DoubleSide, ShaderMaterial, SRGBColorSpace, Vector3 } from "three";

type OilOptions = {
  /** Height of a full bottle, or 0 for one even tone. */
  depth?: number;
  /** An oil's own colour. Without it, the house amber is used. */
  colour?: string;
};

/** Shadow to highlight tones for one oil. */
function oilTones(colour?: string) {
  if (!colour) {
    return {
      deep: new Color("#4a2308"),
      body: new Color("#9a5216"),
      warm: new Color("#cf7a26"),
      glow: new Color("#f3b768"),
    };
  }
  const base = new Color(colour);
  const { h, s, l } = base.getHSL({ h: 0, s: 0, l: 0 }, SRGBColorSpace);
  const tone = (lightness: number, saturation = s) =>
    new Color().setHSL(
      h + (lightness - l) * 0.05,
      saturation,
      Math.min(0.86, lightness),
      SRGBColorSpace,
    );
  return {
    deep: tone(l * 0.45),
    body: tone(l * 0.92),
    warm: tone(l * 1.18 + 0.03),
    glow: tone(l * 1.3 + 0.16, Math.min(1, s * 1.1)),
  };
}

/**
 * Amber oil. Real liquid bends light through itself, which is too slow for phones,
 * so this paints the result: dark edges, a warm glow opposite the light, and one soft window.
 */
export function createOilMaterial({ depth = 0, colour }: OilOptions = {}): ShaderMaterial {
  const tones = oilTones(colour);
  return new ShaderMaterial({
    side: DoubleSide,
    uniforms: {
      uLevel: { value: 99 }, // everything above this height is cut away
      uLean: { value: 0 }, // slope of the surface when the bottle leans
      uRipple: { value: 0 },
      uPhase: { value: 0 },
      uDepth: { value: depth }, // height of a full bottle, or 0 for one even tone
      uLayers: { value: new Vector3() }, // top, heart and base notes
      uDeep: { value: tones.deep },
      uBody: { value: tones.body },
      uWarm: { value: tones.warm },
      uGlow: { value: tones.glow },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vView;
      varying vec3 vLocal;
      void main() {
        vLocal = position;
        vNormal = normalize(normalMatrix * normal);
        vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
        vView = -viewPosition.xyz;
        gl_Position = projectionMatrix * viewPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uLevel;
      uniform float uLean;
      uniform float uRipple;
      uniform float uPhase;
      uniform float uDepth;
      uniform vec3 uLayers;
      uniform vec3 uDeep;
      uniform vec3 uBody;
      uniform vec3 uWarm;
      uniform vec3 uGlow;
      varying vec3 vNormal;
      varying vec3 vView;
      varying vec3 vLocal;

      void main() {
        float wave = uRipple * (sin(vLocal.x * 9.0 + uPhase) + 0.5 * sin(vLocal.z * 13.0 - uPhase * 1.4));
        wave += uLean * vLocal.x;
        if (vLocal.y > uLevel + wave) discard;

        vec3 n = normalize(vNormal);
        vec3 v = normalize(vView);
        vec3 colour;

        if (gl_FrontFacing) {
          float facing = clamp(dot(n, v), 0.0, 1.0);

          // Light enters upper left and gathers lower right.
          float gather = dot(n, normalize(vec3(0.34, -0.36, 0.87)));
          float below = 0.0;
          if (uDepth > 0.0) {
            below = clamp((uLevel - vLocal.y) / uDepth, 0.0, 1.0);
            gather = gather * mix(0.8, 1.06, below) - 0.02;
          }
          colour = mix(uDeep, uBody, smoothstep(-0.25, 0.55, gather));
          colour = mix(colour, uWarm, smoothstep(0.42, 0.9, gather));
          colour = mix(colour, uGlow, smoothstep(0.78, 1.04, gather));
          colour = mix(uDeep, colour, smoothstep(0.0, 0.42, facing) * 0.55 + 0.45);

          // Reflection of one tall soft window.
          vec3 r = reflect(-v, n);
          float window = smoothstep(0.16, 0.0, abs(r.x + 0.84) - 0.03)
                       * smoothstep(0.5, 0.0, abs(r.y - 0.2) - 0.12);
          colour = mix(colour, vec3(1.0, 0.95, 0.88), (uDepth > 0.0 ? 0.22 : 0.62) * window);

          // Light leaving along the lower right edge.
          float rim = pow(1.0 - facing, 1.6) * smoothstep(0.05, 0.95, dot(n, normalize(vec3(0.6, -0.75, 0.0))));
          colour = mix(colour, uGlow * vec3(1.12, 0.96, 0.8), 0.6 * rim);

          if (uDepth > 0.0) {
            // Clear oil in a dark room: deep at the edges and the top, lit from low on the right.
            float core = smoothstep(0.1, 1.0, facing);
            float lit = smoothstep(-0.75, 0.6, n.x) * mix(0.55, 1.0, below);
            colour = pow(colour, vec3(1.4)) * 1.3;
            colour *= mix(0.1, 1.0, core) * mix(0.3, 1.12, lit);
            colour += uGlow * 0.5 * pow(1.0 - facing, 3.0) * smoothstep(0.2, 0.9, n.x) * below;

            // The oil climbs the glass slightly: a dark line with a bright one under it.
            float line = uLevel + wave - vLocal.y;
            colour = mix(colour, uDeep, 0.55 * smoothstep(0.022, 0.004, line));
            colour = mix(colour, uGlow, 0.5 * smoothstep(0.02, 0.0, abs(line - 0.04)));
          }
        } else {
          // Looking into the cut shows its far wall, coloured here as the liquid's surface.
          float edge = smoothstep(0.2, 0.47, length(vLocal.xz));
          float across = smoothstep(-0.5, 0.5, vLocal.x);
          colour = mix(uBody, uWarm, across);
          colour = mix(colour, uGlow, 0.45 * across * (1.0 - edge));
          colour = mix(colour, uDeep, 0.45 * edge * (1.0 - across));
        }

        if (uDepth > 0.0) {
          // Keep the light and shade, change the colour of each third.
          float height = 1.0 - (uLevel - vLocal.y) / uDepth + 0.006 * sin(vLocal.x * 7.0);
          float light = 0.35 + 2.6 * dot(colour, vec3(0.35, 0.5, 0.15));
          float isTop = smoothstep(0.655, 0.675, height);
          float isBase = 1.0 - smoothstep(0.325, 0.345, height);
          colour = mix(colour, vec3(0.66, 0.35, 0.065) * light, uLayers.x * isTop);
          colour = mix(colour, vec3(0.36, 0.072, 0.028) * light, uLayers.y * (1.0 - isTop) * (1.0 - isBase));
          colour = mix(colour, vec3(0.105, 0.028, 0.012) * light, uLayers.z * isBase);
        }

        gl_FragColor = vec4(colour, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
}
