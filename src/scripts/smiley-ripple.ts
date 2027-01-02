import { CELL, GAP, PALETTE, onResizeRaf, setupCanvas } from "./palette"

interface RingWave {
  ox: number
  oy: number
  start: number
  color: string
  duration: number
}

/**
 * Interactive smiley pixel-art click burst launching massive
 * concentric red-orange pixel rings behind editorial text.
 */
export function initSmileyRipple(overlay: HTMLCanvasElement): () => void {
  let { ctx, w, h } = setupCanvas(overlay, 1)
  const waves: RingWave[] = []
  const timers = new Set<number>()
  let rafId = 0
  let lastDraw = 0

  const offResize = onResizeRaf(() => {
    ;({ ctx, w, h } = setupCanvas(overlay, 1))
  })

  const launch = (el: HTMLElement, color: string) => {
    const r = el.getBoundingClientRect()
    const ox = r.left + r.width / 2
    const oy = r.top + r.height / 2
    waves.push({
      ox,
      oy,
      start: performance.now(),
      color,
      duration: 1250,
    })

    el.classList.remove("jumping")
    requestAnimationFrame(() => el.classList.add("jumping"))

    const faceBg = el.querySelector<SVGRectElement>("[data-face-bg]")
    if (faceBg) {
      faceBg.setAttribute(
        "fill",
        color === PALETTE.red ? PALETTE.neon : PALETTE.yellow
      )
      const tid = window.setTimeout(() => {
        timers.delete(tid)
        faceBg.setAttribute("fill", "transparent")
      }, 650)
      timers.add(tid)
    }

    if (!rafId) {
      lastDraw = 0
      rafId = requestAnimationFrame(tick)
    }
  }

  const size = CELL - GAP
  const minR = CELL * 3.5
  const minRSq = minR * minR
  const spacing = CELL * 5.2
  const thickness = CELL * 1.4

  function tick(now: number) {
    rafId = 0
    if (!ctx) return

    if (now - lastDraw < 32 && waves.length > 0) {
      rafId = requestAnimationFrame(tick)
      return
    }
    lastDraw = now

    ctx.clearRect(0, 0, w, h)
    const maxR = Math.hypot(w, h) * 0.92
    const maxCols = Math.ceil(w / CELL)
    const maxRows = Math.ceil(h / CELL)

    for (let i = waves.length - 1; i >= 0; i--) {
      const wave = waves[i]
      const elapsed = now - wave.start
      const p = elapsed / wave.duration
      if (p >= 1) {
        waves.splice(i, 1)
        continue
      }

      const frontR = p * maxR
      const frontRSq = frontR * frontR
      const alpha = Math.max(0, 1 - Math.pow(p, 1.5))

      // Clamp iteration strictly to the expanding wave's bounding box
      const c0 = Math.max(0, Math.floor((wave.ox - frontR) / CELL))
      const c1 = Math.min(maxCols, Math.ceil((wave.ox + frontR) / CELL))
      const r0 = Math.max(0, Math.floor((wave.oy - frontR) / CELL))
      const r1 = Math.min(maxRows, Math.ceil((wave.oy + frontR) / CELL))

      ctx.fillStyle = wave.color
      ctx.globalAlpha = alpha * 0.9

      for (let row = r0; row < r1; row++) {
        const py = row * CELL + CELL * 0.5
        const dy = py - wave.oy
        const dy2 = dy * dy
        const drawY = row * CELL + 1

        for (let col = c0; col < c1; col++) {
          const px = col * CELL + CELL * 0.5
          const dx = px - wave.ox
          const d2 = dx * dx + dy2
          if (d2 > frontRSq || d2 < minRSq) continue
          const dist = Math.sqrt(d2)
          if ((frontR - dist) % spacing < thickness) {
            ctx.fillRect(col * CELL + 1, drawY, size, size)
          }
        }
      }
    }
    ctx.globalAlpha = 1

    if (waves.length > 0) {
      rafId = requestAnimationFrame(tick)
    } else {
      ctx.clearRect(0, 0, w, h)
    }
  }

  const buttons = Array.from(
    document.querySelectorAll<HTMLElement>("[data-smiley]")
  )
  const handlers: Array<[HTMLElement, () => void]> = []
  for (const btn of buttons) {
    const tone = btn.dataset.smiley === "bad" ? PALETTE.blue : PALETTE.red
    const fn = () => launch(btn, tone)
    btn.addEventListener("click", fn)
    handlers.push([btn, fn])
  }

  return () => {
    if (rafId) cancelAnimationFrame(rafId)
    for (const tid of timers) window.clearTimeout(tid)
    timers.clear()
    offResize()
    for (const [btn, fn] of handlers) {
      btn.removeEventListener("click", fn)
    }
  }
}
