export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))
export const mix = (a: number, b: number, k: number) => a + (b - a) * k
/** Progress of `v` from `a` to `b`, clamped to 0…1. */
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a))

export const smooth = (k: number) => k * k * (3 - 2 * k)
export const inOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2)
export const out = (k: number) => 1 - Math.pow(1 - k, 4)
/** Overshoots a little before it settles. */
export const outBack = (k: number) => 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2)
export const bounce = (k: number) => {
  const n = 7.5625
  if (k < 1 / 2.75) return n * k * k
  if (k < 2 / 2.75) return n * (k - 1.5 / 2.75) ** 2 + 0.75
  if (k < 2.5 / 2.75) return n * (k - 2.25 / 2.75) ** 2 + 0.9375
  return n * (k - 2.625 / 2.75) ** 2 + 0.984375
}

/** Stable pseudo-random 0…1 for an index. */
export const noise = (i: number, salt = 0) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453
  return v - Math.floor(v)
}

type Rgb = [number, number, number]
export const mixColor = (a: Rgb, b: Rgb, k: number) =>
  `rgb(${Math.round(mix(a[0], b[0], k))} ${Math.round(mix(a[1], b[1], k))} ${Math.round(mix(a[2], b[2], k))})`
export type { Rgb }
