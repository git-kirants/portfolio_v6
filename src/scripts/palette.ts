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

/** Fast deterministic bitwise hash in [0, 1) for crisp pixel dithering */
export function hash2D(x: number, y: number): number {
  let h =
    Math.imul(Math.trunc(x) | 0, 374761393) +
    Math.imul(Math.trunc(y) | 0, 668265263)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h = h ^ (h >>> 16)
  return (h >>> 0) / 4294967296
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

export function hasFinePointer(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  )
}

/**
 * Configure a Canvas 2D backing store.
 * Pixel-grid canvases default to maxDpr=1 because axis-aligned square cells
 * stay razor-sharp while cutting Retina/mobile fill-rate by 4x-9x.
 */
export function setupCanvas(
  canvas: HTMLCanvasElement,
  maxDpr = 1
): {
  ctx: CanvasRenderingContext2D | null
  w: number
  h: number
  dpr: number
} {
  const rect = canvas.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr)
  const w = Math.max(1, Math.floor(rect.width))
  const h = Math.max(1, Math.floor(rect.height))
  const targetW = Math.max(1, Math.floor(w * dpr))
  const targetH = Math.max(1, Math.floor(h * dpr))
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW
    canvas.height = targetH
  }
  const ctx = canvas.getContext("2d")
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.imageSmoothingEnabled = false
  }
  return { ctx, w, h, dpr }
}

/**
 * Pause animation work whenever a canvas scrolls off-screen or the tab is hidden.
 */
export function observeActive(
  el: Element,
  onChange: (active: boolean) => void
): () => void {
  let inView = true
  let visible = !document.hidden

  const emit = () => onChange(inView && visible)

  const io =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            inView = entries.some((e) => e.isIntersecting)
            emit()
          },
          { rootMargin: "120px 0px" }
        )
      : null
  io?.observe(el)

  const onVis = () => {
    visible = !document.hidden
    emit()
  }
  document.addEventListener("visibilitychange", onVis)

  return () => {
    io?.disconnect()
    document.removeEventListener("visibilitychange", onVis)
  }
}

/** Debounce window resize callbacks via requestAnimationFrame */
export function onResizeRaf(fn: () => void): () => void {
  let id = 0
  const handler = () => {
    if (id) return
    id = requestAnimationFrame(() => {
      id = 0
      fn()
    })
  }
  window.addEventListener("resize", handler, { passive: true })
  return () => {
    if (id) cancelAnimationFrame(id)
    window.removeEventListener("resize", handler)
  }
}

/**
 * Flush flat [x, y, x, y, ...] integer coordinate buckets in one fillStyle pass per color.
 */
export function flushColorBuckets(
  ctx: CanvasRenderingContext2D,
  colors: readonly string[],
  buckets: number[][],
  size: number
): void {
  for (let i = 0; i < colors.length; i++) {
    const pts = buckets[i]
    if (pts.length === 0) continue
    ctx.fillStyle = colors[i]
    for (let j = 0; j < pts.length; j += 2) {
      ctx.fillRect(pts[j], pts[j + 1], size, size)
    }
    pts.length = 0
  }
}
