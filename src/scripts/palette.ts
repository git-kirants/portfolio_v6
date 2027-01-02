export const CELL = 14
export const GAP = 2

export const PALETTE = {
  navy: "#1c2541",
  blue: "#3b5bd9",
  yellow: "#f5c518",
  red: "#e0492a",
  neon: "#d8ff00",
  violet: "#6c4cf1",
  ink: "#0a0a0a",
} as const

// Discrete thermal ramp ordered cold -> hot (exact craft.wild.as feel)
export const THERMAL = [
  PALETTE.navy,
  PALETTE.blue,
  PALETTE.yellow,
  PALETTE.red,
  PALETTE.neon,
] as const

/** Deterministic pseudo-random hash in [0, 1) for crisp pixel dithering */
export function hash2D(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123
  return n - Math.floor(n)
}

/** Smooth 2D value noise in [0, 1) */
export function noise2D(x: number, y: number): number {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const xf = x - xi
  const yf = y - yi
  const u = xf * xf * (3 - 2 * xf)
  const v = yf * yf * (3 - 2 * yf)
  const a = hash2D(xi, yi)
  const b = hash2D(xi + 1, yi)
  const c = hash2D(xi, yi + 1)
  const d = hash2D(xi + 1, yi + 1)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export function setupCanvas(canvas: HTMLCanvasElement): {
  ctx: CanvasRenderingContext2D | null
  w: number
  h: number
  dpr: number
} {
  const rect = canvas.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = Math.max(1, Math.floor(rect.width))
  const h = Math.max(1, Math.floor(rect.height))
  if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
    canvas.width = w * dpr
    canvas.height = h * dpr
  }
  const ctx = canvas.getContext("2d")
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  return { ctx, w, h, dpr }
}
