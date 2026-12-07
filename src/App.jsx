import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router'
import Cursor from './components/Cursor'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Preloader from './components/Preloader'
import ScrollProgress from './components/ScrollProgress'
import { brand } from './data/content'
import { AppContext } from './lib/context'
import { gsap, ScrollTrigger } from './lib/gsap'
import { scrollToTarget, startSmoothScroll } from './lib/scroll'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Services from './pages/Services'
import Work from './pages/Work'

const titles = {
  '/': `${brand.name} — Digital Marketing Agency`,
  '/services': `Services — ${brand.name}`,
  '/work': `Work — ${brand.name}`,
  '/contact': `Contact — ${brand.name}`,
}

const nextFrame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))

export default function App() {
  const [ready, setReady] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const curtain = useRef(null)
  const busy = useRef(false)
  const arrived = useRef(null)

  useEffect(() => startSmoothScroll(), [])

  // Recalculate pinned sections once the new page and its fonts are in place
  useEffect(() => {
    document.title = titles[location.pathname] ?? titles['/']
    arrived.current?.()
    arrived.current = null
    let cancelled = false
    document.fonts.ready.then(() => {
      if (cancelled) return
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
    })
    return () => {
      cancelled = true
    }
  }, [location.pathname])

  const go = useCallback(
    async (to) => {
      const [path, hash] = to.split('#')

      if (path === location.pathname) {
        scrollToTarget(hash ? `#${hash}` : 0)
        return
      }
      if (busy.current) return
      busy.current = true

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const duration = reduce ? 0 : 0.6

      await gsap.fromTo(
        curtain.current,
        { yPercent: 100, display: 'flex' },
        { yPercent: 0, duration, ease: 'power4.inOut' },
      )
      // the router renders asynchronously, so wait until the new page has mounted
      await new Promise((resolve) => {
        arrived.current = resolve
        navigate(to)
      })
      await nextFrame()
      scrollToTarget(0, { immediate: true })
      ScrollTrigger.clearScrollMemory()
      ScrollTrigger.refresh()
      if (hash) scrollToTarget(`#${hash}`, { immediate: true })
      await gsap.to(curtain.current, { yPercent: -100, duration, ease: 'power4.inOut' })
      gsap.set(curtain.current, { display: 'none' })
      busy.current = false
    },
    [location.pathname, navigate],
  )

  const value = useMemo(() => ({ ready, go }), [ready, go])
  const finishLoading = useCallback(() => setReady(true), [])

  return (
    <AppContext.Provider value={value}>
      <Preloader onDone={finishLoading} />
      <ScrollProgress />
      <Navbar />

      <main key={location.pathname} className="overflow-x-clip">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/work" element={<Work />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />

      <div
        ref={curtain}
        aria-hidden="true"
        className="fixed inset-0 z-80 hidden items-center justify-center bg-lime font-display text-5xl font-extrabold text-ink"
      >
        {brand.name}●
      </div>
      <div className="grain" aria-hidden="true" />
      <Cursor />
    </AppContext.Provider>
  )
}
