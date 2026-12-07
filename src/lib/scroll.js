import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'

let lenis = null
let locks = 0

/** Starts smooth scrolling and keeps ScrollTrigger in sync. Returns a cleanup. */
export function startSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  lenis = new Lenis({ lerp: 0.1 })
  lenis.on('scroll', ScrollTrigger.update)
  const raf = (time) => lenis.raf(time * 1000)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
  if (locks > 0) lenis.stop()

  return () => {
    gsap.ticker.remove(raf)
    lenis.destroy()
    lenis = null
  }
}

/** Stops page scrolling (menu, modal, preloader). Returns an unlock function. */
export function lockScroll() {
  locks += 1
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'

  return () => {
    locks -= 1
    if (locks > 0) return
    lenis?.start()
    document.documentElement.style.overflow = ''
  }
}

export function scrollToTarget(target, { immediate = false } = {}) {
  if (lenis) {
    lenis.resize()
    lenis.scrollTo(target, { immediate, force: true, duration: 1.4 })
  } else if (typeof target === 'number') {
    window.scrollTo(0, target)
  } else {
    document.querySelector(target)?.scrollIntoView()
  }
}
