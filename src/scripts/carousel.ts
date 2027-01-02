/**
 * Pointer-draggable horizontal carousel with pixel-notched Prev/Next controls.
 */
export function initCarousel(root: HTMLElement): () => void {
  const viewport = root.querySelector<HTMLElement>("[data-caro-viewport]")
  const prevBtn = root.querySelector<HTMLButtonElement>("[data-caro-prev]")
  const nextBtn = root.querySelector<HTMLButtonElement>("[data-caro-next]")
  if (!viewport) return () => {}

  const stepSize = () => {
    const firstSlide = viewport.querySelector<HTMLElement>(".slide")
    if (!firstSlide) return 448
    return firstSlide.getBoundingClientRect().width + 28
  }

  const updateButtons = () => {
    if (prevBtn) prevBtn.disabled = viewport.scrollLeft <= 4
    if (nextBtn) {
      nextBtn.disabled =
        viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 4
    }
  }

  const onPrev = () => {
    viewport.scrollBy({ left: -stepSize(), behavior: "smooth" })
  }
  const onNext = () => {
    viewport.scrollBy({ left: stepSize(), behavior: "smooth" })
  }

  prevBtn?.addEventListener("click", onPrev)
  nextBtn?.addEventListener("click", onNext)
  viewport.addEventListener("scroll", updateButtons, { passive: true })
  window.addEventListener("resize", updateButtons)

  // Drag-to-scroll support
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
  const onPointerUp = () => {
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
  window.addEventListener("pointermove", onPointerMove)
  window.addEventListener("pointerup", onPointerUp)
  viewport.addEventListener("click", onClickCapture, true)

  updateButtons()

  return () => {
    prevBtn?.removeEventListener("click", onPrev)
    nextBtn?.removeEventListener("click", onNext)
    viewport.removeEventListener("scroll", updateButtons)
    window.removeEventListener("resize", updateButtons)
    viewport.removeEventListener("pointerdown", onPointerDown)
    window.removeEventListener("pointermove", onPointerMove)
    window.removeEventListener("pointerup", onPointerUp)
    viewport.removeEventListener("click", onClickCapture, true)
  }
}
