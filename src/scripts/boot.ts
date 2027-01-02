import { initHeroHeatmap, initBannerHeatmap } from "./hero-heatmap"
import { initCursorField } from "./cursor-field"
import { initSmileyRipple } from "./smiley-ripple"
import { initFlowCanvas } from "./flow-canvas"
import { initPixelMarquee } from "./marquee"
import { initCarousel } from "./carousel"
import { initTetrisFooter } from "./tetris"

let cleanups: Array<() => void> = []

function destroyAll() {
  for (const fn of cleanups) {
    try {
      fn()
    } catch {
      // ignore teardown issues
    }
  }
  cleanups = []
}

function initPage() {
  destroyAll()

  // 1. Global subtle cursor blob field (fine pointers only, sleeps when idle)
  const cursorCanvas = document.getElementById("cursor-field")
  if (cursorCanvas instanceof HTMLCanvasElement) {
    cleanups.push(initCursorField(cursorCanvas))
  }

  // 2. Hero thermal wave heatmap
  const heroCanvas = document.getElementById("hero-kv")
  if (heroCanvas instanceof HTMLCanvasElement) {
    cleanups.push(initHeroHeatmap(heroCanvas))
  }

  // 3. Sub-page horizontal heatmap banners
  document
    .querySelectorAll<HTMLCanvasElement>("[data-banner-heatmap]")
    .forEach((el) => {
      cleanups.push(initBannerHeatmap(el))
    })

  // 4. Smiley click ripple overlay
  const rippleCanvas = document.getElementById("ripple-canvas")
  if (rippleCanvas instanceof HTMLCanvasElement) {
    cleanups.push(initSmileyRipple(rippleCanvas))
  }

  // 5. Process & System Architecture flow canvases
  document
    .querySelectorAll<HTMLCanvasElement>("[data-flow-canvas]")
    .forEach((el) => {
      const variant =
        el.dataset.flowCanvas === "pipeline" ? "pipeline" : "funnel"
      const targetId = el.dataset.flowGrid
      const gridEl = targetId ? document.getElementById(targetId) : null
      cleanups.push(initFlowCanvas(el, gridEl, variant))
    })

  // 6. Scrolling pixel marquee
  const marqueeCanvas = document.getElementById("pixel-marquee")
  if (marqueeCanvas instanceof HTMLCanvasElement) {
    const phrase = marqueeCanvas.dataset.phrase
    cleanups.push(initPixelMarquee(marqueeCanvas, phrase))
  }

  // 7. Horizontal draggable carousels
  document.querySelectorAll<HTMLElement>("[data-carousel]").forEach((el) => {
    cleanups.push(initCarousel(el))
  })

  // 8. Interactive Tetris skyline footer
  const footerEl = document.querySelector<HTMLElement>("[data-tetris-footer]")
  if (footerEl) {
    cleanups.push(initTetrisFooter(footerEl))
  }

  // 9. Floating scroll-reveal top-right link on homepage
  const topLink = document.querySelector<HTMLElement>("[data-toplink]")
  if (topLink) {
    let shown = window.scrollY > 360
    topLink.classList.toggle("show", shown)
    const onScroll = () => {
      const next = window.scrollY > 360
      if (next !== shown) {
        shown = next
        topLink.classList.toggle("show", next)
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    cleanups.push(() => window.removeEventListener("scroll", onScroll))
  }

  // 10. Ambient periodic pixel-K spin (skips when tab is hidden, zero forced reflow)
  const logoBtn = document.querySelector<HTMLElement>("[data-spin-logo]")
  if (logoBtn) {
    const interval = window.setInterval(() => {
      if (document.hidden) return
      logoBtn.classList.remove("spin")
      requestAnimationFrame(() => logoBtn.classList.add("spin"))
    }, 11000)
    cleanups.push(() => window.clearInterval(interval))
  }

  // 11. Stepped scroll reveal observer
  const reveals = Array.from(
    document.querySelectorAll<HTMLElement>("[data-reveal]")
  )
  if (reveals.length > 0 && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in")
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12 }
    )
    reveals.forEach((el) => io.observe(el))
    cleanups.push(() => io.disconnect())
  } else {
    reveals.forEach((el) => el.classList.add("is-in"))
  }

  // 12. One-click email copy with neon-black toast
  const toast = document.getElementById("copy-toast")
  let toastTimer = 0
  document.querySelectorAll<HTMLElement>("[data-copy-email]").forEach((btn) => {
    const onClick = async (e: Event) => {
      e.preventDefault()
      const email = btn.dataset.copyEmail ?? ""
      try {
        await navigator.clipboard.writeText(email)
        if (toast) {
          window.clearTimeout(toastTimer)
          toast.textContent = `Copied ${email}`
          toast.classList.add("show")
          toastTimer = window.setTimeout(
            () => toast.classList.remove("show"),
            2200
          )
        }
      } catch {
        window.location.href = `mailto:${email}`
      }
    }
    btn.addEventListener("click", onClick)
    cleanups.push(() => btn.removeEventListener("click", onClick))
  })
  cleanups.push(() => window.clearTimeout(toastTimer))

  // 13. Case-study 01 / 04 switcher (craft.wild.as/bcp style)
  document.querySelectorAll<HTMLElement>("[data-switcher]").forEach((root) => {
    const tabs = Array.from(
      root.querySelectorAll<HTMLButtonElement>("[role='tab']")
    )
    const panels = Array.from(
      root.querySelectorAll<HTMLElement>("[role='tabpanel']")
    )
    tabs.forEach((tab, idx) => {
      const fn = () => {
        tabs.forEach((t, j) => t.setAttribute("aria-selected", String(j === idx)))
        panels.forEach((p, j) => {
          p.hidden = j !== idx
        })
      }
      tab.addEventListener("click", fn)
      cleanups.push(() => tab.removeEventListener("click", fn))
    })
  })

  // 14. Engineering dev log / FAQ accordion
  document.querySelectorAll<HTMLElement>("[data-accordion]").forEach((root) => {
    const items = Array.from(root.querySelectorAll<HTMLElement>(".acc-item"))
    items.forEach((item) => {
      const btn = item.querySelector<HTMLButtonElement>(".acc-trigger")
      const sign = item.querySelector<HTMLElement>(".acc-sign")
      if (!btn) return
      const fn = () => {
        const isOpen = item.classList.toggle("open")
        btn.setAttribute("aria-expanded", String(isOpen))
        if (sign) sign.textContent = isOpen ? "−" : "+"
      }
      btn.addEventListener("click", fn)
      cleanups.push(() => btn.removeEventListener("click", fn))
    })
  })

  // 15. Work archive category filter
  document
    .querySelectorAll<HTMLElement>("[data-filter-root]")
    .forEach((root) => {
      const btns = Array.from(
        root.querySelectorAll<HTMLButtonElement>("[data-filter]")
      )
      const cards = Array.from(
        root.querySelectorAll<HTMLElement>("[data-category]")
      )
      btns.forEach((btn) => {
        const fn = () => {
          const cat = btn.dataset.filter ?? "All"
          btns.forEach((b) =>
            b.setAttribute("aria-selected", String(b === btn))
          )
          cards.forEach((card) => {
            card.style.display =
              cat === "All" || card.dataset.category === cat ? "" : "none"
          })
        }
        btn.addEventListener("click", fn)
        cleanups.push(() => btn.removeEventListener("click", fn))
      })
    })
}

document.addEventListener("astro:page-load", initPage)
document.addEventListener("astro:before-swap", destroyAll)
