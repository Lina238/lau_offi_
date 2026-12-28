import { Effect, EffectAttribute } from 'postprocessing'
import { Uniform, Color } from 'three'

// Effet "dessin" : contours à l'encre (détection de bords sur la profondeur et la couleur),
// traits qui tremblent à 8 images/s comme une animation dessinée à la main, grain de papier.
const fragment = /* glsl */ `
uniform float uStrength;
uniform float uWidth;
uniform vec3 uInk;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void mainUv(inout vec2 uv) {
  float t = floor(time * 8.0);
  vec2 p = uv * resolution / 70.0;
  vec2 n = vec2(vnoise(p + t * 3.1), vnoise(p + 17.0 + t * 2.3)) - 0.5;
  uv += n * texelSize * uStrength;
}
float vz(vec2 uv) {
  float d = readDepth(uv);
  return d >= 0.9999 ? -60.0 : getViewZ(d);
}
float lum(vec2 uv) { return dot(texture2D(inputBuffer, uv).rgb, vec3(0.299, 0.587, 0.114)); }
void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  float t = floor(time * 8.0);
  float w = uWidth * (0.85 + 0.35 * hash(floor(uv * resolution / 40.0) + t));
  vec2 o = texelSize * w;
  float c = vz(uv);
  float dz = abs(vz(uv + vec2(o.x, 0.0)) - c) + abs(vz(uv - vec2(o.x, 0.0)) - c)
           + abs(vz(uv + vec2(0.0, o.y)) - c) + abs(vz(uv - vec2(0.0, o.y)) - c);
  float edgeD = smoothstep(0.035, 0.1, dz / max(abs(c), 0.001));
  float l = lum(uv);
  float dl = abs(lum(uv + vec2(o.x, 0.0)) - l) + abs(lum(uv - vec2(o.x, 0.0)) - l)
           + abs(lum(uv + vec2(0.0, o.y)) - l) + abs(lum(uv - vec2(0.0, o.y)) - l);
  float edgeL = smoothstep(0.22, 0.45, dl) * inputColor.a;
  float edge = max(edgeD, edgeL * 0.8);

  vec3 col = inputColor.rgb;
  vec3 q = floor(col * 6.0 + 0.5) / 6.0;
  col = mix(col, q, 0.3);
  float g = vnoise(uv * resolution / 2.2) * 0.6 + vnoise(uv * resolution / 9.0) * 0.4;
  col *= 0.92 + 0.12 * g;
  // hachures dans les ombres
  float shade = 1.0 - smoothstep(0.18, 0.42, l);
  float hatch = step(0.62, fract((gl_FragCoord.x + gl_FragCoord.y) / 5.0)) * shade * inputColor.a;
  col = mix(col, uInk, hatch * 0.45);

  col = mix(col, uInk, edge);
  outputColor = vec4(col, max(inputColor.a, edge));
}
`

export class SketchEffect extends Effect {
  constructor({ strength = 3, width = 1.4, ink = '#1b0f1e' } = {}) {
    super('SketchEffect', fragment, {
      attributes: EffectAttribute.DEPTH,
      uniforms: new Map([
        ['uStrength', new Uniform(strength)],
        ['uWidth', new Uniform(width)],
        ['uInk', new Uniform(new Color(ink))],
      ]),
    })
  }
}
