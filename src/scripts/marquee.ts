import {
  CELL,
  GAP,
  THERMAL,
  hash2D,
  prefersReducedMotion,
  setupCanvas,
} from "./palette"

// Crisp 5x7 bitmap font (lowercase + punctuation) for scrolling pixel marquee
const GLYPHS: Record<string, string[]> = {
  a: ["00000", "00000", "01110", "00001", "01111", "10001", "01111"],
  b: ["10000", "10000", "11110", "10001", "10001", "10001", "11110"],
  c: ["00000", "00000", "01110", "10001", "10000", "10001", "01110"],
  d: ["00001", "00001", "01111", "10001", "10001", "10001", "01111"],
  e: ["00000", "00000", "01110", "10001", "11111", "10000", "01110"],
  f: ["00110", "01001", "01000", "11110", "01000", "01000", "01000"],
  g: ["00000", "00000", "01111", "10001", "01111", "00001", "01110"],
  h: ["10000", "10000", "11110", "10001", "10001", "10001", "10001"],
  i: ["00100", "00000", "01100", "00100", "00100", "00100", "01110"],
  k: ["10000", "10000", "10010", "10100", "11000", "10100", "10010"],
  l: ["01100", "00100", "00100", "00100", "00100", "00100", "01110"],
  m: ["00000", "00000", "11010", "10101", "10101", "10101", "10001"],
  n: ["00000", "00000", "11110", "10001", "10001", "10001", "10001"],
  o: ["00000", "00000", "01110", "10001", "10001", "10001", "01110"],
  p: ["00000", "00000", "11110", "10001", "11110", "10000", "10000"],
  r: ["00000", "00000", "10110", "11001", "10000", "10000", "10000"],
  s: ["00000", "00000", "01111", "10000", "01110", "00001", "11110"],
  t: ["01000", "01000", "11110", "01000", "01000", "01001", "00110"],
  u: ["00000", "00000", "10001", "10001", "10001", "10011", "01101"],
  w: ["00000", "00000", "10001", "10001", "10101", "10101", "01010"],
  y: ["00000", "00000", "10001", "10001", "01111", "00001", "01110"],
  "'": ["00100", "00100", "00000", "00000", "00000", "00000", "00000"],
  "·": ["00000", "00000", "00000", "00100", "00000", "00000", "00000"],
  " ": ["000", "000", "000", "000", "000", "000", "000"],
}

/**
 * Huge scrolling thermal pixel-bitmap marquee above the Contact CTA.
 */
export function initPixelMarquee(
  canvas: HTMLCanvasElement,
  phrase = "let's build something real · open to work · kiran t s · "
): () => void {
  const reduce = prefersReducedMotion()
  let rafId = 0
  let { ctx, w, h } = setupCanvas(canvas)

  const onResize = () => {
    ;({ ctx, w, h } = setupCanvas(canvas))
    if (reduce) draw(0)
  }
  window.addEventListener("resize", onResize)

  // Build bitmap columns once
  const columns: string[][] = []
  for (const ch of phrase.toLowerCase()) {
    const g = GLYPHS[ch] ?? GLYPHS[" "]
    const gw = g[0].length
    for (let x = 0; x < gw; x++) {
      columns.push(g.map((row) => row[x]))
    }
    columns.push(Array(7).fill("0")) // 1-cell tracking gap
  }

  const totalCols = columns.length
  const size = CELL - GAP

  function draw(offsetCols: number) {
    if (!ctx) return
    ctx.clearRect(0, 0, w, h)
    const viewCols = Math.ceil(w / CELL) + 1
    const startRow = Math.max(0, Math.floor((h / CELL - 7) / 2))

    for (let vc = 0; vc < viewCols; vc++) {
      const srcIdx = ((Math.floor(offsetCols) + vc) % totalCols + totalCols) % totalCols
      const col = columns[srcIdx]
      const screenX = vc * CELL - (offsetCols % 1) * CELL

      for (let r = 0; r < 7; r++) {
        if (col[r] !== "1") continue
        const screenY = (startRow + r) * CELL
        const hVal = hash2D(srcIdx, r + Math.floor(offsetCols * 0.2))
        // Vibrant heatmap flicker cycling through yellow/red/neon/blue/navy
        let color: string = THERMAL[2] // golden yellow base
        if (hVal > 0.88) color = THERMAL[4] // neon lime
        else if (hVal > 0.72) color = THERMAL[3] // red-orange
        else if (hVal > 0.56) color = THERMAL[1] // royal blue
        else if (hVal > 0.45) color = THERMAL[0] // deep navy
        ctx.fillStyle = color
        ctx.fillRect(screenX + 1, screenY + 1, size, size)
      }
    }
  }

  const start = performance.now()
  const tick = (now: number) => {
    const elapsed = (now - start) / 1000
    draw(elapsed * 4.2) // snappy crisp pixel step scroll
    rafId = requestAnimationFrame(tick)
  }

  if (reduce) draw(0)
  else rafId = requestAnimationFrame(tick)

  return () => {
    cancelAnimationFrame(rafId)
    window.removeEventListener("resize", onResize)
  }
}
