import {
  CELL,
  GAP,
  THERMAL,
  flushColorBuckets,
  hasFinePointer,
  hash2D,
  onResizeRaf,
  prefersReducedMotion,
  setupCanvas,
} from "./palette"

/**
 * Fixed background canvas leaving a subtle dithered thermal blob trail
 * snapped to the 14px graph-paper grid as the pointer moves.
 * Sleeps completely when idle or on touch devices, and only clears its dirty bounding box.
 */
export function initCursorField(canvas: HTMLCanvasElement): () => void {
  if (prefersReducedMotion() || !hasFinePointer()) return () => {}

  let { ctx, w, h } = setupCanvas(canvas, 1)
  const buckets: number[][] = THERMAL.map(() => [])
  const size = CELL - GAP
  const radiusCells = 4

  let targetX = -999
  let targetY = -999
  let cx = -999
  let cy = -999
  let active = false
  let rafId = 0
  let lastDraw = 0

  // Dirty rect of previous blob so we never clear the entire viewport
  let prevX = 0
  let prevY = 0
  let prevW = 0
  let prevH = 0

  const clearPrev = () => {
    if (!ctx || prevW === 0) return
    ctx.clearRect(prevX, prevY, prevW, prevH)
    prevW = 0
    prevH = 0
  }

  const startLoop = () => {
    if (!rafId && !document.hidden) {
      rafId = requestAnimationFrame(tick)
    }
  }

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return
    targetX = e.clientX
    targetY = e.clientY
    if (!active) {
      cx = targetX
      cy = targetY
      active = true
    }
    startLoop()
  }

  const onLeave = () => {
    active = false
    targetX = -999
    targetY = -999
    clearPrev()
    if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
  }

  const onVis = () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
  }

  const offResize = onResizeRaf(() => {
    ;({ ctx, w, h } = setupCanvas(canvas, 1))
    prevW = 0
    prevH = 0
  })

  window.addEventListener("pointermove", onMove, { passive: true })
  document.addEventListener("pointerleave", onLeave)
  document.addEventListener("visibilitychange", onVis)

  const tick = (now: number) => {
    rafId = 0
    if (!ctx || !active || document.hidden) return

    if (now - lastDraw < 32) {
      rafId = requestAnimationFrame(tick)
      return
    }
    lastDraw = now

    clearPrev()

    cx += (targetX - cx) * 0.22
    cy += (targetY - cy) * 0.22

    const baseC = Math.floor(cx / CELL)
    const baseR = Math.floor(cy / CELL)

    const minX = Math.max(0, (baseC - radiusCells) * CELL)
    const minY = Math.max(0, (baseR - radiusCells) * CELL)
    const maxX = Math.min(w, (baseC + radiusCells + 1) * CELL)
    const maxY = Math.min(h, (baseR + radiusCells + 1) * CELL)

    prevX = minX
    prevY = minY
    prevW = Math.max(0, maxX - minX)
    prevH = Math.max(0, maxY - minY)

    ctx.globalAlpha = 0.22
    for (let dr = -radiusCells; dr <= radiusCells; dr++) {
      for (let dc = -radiusCells; dc <= radiusCells; dc++) {
        const gc = baseC + dc
        const gr = baseR + dr
        const dist = Math.hypot(dc, dr)
        const d = hash2D(gc, gr)
        const heat = 1 - dist / (radiusCells + 0.5) + (d - 0.5) * 0.25
        if (heat < 0.28) continue

        let idx = 0
        if (heat > 0.85) idx = 4
        else if (heat > 0.68) idx = 2
        else if (heat > 0.52) idx = 3
        else if (heat > 0.38) idx = 1

        buckets[idx].push(gc * CELL + 1, gr * CELL + 1)
      }
    }
    flushColorBuckets(ctx, THERMAL, buckets, size)
    ctx.globalAlpha = 1

    // Sleep immediately once blob settles at the cursor
    if (Math.hypot(targetX - cx, targetY - cy) > 0.6) {
      rafId = requestAnimationFrame(tick)
    }
  }

  return () => {
    if (rafId) cancelAnimationFrame(rafId)
    window.removeEventListener("pointermove", onMove)
    document.removeEventListener("pointerleave", onLeave)
    document.removeEventListener("visibilitychange", onVis)
    offResize()
  }
}
