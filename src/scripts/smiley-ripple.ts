import { CELL, GAP, PALETTE, setupCanvas } from "./palette"

interface RingWave {
  ox: number
  oy: number
  start: number
  color: string
  fillColor?: string
  duration: number
}

/**
 * Interactive smiley pixel-art click/hover burst launching massive
 * concentric red-orange pixel rings across the entire viewport (exact craft.wild.as signature).
 */
export function initSmileyRipple(overlay: HTMLCanvasElement): () => void {
  let { ctx, w, h } = setupCanvas(overlay)
  const waves: RingWave[] = []
  let rafId = 0

  const onResize = () => {
    ;({ ctx, w, h } = setupCanvas(overlay))
  }
  window.addEventListener("resize", onResize)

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
    void el.offsetWidth
    el.classList.add("jumping")

    const faceBg = el.querySelector<SVGRectElement>("[data-face-bg]")
    if (faceBg) {
      faceBg.setAttribute("fill", color === PALETTE.red ? PALETTE.neon : PALETTE.yellow)
      window.setTimeout(() => {
        faceBg.setAttribute("fill", "transparent")
      }, 650)
    }

    if (!rafId) rafId = requestAnimationFrame(tick)
  }

  const size = CELL - GAP

  function tick(now: number) {
    if (!ctx) return
    ctx.clearRect(0, 0, w, h)

    for (let i = waves.length - 1; i >= 0; i--) {
      const wave = waves[i]
      const elapsed = now - wave.start
      const p = elapsed / wave.duration
      if (p >= 1) {
        waves.splice(i, 1)
        continue
      }

      const maxR = Math.hypot(w, h) * 0.92
      const frontR = p * maxR
      const alpha = Math.max(0, 1 - Math.pow(p, 1.5))
      const spacing = CELL * 5.2
      const thickness = CELL * 1.4

      ctx.fillStyle = wave.color
      ctx.globalAlpha = alpha * 0.9

      // Render crisp square pixel cells strictly along concentric ring bands
      const cols = Math.ceil(w / CELL)
      const rows = Math.ceil(h / CELL)
      for (let row = 0; row < rows; row++) {
        const py = row * CELL + CELL / 2
        const dy = py - wave.oy
        for (let col = 0; col < cols; col++) {
          const px = col * CELL + CELL / 2
          const dist = Math.hypot(px - wave.ox, dy)
          if (dist > frontR || dist < CELL * 3.5) continue
          const band = (frontR - dist) % spacing
          if (band < thickness) {
            ctx.fillRect(col * CELL + 1, row * CELL + 1, size, size)
          }
        }
      }
      ctx.globalAlpha = 1
    }

    if (waves.length > 0) {
      rafId = requestAnimationFrame(tick)
    } else {
      ctx.clearRect(0, 0, w, h)
      rafId = 0
    }
  }

  const buttons = Array.from(
    document.querySelectorAll<HTMLElement>("[data-smiley]")
  )
  const handlers: Array<[HTMLElement, () => void]> = []
  for (const btn of buttons) {
    const tone =
      btn.dataset.smiley === "bad" ? PALETTE.blue : PALETTE.red
    const fn = () => launch(btn, tone)
    btn.addEventListener("click", fn)
    handlers.push([btn, fn])
  }

  return () => {
    cancelAnimationFrame(rafId)
    window.removeEventListener("resize", onResize)
    for (const [btn, fn] of handlers) {
      btn.removeEventListener("click", fn)
    }
  }
}
