import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { brand, nav, socials } from '../data/content'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { lockScroll } from '../lib/scroll'
import Button from './Button'
import TLink from './TLink'

export default function Navbar() {
  const menu = useRef(null)
  const [open, setOpen] = useState(false)
  const [state, setState] = useState({ hidden: false, solid: false })
  const { pathname } = useLocation()

  // Hide on the way down, return on the way up
  useGSAP(() => {
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const y = self.scroll()
        const hidden = self.direction === 1 && y > 200
        const solid = y > 40
        setState((s) => (s.hidden === hidden && s.solid === solid ? s : { hidden, solid }))
      },
    })
  })

  useGSAP(
    () => {
      if (!open) return
      gsap
        .timeline()
        .fromTo(
          menu.current,
          { clipPath: 'circle(0% at 100% 0%)' },
          { clipPath: 'circle(150% at 100% 0%)', duration: 0.8, ease: 'power3.inOut' },
        )
        .from('[data-menu-item]', { y: 60, autoAlpha: 0, stagger: 0.07, duration: 0.5 }, '-=0.35')
    },
    { dependencies: [open], scope: menu },
  )

  useEffect(() => {
    if (!open) return
    const unlock = lockScroll()
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      unlock()
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[translate,background-color] duration-500 focus-within:translate-y-0 ${
          state.hidden && !open ? '-translate-y-full' : ''
        } ${state.solid && !open ? 'bg-ink/80 text-paper backdrop-blur-xl' : ''}`}
      >
        <div className="wrap flex h-20 items-center justify-between">
          <TLink to="/" onClick={() => setOpen(false)} className="font-display text-2xl font-extrabold tracking-tight">
            {brand.name}
            <span className="text-lime">●</span>
          </TLink>

          <nav aria-label="Main" className="hidden gap-1 rounded-full border border-white/10 bg-ink/60 p-1.5 backdrop-blur md:flex">
            {nav.map((item) => (
              <TLink
                key={item.to}
                to={item.to}
                aria-current={pathname === item.to ? 'page' : undefined}
                className="rounded-full px-5 py-2 text-sm font-semibold transition-colors hover:bg-white/10 aria-[current=page]:bg-paper aria-[current=page]:text-ink"
              >
                {item.label}
              </TLink>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button to="/contact" className="py-3!">
              Let’s talk
            </Button>
          </div>

          <button
            type="button"
            className="relative size-11 rounded-full border border-white/20 bg-ink md:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`absolute inset-x-3 h-0.5 bg-paper transition-all ${open ? 'top-5 rotate-45' : 'top-4'}`} />
            <span className={`absolute inset-x-3 h-0.5 bg-paper transition-all ${open ? 'top-5 -rotate-45' : 'top-6'}`} />
          </button>
        </div>
      </header>

      {open && (
        <div ref={menu} className="fixed inset-0 z-40 flex flex-col justify-between bg-violet px-6 pt-28 pb-10 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {nav.map((item, i) => (
              <TLink
                data-menu-item
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-white/25 py-4 font-display text-5xl font-extrabold"
              >
                {item.label}
                <span className="font-sans text-sm">0{i + 1}</span>
              </TLink>
            ))}
          </nav>
          <div data-menu-item className="flex flex-wrap gap-4 text-sm font-semibold">
            {socials.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
