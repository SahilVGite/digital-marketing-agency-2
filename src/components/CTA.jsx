import { useRef } from 'react'
import { gsap, MOTION, useGSAP } from '../lib/gsap'
import Button from './Button'

export default function CTA({ title = ['Ready to get', 'loud?'] }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const scroll = { trigger: ref.current, start: 'top bottom', end: 'center center', scrub: 1 }
        gsap.from('[data-card]', { scale: 0.82, borderRadius: 120, ease: 'none', scrollTrigger: scroll })
        gsap.from('[data-line="0"]', { xPercent: -30, ease: 'none', scrollTrigger: scroll })
        gsap.from('[data-line="1"]', { xPercent: 30, ease: 'none', scrollTrigger: scroll })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="overflow-hidden px-3 py-24">
      <div data-card className="flex flex-col items-center gap-10 overflow-hidden rounded-[2.5rem] bg-violet px-6 py-28 text-center">
        <h2 className="text-mega font-extrabold">
          {title.map((line, i) => (
            <span key={line} data-line={i} className={`block ${i ? 'text-lime' : ''}`}>
              {line}
            </span>
          ))}
        </h2>
        <p className="max-w-md text-lg text-paper/80">
          Tell us the number you want to move. We’ll reply with a first plan within two working days.
        </p>
        <Button to="/contact">Start a project</Button>
      </div>
    </section>
  )
}
