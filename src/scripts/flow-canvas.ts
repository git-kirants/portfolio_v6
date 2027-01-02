import {
  CELL,
  GAP,
  PALETTE,
  flushColorBuckets,
  hash2D,
  observeActive,
  onResizeRaf,
  prefersReducedMotion,
  setupCanvas,
} from "./palette"

const FLOW_COLORS = [
  PALETTE.navy,
  PALETTE.blue,
  PALETTE.yellow,
  PALETTE.red,
  PALETTE.neon,
] as const

const STEP_MS = 100 // matches Math.floor(t * 9) stepped flow cleanly

/**
 * Full-width 3:1 live pixel-stream flow visualization matching craft.wild.as
 * #process (funnel: blue scatter -> tight bottleneck -> warm yellow wave)
 * #architecture (pipeline: 4-stage navy -> blue -> yellow/neon -> red sparks)
 */
export function initFlowCanvas(
  canvas: HTMLCanvasElement,
  gridEl: HTMLElement | null,
  variant: "funnel" | "pipeline"
): () => void {
  const reduce = prefersReducedMotion()
  let rafId = 0
  let isActive = true
  let lastDraw = 0
  let activeCol = -1
  let { ctx, w, h } = setupCanvas(canvas, 1)

  const brightBuckets: number[][] = FLOW_COLORS.map(() => [])
  const dimBuckets: number[][] = FLOW_COLORS.map(() => [])

  const start = performance.now()
  const currentT = () => (reduce ? 1.5 : (performance.now() - start) / 1000)

  const offResize = onResizeRaf(() => {
    ;({ ctx, w, h } = setupCanvas(canvas, 1))
    draw(currentT())
  })

  const steps = gridEl
    ? Array.from(gridEl.querySelectorAll<HTMLElement>("[data-step]"))
    : []
  const handlers: Array<[HTMLElement, () => void, () => void]> = []

  steps.forEach((step, idx) => {
    const enter = () => {
      activeCol = idx
      gridEl?.classList.add("has-active")
      steps.forEach((s, j) => s.classList.toggle("is-active", j === idx))
      draw(currentT())
    }
    const leave = () => {
      activeCol = -1
      gridEl?.classList.remove("has-active")
      steps.forEach((s) => s.classList.remove("is-active"))
      draw(currentT())
    }
    step.addEventListener("pointerenter", enter)
    step.addEventListener("pointerleave", leave)
    step.addEventListener("focusin", enter)
    step.addEventListener("focusout", leave)
    handlers.push([step, enter, leave])
  })

  const size = CELL - GAP

  function draw(t: number) {
    if (!ctx) return
    ctx.clearRect(0, 0, w, h)

    const cols = Math.floor(w / CELL)
    const rows = Math.floor(h / CELL)
    const midY = (rows - 1) / 2
    const invCols = 1 / Math.max(1, cols - 1)
    const flowShift = Math.floor(t * 9)
    const sparkShift = Math.floor(t * 4)

    for (let c = 0; c < cols; c++) {
      const nx = c * invCols
      const colStage = Math.min(3, Math.floor(nx * 4))
      const isDim = activeCol !== -1 && activeCol !== colStage
      const targetBuckets = isDim ? dimBuckets : brightBuckets

      let spread: number
      let centerY: number
      if (variant === "funnel") {
        const neck = Math.exp(-Math.pow((nx - 0.5) / 0.16, 2))
        spread = (1 - neck * 0.86) * (rows * 0.46) + 1.2
        centerY =
          midY +
          Math.sin(nx * 9.5 - t * 2.1) *
            (nx > 0.5 ? (nx - 0.48) * rows * 0.28 : 0.8)
      } else {
        const pinch = Math.exp(-Math.pow((nx - 0.34) / 0.12, 2))
        const flare = Math.exp(-Math.pow((nx - 0.72) / 0.15, 2))
        spread = rows * (0.28 - pinch * 0.17 + flare * 0.19)
        centerY = midY + Math.cos(nx * 7.2 - t * 1.9) * rows * 0.08
      }

      const invSpread = 1 / Math.max(0.8, spread)
      const threshold =
        variant === "funnel"
          ? nx < 0.28
            ? 0.52
            : Math.abs(nx - 0.5) < 0.12
              ? 0.12
              : 0.34
          : 0.38
      const px = c * CELL + 1

      for (let r = 0; r < rows; r++) {
        const density = Math.max(0, 1 - Math.abs(r - centerY) * invSpread)
        if (density * 1.15 < threshold) continue

        const flow = hash2D(c - flowShift, r)
        if (density * 1.15 - flow * 0.72 < threshold) continue

        const spark = hash2D(c + 13, r + sparkShift)
        let idx: number
        if (variant === "funnel") {
          if (nx < 0.42) idx = spark > 0.92 ? 2 : 1
          else if (nx < 0.58) idx = spark > 0.5 ? 2 : 1
          else idx = spark > 0.9 ? 1 : 2
        } else {
          if (nx < 0.24) idx = 0
          else if (nx < 0.48) idx = spark > 0.85 ? 1 : 0
          else if (nx < 0.76) idx = spark > 0.82 ? 3 : spark > 0.45 ? 4 : 2
          else idx = spark > 0.72 ? 3 : 2
        }

        if (activeCol === colStage && spark > 0.75) {
          idx = variant === "funnel" ? 3 : 4
        }

        targetBuckets[idx].push(px, r * CELL + 1)
      }
    }

    ctx.globalAlpha = 0.26
    flushColorBuckets(ctx, FLOW_COLORS, dimBuckets, size)
    ctx.globalAlpha = 0.92
    flushColorBuckets(ctx, FLOW_COLORS, brightBuckets, size)
    ctx.globalAlpha = 1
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

  draw(1.5)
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
    for (const [el, enter, leave] of handlers) {
      el.removeEventListener("pointerenter", enter)
      el.removeEventListener("pointerleave", leave)
      el.removeEventListener("focusin", enter)
      el.removeEventListener("focusout", leave)
    }
  }
}
