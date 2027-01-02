import { onResizeRaf } from "./palette"

/**
 * Pointer-draggable horizontal carousel with pixel-notched Prev/Next controls.
 */
export function initCarousel(root: HTMLElement): () => void {
  const viewport = root.querySelector<HTMLElement>("[data-caro-viewport]")
  const prevBtn = root.querySelector<HTMLButtonElement>("[data-caro-prev]")
  const nextBtn = root.querySelector<HTMLButtonElement>("[data-caro-next]")
  if (!viewport) return () => {}

  let cachedStep = 448
  const measureStep = () => {
    const firstSlide = viewport.querySelector<HTMLElement>(".slide")
    const track = viewport.querySelector<HTMLElement>(".caro-track")
    const gap = track
      ? parseFloat(getComputedStyle(track).columnGap || "28") || 28
      : 28
    cachedStep = firstSlide ? firstSlide.getBoundingClientRect().width + gap : 448
  }

  let btnTicking = false
  const updateButtons = () => {
    btnTicking = false
    if (prevBtn) prevBtn.disabled = viewport.scrollLeft <= 4
    if (nextBtn) {
      nextBtn.disabled =
        viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 4
    }
  }
  const onScroll = () => {
    if (btnTicking) return
    btnTicking = true
    requestAnimationFrame(updateButtons)
  }

  const onPrev = () => {
    viewport.scrollBy({ left: -cachedStep, behavior: "smooth" })
  }
  const onNext = () => {
    viewport.scrollBy({ left: cachedStep, behavior: "smooth" })
  }

  prevBtn?.addEventListener("click", onPrev)
  nextBtn?.addEventListener("click", onNext)
  viewport.addEventListener("scroll", onScroll, { passive: true })
  const offResize = onResizeRaf(() => {
    measureStep()
    updateButtons()
  })

  // Drag-to-scroll support (mouse only so touch uses native momentum scrolling)
  let isDown = false
  let moved = false
  let startX = 0
  let startScroll = 0

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return
    isDown = true
    moved = false
    startX = e.clientX
    startScroll = viewport.scrollLeft
    viewport.classList.add("dragging")
  }
  const onPointerMove = (e: PointerEvent) => {
    if (!isDown) return
    const dx = e.clientX - startX
    if (Math.abs(dx) > 5) moved = true
    viewport.scrollLeft = startScroll - dx
  }
  const endDrag = () => {
    if (!isDown) return
    isDown = false
    viewport.classList.remove("dragging")
  }
  const onClickCapture = (e: MouseEvent) => {
    if (moved) {
      e.preventDefault()
      e.stopPropagation()
      moved = false
    }
  }

  viewport.addEventListener("pointerdown", onPointerDown)
  window.addEventListener("pointermove", onPointerMove, { passive: true })
  window.addEventListener("pointerup", endDrag)
  window.addEventListener("pointercancel", endDrag)
  viewport.addEventListener("click", onClickCapture, true)

  measureStep()
  updateButtons()

  return () => {
    prevBtn?.removeEventListener("click", onPrev)
    nextBtn?.removeEventListener("click", onNext)
    viewport.removeEventListener("scroll", onScroll)
    offResize()
    viewport.removeEventListener("pointerdown", onPointerDown)
    window.removeEventListener("pointermove", onPointerMove)
    window.removeEventListener("pointerup", endDrag)
    window.removeEventListener("pointercancel", endDrag)
    viewport.removeEventListener("click", onClickCapture, true)
  }
}
