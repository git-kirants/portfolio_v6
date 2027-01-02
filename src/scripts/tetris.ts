import {
  CELL,
  GAP,
  PALETTE,
  THERMAL,
  hash2D,
  onResizeRaf,
  setupCanvas,
} from "./palette"

type Piece = { shape: number[][]; color: string; x: number; y: number }

const SHAPES: Array<{ shape: number[][]; color: string }> = [
  { shape: [[1, 1, 1, 1]], color: PALETTE.blue },
  {
    shape: [
      [1, 1],
      [1, 1],
    ],
    color: PALETTE.yellow,
  },
  {
    shape: [
      [0, 1, 0],
      [1, 1, 1],
    ],
    color: PALETTE.violet,
  },
  {
    shape: [
      [1, 0, 0],
      [1, 1, 1],
    ],
    color: PALETTE.navy,
  },
  {
    shape: [
      [0, 0, 1],
      [1, 1, 1],
    ],
    color: PALETTE.red,
  },
  {
    shape: [
      [1, 1, 0],
      [0, 1, 1],
    ],
    color: PALETTE.neon,
  },
  {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
    ],
    color: PALETTE.red,
  },
]

/**
 * Interactive Tetris skyline footer:
 * - Idle state draws a lively colorful pixel skyline once (zero idle rAF).
 * - Playing mode redraws strictly when pieces move/drop/rotate (dirty flag).
 */
export function initTetrisFooter(footer: HTMLElement): () => void {
  const canvas = footer.querySelector<HTMLCanvasElement>("#tetris-canvas")
  const playBtn = footer.querySelector<HTMLButtonElement>("[data-tetris-play]")
  const closeBtn =
    footer.querySelector<HTMLButtonElement>("[data-tetris-close]")
  const replayBtn = footer.querySelector<HTMLButtonElement>(
    "[data-tetris-replay]"
  )
  const scoreEl = footer.querySelector<HTMLElement>("[data-tetris-score]")
  const gameOverEl = footer.querySelector<HTMLElement>("[data-tetris-over]")
  const padButtons =
    footer.querySelectorAll<HTMLButtonElement>("[data-tetris-act]")
  if (!canvas) return () => {}

  let { ctx, w, h } = setupCanvas(canvas, 1)
  const size = CELL - GAP

  let playing = false
  let gameOver = false
  let score = 0
  let cols = Math.max(12, Math.floor(w / CELL))
  let rows = Math.max(12, Math.floor(h / CELL))
  let board: (string | null)[][] = []
  let active: Piece | null = null
  let dropTimer = 0
  let lastTime = 0
  let rafId = 0
  let transitionTimer = 0

  const resetBoard = () => {
    cols = Math.max(12, Math.floor(w / CELL))
    rows = Math.max(12, Math.floor(h / CELL))
    board = Array.from({ length: rows }, () => Array(cols).fill(null))
    score = 0
    gameOver = false
    updateScore()
    gameOverEl?.classList.remove("show")
    spawnPiece()
    drawGame()
  }

  const updateScore = () => {
    if (scoreEl) scoreEl.textContent = String(score).padStart(6, "0")
  }

  const spawnPiece = () => {
    const pick = SHAPES[Math.floor(Math.random() * SHAPES.length)]
    const shape = pick.shape.map((r) => [...r])
    const startX = Math.floor((cols - shape[0].length) / 2)
    active = { shape, color: pick.color, x: startX, y: 0 }
    if (collides(active, 0, 0, active.shape)) {
      gameOver = true
      gameOverEl?.classList.add("show")
    }
  }

  const collides = (p: Piece, dx: number, dy: number, shape: number[][]) => {
    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        if (!shape[r][c]) continue
        const nx = p.x + c + dx
        const ny = p.y + r + dy
        if (nx < 0 || nx >= cols || ny >= rows) return true
        if (ny >= 0 && board[ny][nx]) return true
      }
    }
    return false
  }

  const rotate = (shape: number[][]) =>
    shape[0].map((_, c) => shape.map((row) => row[c]).reverse())

  const lockPiece = () => {
    if (!active) return
    for (let r = 0; r < active.shape.length; r++) {
      for (let c = 0; c < active.shape[r].length; c++) {
        if (!active.shape[r][c]) continue
        const ny = active.y + r
        const nx = active.x + c
        if (ny >= 0 && ny < rows && nx >= 0 && nx < cols) {
          board[ny][nx] = active.color
        }
      }
    }
    let cleared = 0
    for (let r = rows - 1; r >= 0; r--) {
      if (board[r].every(Boolean)) {
        board.splice(r, 1)
        board.unshift(Array(cols).fill(null))
        cleared++
        r++
      }
    }
    score += cleared > 0 ? cleared * cleared * 100 : 10
    updateScore()
    spawnPiece()
  }

  const move = (dx: number) => {
    if (!playing || gameOver || !active) return false
    if (!collides(active, dx, 0, active.shape)) {
      active.x += dx
      return true
    }
    return false
  }

  const softDrop = () => {
    if (!playing || gameOver || !active) return false
    if (!collides(active, 0, 1, active.shape)) active.y++
    else lockPiece()
    return true
  }

  const hardDrop = () => {
    if (!playing || gameOver || !active) return false
    while (!collides(active, 0, 1, active.shape)) active.y++
    lockPiece()
    return true
  }

  const tryRotate = () => {
    if (!playing || gameOver || !active) return false
    const next = rotate(active.shape)
    if (!collides(active, 0, 0, next)) {
      active.shape = next
      return true
    }
    if (!collides(active, -1, 0, next)) {
      active.x--
      active.shape = next
      return true
    }
    if (!collides(active, 1, 0, next)) {
      active.x++
      active.shape = next
      return true
    }
    return false
  }

  const drawSkyline = () => {
    if (!ctx) return
    ctx.clearRect(0, 0, w, h)
    const skyCols = Math.ceil(w / CELL)
    const skyRows = Math.floor(h / CELL)
    const clearHalfCols = w < 520 ? 3.5 : 5
    for (let c = 0; c < skyCols; c++) {
      if (Math.abs(c - skyCols / 2) < clearHalfCols) continue
      const barH = Math.floor(hash2D(c, 3.7) * Math.min(skyRows - 1, 7))
      if (hash2D(c, 9.1) < 0.25) continue
      for (let r = 0; r < barH; r++) {
        const y = h - (r + 1) * CELL
        const pick = Math.floor(hash2D(c * 2.1, r * 3.3) * THERMAL.length)
        ctx.fillStyle = THERMAL[pick]
        ctx.fillRect(c * CELL + 1, y + 1, size, size)
      }
    }
  }

  const drawGame = () => {
    if (!ctx) return
    ctx.clearRect(0, 0, w, h)

    for (let r = 0; r < rows; r++) {
      const row = board[r]
      if (!row) continue
      for (let c = 0; c < cols; c++) {
        const color = row[c]
        if (color) {
          ctx.fillStyle = color
          ctx.fillRect(c * CELL + 1, r * CELL + 1, size, size)
        }
      }
    }

    if (active) {
      let ghostY = active.y
      while (!collides(active, 0, ghostY - active.y + 1, active.shape)) ghostY++
      ctx.globalAlpha = 0.2
      ctx.fillStyle = active.color
      for (let r = 0; r < active.shape.length; r++) {
        for (let c = 0; c < active.shape[r].length; c++) {
          if (active.shape[r][c]) {
            ctx.fillRect(
              (active.x + c) * CELL + 1,
              (ghostY + r) * CELL + 1,
              size,
              size
            )
          }
        }
      }
      ctx.globalAlpha = 1

      for (let r = 0; r < active.shape.length; r++) {
        for (let c = 0; c < active.shape[r].length; c++) {
          if (active.shape[r][c]) {
            ctx.fillRect(
              (active.x + c) * CELL + 1,
              (active.y + r) * CELL + 1,
              size,
              size
            )
          }
        }
      }
    }
  }

  const loop = (now: number) => {
    rafId = 0
    if (!playing || gameOver || document.hidden) return

    const dt = Math.min(0.1, (now - lastTime) / 1000)
    lastTime = now
    dropTimer += dt
    const interval = Math.max(0.16, 0.55 - Math.floor(score / 500) * 0.04)
    if (dropTimer >= interval) {
      dropTimer = 0
      if (softDrop()) drawGame()
    }

    if (!gameOver) {
      rafId = requestAnimationFrame(loop)
    }
  }

  const start = () => {
    playing = true
    window.clearTimeout(transitionTimer)
    footer.classList.add("playing")
    transitionTimer = window.setTimeout(() => {
      if (!playing) return
      ;({ ctx, w, h } = setupCanvas(canvas, 1))
      resetBoard()
      footer.scrollIntoView({ behavior: "smooth", block: "end" })
      lastTime = performance.now()
      dropTimer = 0
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(loop)
    }, 340)
  }

  const stop = () => {
    playing = false
    window.clearTimeout(transitionTimer)
    if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
    footer.classList.remove("playing")
    gameOverEl?.classList.remove("show")
    transitionTimer = window.setTimeout(() => {
      if (playing) return
      ;({ ctx, w, h } = setupCanvas(canvas, 1))
      drawSkyline()
    }, 340)
  }

  const onReplay = () => {
    resetBoard()
    lastTime = performance.now()
    dropTimer = 0
    if (rafId) cancelAnimationFrame(rafId)
    rafId = requestAnimationFrame(loop)
  }

  const onKey = (e: KeyboardEvent) => {
    if (!playing || gameOver) return
    if (
      ["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp", " "].includes(e.key)
    ) {
      e.preventDefault()
    }
    let changed = false
    if (e.key === "ArrowLeft") changed = move(-1)
    else if (e.key === "ArrowRight") changed = move(1)
    else if (e.key === "ArrowDown") changed = softDrop()
    else if (e.key === "ArrowUp") changed = tryRotate()
    else if (e.key === " ") changed = hardDrop()
    else if (e.key === "Escape") stop()
    if (changed) drawGame()
  }

  const onVis = () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    } else if (!document.hidden && playing && !gameOver && !rafId) {
      lastTime = performance.now()
      rafId = requestAnimationFrame(loop)
    }
  }

  const offResize = onResizeRaf(() => {
    ;({ ctx, w, h } = setupCanvas(canvas, 1))
    if (playing) {
      cols = Math.max(12, Math.floor(w / CELL))
      rows = Math.max(12, Math.floor(h / CELL))
      drawGame()
    } else {
      drawSkyline()
    }
  })

  playBtn?.addEventListener("click", start)
  closeBtn?.addEventListener("click", stop)
  replayBtn?.addEventListener("click", onReplay)
  window.addEventListener("keydown", onKey)
  document.addEventListener("visibilitychange", onVis)

  const padHandlers: Array<[HTMLButtonElement, () => void]> = []
  padButtons.forEach((btn) => {
    const fn = () => {
      const act = btn.dataset.tetrisAct
      let changed = false
      if (act === "left") changed = move(-1)
      else if (act === "right") changed = move(1)
      else if (act === "rotate") changed = tryRotate()
      else if (act === "drop") changed = hardDrop()
      if (changed) drawGame()
    }
    btn.addEventListener("click", fn)
    padHandlers.push([btn, fn])
  })

  drawSkyline()

  return () => {
    playing = false
    window.clearTimeout(transitionTimer)
    if (rafId) cancelAnimationFrame(rafId)
    playBtn?.removeEventListener("click", start)
    closeBtn?.removeEventListener("click", stop)
    replayBtn?.removeEventListener("click", onReplay)
    window.removeEventListener("keydown", onKey)
    document.removeEventListener("visibilitychange", onVis)
    offResize()
    for (const [b, fn] of padHandlers) b.removeEventListener("click", fn)
  }
}
