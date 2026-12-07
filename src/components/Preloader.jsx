import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { lockScroll } from '../lib/scroll'

export default function Preloader({ onDone }) {
  const ref = useRef(null)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    if (gone) return
    return lockScroll()
  }, [gone])

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        onDone()
        setGone(true)
        return
      }
      const count = { n: 0 }
      const label = ref.current.querySelector('[data-count]')
      gsap
        .timeline({ onComplete: () => setGone(true) })
        .to(count, {
          n: 100,
          duration: 1.8,
          ease: 'power2.inOut',
          onUpdate: () => {
            label.textContent = Math.round(count.n)
          },
        })
        .to('[data-bar]', { scaleX: 1, duration: 1.8, ease: 'power2.inOut' }, 0)
        .to('[data-fade]', { yPercent: -60, autoAlpha: 0, duration: 0.5, ease: 'power3.in' })
        .add(onDone)
        .to(ref.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '<')
    },
    { scope: ref },
  )

  if (gone) return null

  return (
    <div ref={ref} className="fixed inset-0 z-90 flex flex-col justify-end bg-ink" role="status" aria-label="Loading">
      <div data-fade className="wrap flex items-end justify-between pb-8">
        <p className="max-w-40 text-sm text-paper/60">Turning up the volume</p>
        <p className="font-display text-[22vw] leading-none font-extrabold text-lime tabular-nums">
          <span data-count>0</span>
        </p>
      </div>
      <div data-bar className="h-2 origin-left bg-lime" style={{ transform: 'scaleX(0)' }} />
    </div>
  )
}
