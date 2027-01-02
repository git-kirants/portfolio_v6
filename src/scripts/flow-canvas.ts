import {
  CELL,
  GAP,
  PALETTE,
  hash2D,
  prefersReducedMotion,
  setupCanvas,
} from "./palette"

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
  let activeCol = -1
  let { ctx, w, h } = setupCanvas(canvas)

  const onResize = () => {
    ;({ ctx, w, h } = setupCanvas(canvas))
    if (reduce) draw(1.5)
  }
  window.addEventListener("resize", onResize)

  const steps = gridEl
    ? Array.from(gridEl.querySelectorAll<HTMLElement>("[data-step]"))
    : []
  const handlers: Array<[HTMLElement, () => void, () => void]> = []

  steps.forEach((step, idx) => {
    const enter = () => {
      activeCol = idx
      gridEl?.classList.add("has-active")
      steps.forEach((s, j) => s.classList.toggle("is-active", j === idx))
      if (reduce) draw(1.5)
    }
    const leave = () => {
      activeCol = -1
      gridEl?.classList.remove("has-active")
      steps.forEach((s) => s.classList.remove("is-active"))
      if (reduce) draw(1.5)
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

    for (let c = 0; c < cols; c++) {
      const nx = c / Math.max(1, cols - 1)
      const colStage = Math.min(3, Math.floor(nx * 4))
      const stageDim = activeCol !== -1 && activeCol !== colStage ? 0.24 : 1

      // Spread profile along X
      let spread: number
      let centerY: number
      if (variant === "funnel") {
        // Wide left scatter -> tight center bottleneck -> wave expansion right
        const neck = Math.exp(-Math.pow((nx - 0.5) / 0.16, 2))
        spread = (1 - neck * 0.86) * (rows * 0.46) + 1.2
        centerY =
          midY +
          Math.sin(nx * 9.5 - t * 2.1) * (nx > 0.5 ? (nx - 0.48) * rows * 0.28 : 0.8)
      } else {
        // 4-stage pipeline rhythm: disperse -> tighten -> fan -> sharpen
        const pinch = Math.exp(-Math.pow((nx - 0.34) / 0.12, 2))
        const flare = Math.exp(-Math.pow((nx - 0.72) / 0.15, 2))
        spread = rows * (0.28 - pinch * 0.17 + flare * 0.19)
        centerY = midY + Math.cos(nx * 7.2 - t * 1.9) * rows * 0.08
      }

      for (let r = 0; r < rows; r++) {
        const dist = Math.abs(r - centerY)
        const density = Math.max(0, 1 - dist / Math.max(0.8, spread))
        const flow = hash2D(c - Math.floor(t * 9), r)
        const spark = hash2D(c + 13, r + Math.floor(t * 4))

        // Crisp sparse pixel scatter moving horizontally
        const threshold =
          variant === "funnel"
            ? nx < 0.28
              ? 0.52
              : Math.abs(nx - 0.5) < 0.12
                ? 0.12
                : 0.34
            : 0.38

        if (density * 1.15 - flow * 0.72 < threshold) continue

        let color: string
        if (variant === "funnel") {
          if (nx < 0.42) {
            color = spark > 0.92 ? PALETTE.yellow : PALETTE.blue
          } else if (nx < 0.58) {
            color = spark > 0.5 ? PALETTE.yellow : PALETTE.blue
          } else {
            color = spark > 0.9 ? PALETTE.blue : PALETTE.yellow
          }
        } else {
          if (nx < 0.24) color = PALETTE.navy
          else if (nx < 0.48) color = spark > 0.85 ? PALETTE.blue : PALETTE.navy
          else if (nx < 0.76) {
            color =
              spark > 0.82
                ? PALETTE.red
                : spark > 0.45
                  ? PALETTE.neon
                  : PALETTE.yellow
          } else {
            color = spark > 0.72 ? PALETTE.red : PALETTE.yellow
          }
        }

        // Highlight subtle band tint when a step is hovered
        if (activeCol === colStage && spark > 0.75) {
          color = variant === "funnel" ? PALETTE.red : PALETTE.neon
        }

        ctx.globalAlpha = stageDim * (0.48 + density * 0.52)
        ctx.fillStyle = color
        ctx.fillRect(c * CELL + 1, r * CELL + 1, size, size)
      }
    }
    ctx.globalAlpha = 1
  }

  const start = performance.now()
  const tick = (now: number) => {
    draw((now - start) / 1000)
    rafId = requestAnimationFrame(tick)
  }

  if (reduce) draw(1.5)
  else rafId = requestAnimationFrame(tick)

  return () => {
    cancelAnimationFrame(rafId)
    window.removeEventListener("resize", onResize)
    for (const [el, enter, leave] of handlers) {
      el.removeEventListener("pointerenter", enter)
      el.removeEventListener("pointerleave", leave)
      el.removeEventListener("focusin", enter)
      el.removeEventListener("focusout", leave)
    }
  }
}
