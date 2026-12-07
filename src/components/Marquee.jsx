import { useRef } from 'react'
import { gsap, MOTION, ScrollTrigger, useGSAP } from '../lib/gsap'

/** Endless ticker that speeds up and flips direction with scroll velocity. */
export default function Marquee({ items, className = '', speed = 28, reverse = false }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const loop = gsap.fromTo(
          '[data-track]',
          { xPercent: reverse ? -50 : 0 },
          { xPercent: reverse ? 0 : -50, duration: speed, ease: 'none', repeat: -1 },
        )
        // start far into the loop so it can also run backwards
        loop.totalTime(speed * 100)

        let settle
        ScrollTrigger.create({
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 5)
            settle?.kill()
            loop.timeScale(boost * self.direction)
            settle = gsap.to(loop, { timeScale: self.direction, duration: 1 })
          },
        })
      })
    },
    { scope: ref },
  )

  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {[...items, ...items].map((item, i) => (
        <li key={i} className="flex items-center gap-8 pr-8 whitespace-nowrap">
          {item}
          <span aria-hidden="true">✺</span>
        </li>
      ))}
    </ul>
  )

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div data-track className="flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
