import {
  CELL,
  GAP,
  THERMAL,
  hash2D,
  prefersReducedMotion,
  setupCanvas,
} from "./palette"

/**
 * Fixed background canvas leaving a subtle dithered thermal blob trail
 * snapped to the 14px graph-paper grid as the pointer moves.
 */
export function initCursorField(canvas: HTMLCanvasElement): () => void {
  if (prefersReducedMotion()) return () => {}

  let { ctx, w, h } = setupCanvas(canvas)
  let targetX = -999
  let targetY = -999
  let cx = -999
  let cy = -999
  let active = false
  let rafId = 0

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return
    targetX = e.clientX
    targetY = e.clientY
    if (!active) {
      cx = targetX
      cy = targetY
      active = true
    }
  }

  const onLeave = () => {
    active = false
    targetX = -999
    targetY = -999
  }

  const onResize = () => {
    ;({ ctx, w, h } = setupCanvas(canvas))
  }

  window.addEventListener("pointermove", onMove, { passive: true })
  document.addEventListener("pointerleave", onLeave)
  window.addEventListener("resize", onResize)

  const size = CELL - GAP

  const tick = (now: number) => {
    if (!ctx) return
    ctx.clearRect(0, 0, w, h)

    if (active) {
      cx += (targetX - cx) * 0.14
      cy += (targetY - cy) * 0.14

      const radiusCells = 4
      const baseC = Math.floor(cx / CELL)
      const baseR = Math.floor(cy / CELL)
      const pulse = Math.sin(now / 420) * 0.08

      for (let dr = -radiusCells; dr <= radiusCells; dr++) {
        for (let dc = -radiusCells; dc <= radiusCells; dc++) {
          const gc = baseC + dc
          const gr = baseR + dr
          const dist = Math.hypot(dc, dr)
          const d = hash2D(gc, gr)
          const heat = 1 - dist / (radiusCells + 0.5) + pulse + (d - 0.5) * 0.25
          if (heat < 0.28) continue

          let color: string = THERMAL[0]
          if (heat > 0.85) color = THERMAL[4]
          else if (heat > 0.68) color = THERMAL[2]
          else if (heat > 0.52) color = THERMAL[3]
          else if (heat > 0.38) color = THERMAL[1]

          ctx.globalAlpha = 0.22
          ctx.fillStyle = color
          ctx.fillRect(gc * CELL + 1, gr * CELL + 1, size, size)
        }
      }
      ctx.globalAlpha = 1
    }

    rafId = requestAnimationFrame(tick)
  }

  rafId = requestAnimationFrame(tick)

  return () => {
    cancelAnimationFrame(rafId)
    window.removeEventListener("pointermove", onMove)
    document.removeEventListener("pointerleave", onLeave)
    window.removeEventListener("resize", onResize)
  }
}
