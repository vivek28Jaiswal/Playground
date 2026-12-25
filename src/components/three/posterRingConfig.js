export const POSTER_VERTEX_SHADER = /* glsl */ `
  uniform float uFlex;
  uniform float uTime;
  uniform vec2 uRepeat;
  uniform vec2 uOffset;
  varying vec2 vUv;

  void main() {
    vUv = uv * uRepeat + uOffset;
    vec3 pos = position;
    float flexAbs = abs(uFlex);
    float ySq = pos.y * pos.y * 4.0;
    pos.x -= uFlex * ySq * 0.42;
    pos.z -= flexAbs * ySq * 0.22;
    pos.z += sin(pos.y * 4.5 + uTime * 4.0) * pos.x * uFlex * 0.045;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

export const POSTER_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uMap;
  varying vec2 vUv;

  void main() {
    gl_FragColor = texture2D(uMap, vUv);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

function seeded(index, salt = 1) {
  const x = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453
  return x - Math.floor(x)
}

export function getBaseCameraZ(width, height) {
  const aspect = width / Math.max(height, 1)
  if (aspect < 0.62) return 17.8
  if (aspect < 0.85) return 15.6
  if (aspect < 1.15) return 13.2
  return 11.0
}

export function buildPosterConfigs(textures) {
  const count = textures.length
  const baseHeight = 1.08
  const posterAspect = 3 / 4
  const tiltRad = 0.42
  const baseRx = 4.15
  const baseRy = 2.38

  // Arc-length parameterization for even spacing around the tilted ellipse
  const samples = 360
  const cumLen = new Float32Array(samples + 1)
  let prevX = Math.cos(2.15) * baseRx
  let prevY = Math.sin(2.15) * baseRy
  for (let s = 1; s <= samples; s++) {
    const t = 2.15 - (s / samples) * Math.PI * 2
    const x = Math.cos(t) * baseRx
    const y = Math.sin(t) * baseRy
    cumLen[s] = cumLen[s - 1] + Math.hypot(x - prevX, y - prevY)
    prevX = x
    prevY = y
  }
  const totalLen = cumLen[samples]

  const getEvenAngle = (i) => {
    const target = (i / count) * totalLen
    for (let s = 1; s <= samples; s++) {
      if (cumLen[s] >= target) {
        const prev = cumLen[s - 1]
        const frac = (target - prev) / Math.max(cumLen[s] - prev, 1e-6)
        return 2.15 - ((s - 1 + frac) / samples) * Math.PI * 2
      }
    }
    return 2.15
  }

  return textures.map((tex, i) => {
    const stackPos = [0, 0, i * 0.003]
    const stackScale = 4.3

    const finalAngle = getEvenAngle(i) + (seeded(i, 5) - 0.5) * 0.015
    const startAngle = finalAngle + 0.95 + seeded(i, 6) * 0.25

    const finalRx = baseRx + (seeded(i, 7) - 0.5) * 0.14
    const finalRy = baseRy + (seeded(i, 8) - 0.5) * 0.1
    const finalZ = (i - (count - 1) / 2) * 0.05

    const rawX = Math.cos(finalAngle) * finalRx
    const rawY = Math.sin(finalAngle) * finalRy
    const finalX = rawX * Math.cos(tiltRad) - rawY * Math.sin(tiltRad)
    const finalY = rawX * Math.sin(tiltRad) + rawY * Math.cos(tiltRad)

    const finalRot = [0, 0, (seeded(i, 12) - 0.5) * 0.045]
    const finalScale = 0.95 + seeded(i, 13) * 0.06
    const floatPhase = seeded(i, 15) * Math.PI * 2

    return {
      texture: tex,
      width: baseHeight * posterAspect,
      height: baseHeight,
      stackPos,
      stackScale,
      startAngle,
      finalAngle,
      finalRx,
      finalRy,
      tiltRad,
      finalX,
      finalY,
      finalZ,
      finalRot,
      finalScale,
      floatSpeed: 0.55 + seeded(i, 14) * 0.4,
      floatPhase,
    }
  })
}
