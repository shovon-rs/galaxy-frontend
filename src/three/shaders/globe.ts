import { Color, ShaderMaterial } from "three";

export function createGlobeSurface(): ShaderMaterial {
  return new ShaderMaterial({
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vNormal;
      void main() {
        vec3 n = normalize(vNormal);
        float light = smoothstep(-0.7, 1.0, dot(n, normalize(vec3(-0.45, 0.55, 0.7))));
        vec3 colour = mix(vec3(0.6, 0.64, 0.65), vec3(0.96, 0.97, 0.97), light);
        gl_FragColor = vec4(colour, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
}

/** Round dots that shrink towards the edge of the globe. */
export function createDotMaterial(): ShaderMaterial {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uPixels: { value: 1000 }, uInk: { value: new Color("#3c474a") } },
    vertexShader: /* glsl */ `
      uniform float uPixels; // drawing height in real pixels
      varying float vFacing;
      void main() {
        vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
        vFacing = dot(normalize(normalMatrix * position), normalize(-viewPosition.xyz));
        gl_Position = projectionMatrix * viewPosition;
        gl_PointSize = 0.0165 * projectionMatrix[1][1] * uPixels * 0.5 / -viewPosition.z
                       * mix(0.6, 1.0, clamp(vFacing, 0.0, 1.0));
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uInk;
      varying float vFacing;
      void main() {
        if (vFacing < 0.02) discard;
        float round = smoothstep(0.5, 0.38, length(gl_PointCoord - 0.5));
        gl_FragColor = vec4(uInk, round * mix(0.25, 0.85, smoothstep(0.0, 0.5, vFacing)));
        #include <colorspace_fragment>
      }
    `,
  });
}

/** A line that draws itself from its start to its end. */
export function createRouteMaterial(): ShaderMaterial {
  return new ShaderMaterial({
    uniforms: { uDrawn: { value: 0 }, uColour: { value: new Color("#9a5216") } },
    vertexShader: /* glsl */ `
      varying float vAlong;
      void main() {
        vAlong = uv.x;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uDrawn;
      uniform vec3 uColour;
      varying float vAlong;
      void main() {
        if (vAlong > uDrawn) discard;
        gl_FragColor = vec4(uColour, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
}
