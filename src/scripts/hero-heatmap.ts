import {
  CELL,
  GAP,
  THERMAL,
  hash2D,
  noise2D,
  prefersReducedMotion,
  setupCanvas,
} from "./palette"

/**
 * Full-bleed undulating thermal pixel-grid wave under the Hero top bar.
 * Diagonal bands of navy -> royal blue -> golden yellow -> red-orange -> neon lime,
 * with crisp white 2px gaps and dithered edges fading into white graph paper.
 */
export function initHeroHeatmap(canvas: HTMLCanvasElement): () => void {
  const reduce = prefersReducedMotion()
  let rafId = 0
  let pointerX = -999
  let pointerY = -999

  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect()
    pointerX = e.clientX - r.left
    pointerY = e.clientY - r.top
  }
  const onLeave = () => {
    pointerX = -999
    pointerY = -999
  }
  window.addEventListener("pointermove", onMove, { passive: true })
  window.addEventListener("pointerleave", onLeave)

  let { ctx, w, h } = setupCanvas(canvas)
  const onResize = () => {
    ;({ ctx, w, h } = setupCanvas(canvas))
    if (reduce) draw(0)
  }
  window.addEventListener("resize", onResize)

  function draw(t: number) {
    if (!ctx) return
    ctx.clearRect(0, 0, w, h)

    const cols = Math.ceil(w / CELL) + 1
    const rows = Math.ceil(h / CELL) + 1
    const size = CELL - GAP

    for (let r = 0; r < rows; r++) {
      const ny = r / Math.max(1, rows)
      for (let c = 0; c < cols; c++) {
        const nx = c / Math.max(1, cols)
        const px = c * CELL
        const py = r * CELL

        // Diagonal wave field mirroring craft.wild.as hero visual
        const diag = nx * 2.15 + ny * 0.92
        const n1 = noise2D(c * 0.095 - t * 0.16, r * 0.115 + t * 0.07)
        const n2 = noise2D(c * 0.22 + t * 0.09, r * 0.18 - t * 0.06)
        const wave = Math.sin(diag * 4.4 - t * 0.55 + n1 * 2.8) * 0.5 + 0.5

        // Hotter core sweeping left & drifting diagonally across right edge
        const leftCurve = 0.45 + 0.55 * Math.sin(Math.min(1, ny * 1.25) * Math.PI)
        const leftHeat = Math.max(0, 1 - nx * 2.0) * 0.58 * leftCurve
        const rightHeat = Math.max(0, (nx - 0.72) * 2.4) * 0.65
        const topBias = Math.pow(Math.max(0, 1 - ny * 1.28), 0.75)

        // Subtle pointer thermal disturbance
        let pBoost = 0
        if (pointerX > -100) {
          const dx = (px - pointerX) / 140
          const dy = (py - pointerY) / 140
          const d2 = dx * dx + dy * dy
          if (d2 < 1.6) pBoost = Math.max(0, 1 - d2 / 1.6) * 0.55
        }

        const energy =
          (wave * 0.48 + n1 * 0.42 + n2 * 0.14 + leftHeat + rightHeat + pBoost) *
          (0.32 + topBias * 0.95)

        // Dithered threshold dissolving cleanly into white paper below
        const dither = hash2D(c + Math.floor(t * 0.4) * 0, r)
        const falloff = ny * 0.82 - (n1 * 0.34 + leftHeat * 0.26 + rightHeat * 0.2)
        if (energy < 0.34 + falloff * 0.55 + (dither - 0.5) * 0.22) continue

        // Map energy to crisp discrete palette stops (no muddy gradients)
        let color: string
        const shifted = energy + (dither - 0.5) * 0.18
        if (shifted > 1.12) color = THERMAL[4] // neon lime peak
        else if (shifted > 0.88) color = THERMAL[3] // red-orange
        else if (shifted > 0.68) color = THERMAL[2] // golden yellow
        else if (shifted > 0.48) color = THERMAL[1] // royal blue
        else color = THERMAL[0] // deep navy

        ctx.fillStyle = color
        ctx.fillRect(px + 1, py + 1, size, size)
      }
    }
  }

  const start = performance.now()
  const tick = (now: number) => {
    const t = (now - start) / 1000
    draw(t)
    rafId = requestAnimationFrame(tick)
  }

  if (reduce) {
    draw(1.8)
  } else {
    rafId = requestAnimationFrame(tick)
  }

  return () => {
    cancelAnimationFrame(rafId)
    window.removeEventListener("pointermove", onMove)
    window.removeEventListener("pointerleave", onLeave)
    window.removeEventListener("resize", onResize)
  }
}

/**
 * Compact horizontal dithered heatmap strip for sub-pages (/work, /projects/[id]).
 */
export function initBannerHeatmap(canvas: HTMLCanvasElement): () => void {
  const reduce = prefersReducedMotion()
  let rafId = 0
  let { ctx, w, h } = setupCanvas(canvas)
  const onResize = () => {
    ;({ ctx, w, h } = setupCanvas(canvas))
    if (reduce) draw(1.2)
  }
  window.addEventListener("resize", onResize)

  function draw(t: number) {
    if (!ctx) return
    ctx.clearRect(0, 0, w, h)
    const cols = Math.ceil(w / CELL) + 1
    const rows = Math.ceil(h / CELL) + 1
    const size = CELL - GAP

    for (let r = 0; r < rows; r++) {
      const ny = r / Math.max(1, rows - 1)
      const bandMask = 1 - Math.abs(ny - 0.5) * 2
      for (let c = 0; c < cols; c++) {
        const nx = c / Math.max(1, cols - 1)
        const n = noise2D(c * 0.14 - t * 0.25, r * 0.28 + t * 0.1)
        const dither = hash2D(c, r)
        const wave = Math.sin(nx * 6.5 - t * 0.7 + n * 2.4) * 0.5 + 0.5
        const val = (wave * 0.55 + n * 0.5) * (0.45 + bandMask * 0.65)
        if (val < 0.34 + (dither - 0.5) * 0.24) continue

        let color: string = THERMAL[0]
        const s = val + (dither - 0.5) * 0.16
        if (s > 0.88) color = THERMAL[4]
        else if (s > 0.74) color = THERMAL[3]
        else if (s > 0.6) color = THERMAL[2]
        else if (s > 0.45) color = THERMAL[1]
        ctx.fillStyle = color
        ctx.fillRect(c * CELL + 1, r * CELL + 1, size, size)
      }
    }
  }

  const start = performance.now()
  const tick = (now: number) => {
    draw((now - start) / 1000)
    rafId = requestAnimationFrame(tick)
  }

  if (reduce) draw(1.2)
  else rafId = requestAnimationFrame(tick)

  return () => {
    cancelAnimationFrame(rafId)
    window.removeEventListener("resize", onResize)
  }
}
