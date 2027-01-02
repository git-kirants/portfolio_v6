import {
  CELL,
  GAP,
  THERMAL,
  flushColorBuckets,
  hasFinePointer,
  hash2D,
  noise2D,
  observeActive,
  onResizeRaf,
  prefersReducedMotion,
  setupCanvas,
} from "./palette"

const STEP_MS = 95 // ~10.5 fps stepped thermal motion — crisp and light on CPU

/**
 * Full-bleed undulating thermal pixel-grid wave under the Hero top bar.
 * Diagonal bands of navy -> royal blue -> golden yellow -> red-orange -> neon lime,
 * with crisp white 2px gaps and dithered edges fading into white graph paper.
 */
export function initHeroHeatmap(canvas: HTMLCanvasElement): () => void {
  const reduce = prefersReducedMotion()
  const finePointer = hasFinePointer()
  let rafId = 0
  let isActive = true
  let lastDraw = 0
  let pointerX = -999
  let pointerY = -999
  let rectLeft = 0
  let rectTop = 0
  let rectBottom = 0

  let { ctx, w, h } = setupCanvas(canvas, 1)
  const buckets: number[][] = THERMAL.map(() => [])

  const updateRect = () => {
    const r = canvas.getBoundingClientRect()
    rectLeft = r.left
    rectTop = r.top
    rectBottom = r.bottom
  }
  updateRect()

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return
    if (e.clientY < rectTop - 80 || e.clientY > rectBottom + 80) {
      pointerX = -999
      pointerY = -999
      return
    }
    pointerX = e.clientX - rectLeft
    pointerY = e.clientY - rectTop
  }
  const onLeave = () => {
    pointerX = -999
    pointerY = -999
  }
  const onScroll = () => {
    updateRect()
  }

  if (finePointer && !reduce) {
    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("pointerleave", onLeave)
    window.addEventListener("scroll", onScroll, { passive: true })
  }

  const offResize = onResizeRaf(() => {
    ;({ ctx, w, h } = setupCanvas(canvas, 1))
    updateRect()
    draw(elapsedSec(performance.now()))
  })

  const start = performance.now()
  const elapsedSec = (now: number) => (reduce ? 1.8 : (now - start) / 1000)

  function draw(t: number) {
    if (!ctx) return
    ctx.clearRect(0, 0, w, h)

    const cols = Math.ceil(w / CELL) + 1
    const rows = Math.ceil(h / CELL) + 1
    const size = CELL - GAP
    const invCols = 1 / Math.max(1, cols)
    const invRows = 1 / Math.max(1, rows)
    const hasPointer = pointerX > -100

    for (let r = 0; r < rows; r++) {
      const ny = r * invRows
      const py = r * CELL
      const topBias = Math.pow(Math.max(0, 1 - ny * 1.28), 0.75)
      const mult = 0.32 + topBias * 0.95
      const leftCurve = 0.45 + 0.55 * Math.sin(Math.min(1, ny * 1.25) * Math.PI)
      const rN1 = r * 0.115 + t * 0.07
      const rN2 = r * 0.18 - t * 0.06
      const dyNorm = hasPointer ? (py - pointerY) / 140 : 0
      const dy2 = dyNorm * dyNorm

      for (let c = 0; c < cols; c++) {
        const nx = c * invCols
        const px = c * CELL

        // Diagonal wave field mirroring craft.wild.as hero visual
        const diag = nx * 2.15 + ny * 0.92
        const n1 = noise2D(c * 0.095 - t * 0.16, rN1)
        const n2 = noise2D(c * 0.22 + t * 0.09, rN2)
        const wave = Math.sin(diag * 4.4 - t * 0.55 + n1 * 2.8) * 0.5 + 0.5

        // Hotter core sweeping left & drifting diagonally across right edge
        const leftHeat = Math.max(0, 1 - nx * 2.0) * 0.58 * leftCurve
        const rightHeat = Math.max(0, (nx - 0.72) * 2.4) * 0.65

        // Subtle pointer thermal disturbance
        let pBoost = 0
        if (hasPointer && dy2 < 1.6) {
          const dxNorm = (px - pointerX) / 140
          const d2 = dxNorm * dxNorm + dy2
          if (d2 < 1.6) pBoost = (1 - d2 / 1.6) * 0.55
        }

        const energy =
          (wave * 0.48 + n1 * 0.42 + n2 * 0.14 + leftHeat + rightHeat + pBoost) *
          mult

        // Dithered threshold dissolving cleanly into white paper below
        const dither = hash2D(c, r)
        const falloff = ny * 0.82 - (n1 * 0.34 + leftHeat * 0.26 + rightHeat * 0.2)
        if (energy < 0.34 + falloff * 0.55 + (dither - 0.5) * 0.22) continue

        // Map energy to crisp discrete palette stops (batched per color)
        const shifted = energy + (dither - 0.5) * 0.18
        let idx = 0
        if (shifted > 1.12) idx = 4 // neon lime peak
        else if (shifted > 0.88) idx = 3 // red-orange
        else if (shifted > 0.68) idx = 2 // golden yellow
        else if (shifted > 0.48) idx = 1 // royal blue

        buckets[idx].push(px + 1, py + 1)
      }
    }

    flushColorBuckets(ctx, THERMAL, buckets, size)
  }

  const tick = (now: number) => {
    rafId = 0
    if (!isActive || reduce) return
    if (now - lastDraw >= STEP_MS) {
      lastDraw = now
      draw((now - start) / 1000)
    }
    rafId = requestAnimationFrame(tick)
  }

  const startLoop = () => {
    if (!reduce && isActive && !rafId) {
      rafId = requestAnimationFrame(tick)
    }
  }

  draw(1.8)
  const offActive = observeActive(canvas, (active) => {
    isActive = active
    if (active) {
      lastDraw = 0
      startLoop()
    } else if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
  })
  startLoop()

  return () => {
    if (rafId) cancelAnimationFrame(rafId)
    offActive()
    offResize()
    window.removeEventListener("pointermove", onMove)
    document.removeEventListener("pointerleave", onLeave)
    window.removeEventListener("scroll", onScroll)
  }
}

/**
 * Compact horizontal dithered heatmap strip for sub-pages (/work, /projects/[id]).
 */
export function initBannerHeatmap(canvas: HTMLCanvasElement): () => void {
  const reduce = prefersReducedMotion()
  let rafId = 0
  let isActive = true
  let lastDraw = 0
  let { ctx, w, h } = setupCanvas(canvas, 1)
  const buckets: number[][] = THERMAL.map(() => [])

  const offResize = onResizeRaf(() => {
    ;({ ctx, w, h } = setupCanvas(canvas, 1))
    draw(reduce ? 1.2 : (performance.now() - start) / 1000)
  })

  function draw(t: number) {
    if (!ctx) return
    ctx.clearRect(0, 0, w, h)
    const cols = Math.ceil(w / CELL) + 1
    const rows = Math.ceil(h / CELL) + 1
    const size = CELL - GAP
    const invCols = 1 / Math.max(1, cols - 1)
    const invRows = 1 / Math.max(1, rows - 1)

    for (let r = 0; r < rows; r++) {
      const ny = r * invRows
      const bandMask = 1 - Math.abs(ny - 0.5) * 2
      const maskMult = 0.45 + bandMask * 0.65
      const rNoise = r * 0.28 + t * 0.1
      const py = r * CELL + 1

      for (let c = 0; c < cols; c++) {
        const nx = c * invCols
        const n = noise2D(c * 0.14 - t * 0.25, rNoise)
        const dither = hash2D(c, r)
        const wave = Math.sin(nx * 6.5 - t * 0.7 + n * 2.4) * 0.5 + 0.5
        const val = (wave * 0.55 + n * 0.5) * maskMult
        if (val < 0.34 + (dither - 0.5) * 0.24) continue

        const s = val + (dither - 0.5) * 0.16
        let idx = 0
        if (s > 0.88) idx = 4
        else if (s > 0.74) idx = 3
        else if (s > 0.6) idx = 2
        else if (s > 0.45) idx = 1
        buckets[idx].push(c * CELL + 1, py)
      }
    }

    flushColorBuckets(ctx, THERMAL, buckets, size)
  }

  const start = performance.now()
  const tick = (now: number) => {
    rafId = 0
    if (!isActive || reduce) return
    if (now - lastDraw >= STEP_MS) {
      lastDraw = now
      draw((now - start) / 1000)
    }
    rafId = requestAnimationFrame(tick)
  }

  const startLoop = () => {
    if (!reduce && isActive && !rafId) {
      rafId = requestAnimationFrame(tick)
    }
  }

  draw(1.2)
  const offActive = observeActive(canvas, (active) => {
    isActive = active
    if (active) {
      lastDraw = 0
      startLoop()
    } else if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
  })
  startLoop()

  return () => {
    if (rafId) cancelAnimationFrame(rafId)
    offActive()
    offResize()
  }
}
