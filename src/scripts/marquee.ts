import {
  CELL,
  THERMAL,
  flushColorBuckets,
  hash2D,
  observeActive,
  onResizeRaf,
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

const STEP_MS = 50 // crisp 20fps pixel-step scroll

/**
 * Huge scrolling thermal pixel-bitmap marquee above the Contact CTA.
 */
export function initPixelMarquee(
  canvas: HTMLCanvasElement,
  phrase = "let's build something real · open to work · kiran t s · "
): () => void {
  const reduce = prefersReducedMotion()
  let rafId = 0
  let isActive = true
  let lastDraw = 0
  let { ctx, w, h } = setupCanvas(canvas, 1)
  const buckets: number[][] = THERMAL.map(() => [])

  const cellForWidth = () => (w < 640 ? 10 : w < 900 ? 12 : CELL)

  const columns: Uint8Array[] = []
  for (const ch of phrase.toLowerCase()) {
    const g = GLYPHS[ch] ?? GLYPHS[" "]
    const gw = g[0].length
    for (let x = 0; x < gw; x++) {
      const col = new Uint8Array(7)
      for (let r = 0; r < 7; r++) col[r] = g[r][x] === "1" ? 1 : 0
      columns.push(col)
    }
    columns.push(new Uint8Array(7))
  }
  const totalCols = columns.length
  const start = performance.now()

  const offResize = onResizeRaf(() => {
    ;({ ctx, w, h } = setupCanvas(canvas, 1))
    draw(reduce ? 0 : ((performance.now() - start) / 1000) * 4.2)
  })

  function draw(offsetCols: number) {
    if (!ctx) return
    ctx.clearRect(0, 0, w, h)
    const step = cellForWidth()
    const size = step - 2
    const viewCols = Math.ceil(w / step) + 1
    const startY = Math.max(0, Math.floor((h - 7 * step) / 2))
    const baseOffset = Math.floor(offsetCols)
    const fracX = Math.floor((offsetCols % 1) * step)
    const flickerSeed = Math.floor(offsetCols * 0.2)

    for (let vc = 0; vc < viewCols; vc++) {
      const srcIdx = (((baseOffset + vc) % totalCols) + totalCols) % totalCols
      const col = columns[srcIdx]
      const screenX = vc * step - fracX + 1

      for (let r = 0; r < 7; r++) {
        if (!col[r]) continue
        const hVal = hash2D(srcIdx, r + flickerSeed)
        let idx = 2 // golden yellow base
        if (hVal > 0.88) idx = 4 // neon lime
        else if (hVal > 0.72) idx = 3 // red-orange
        else if (hVal > 0.56) idx = 1 // royal blue
        else if (hVal > 0.45) idx = 0 // deep navy
        buckets[idx].push(screenX, startY + r * step + 1)
      }
    }

    flushColorBuckets(ctx, THERMAL, buckets, size)
  }

  const tick = (now: number) => {
    rafId = 0
    if (!isActive || reduce) return
    if (now - lastDraw >= STEP_MS) {
      lastDraw = now
      draw(((now - start) / 1000) * 4.2)
    }
    rafId = requestAnimationFrame(tick)
  }

  const startLoop = () => {
    if (!reduce && isActive && !rafId) {
      rafId = requestAnimationFrame(tick)
    }
  }

  draw(0)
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
