import { useRef } from 'react'
import { gsap, MOTION, useGSAP } from '../../lib/gsap'

const columns = [
  ['team-laptops', 'gradient-pink', 'workshop', 'coffee'],
  ['boardroom', 'planning', 'loft', 'gradient-wave'],
  ['overhead-desk', 'high-five', 'dashboard', 'open-office'],
]

/** Pinned wall of images: columns travel in opposite directions. */
export default function Gallery() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: '[data-pin]', start: 'top top', end: '+=1800', pin: true, scrub: 0.8 },
        })
        gsap.utils.toArray('[data-column]').forEach((column, i) => {
          const up = i % 2 === 0
          timeline.fromTo(column, { yPercent: up ? 0 : -45 }, { yPercent: up ? -45 : 0, ease: 'none' }, 0)
        })
        timeline.fromTo('[data-title]', { scale: 0.7 }, { scale: 1.15, ease: 'none' }, 0)
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref}>
      <div data-pin className="relative h-svh overflow-hidden">
        <div className="grid grid-cols-2 gap-3 px-3 md:grid-cols-3">
          {columns.map((images, i) => (
            <div key={i} data-column className={`flex flex-col gap-3 ${i === 2 ? 'hidden md:flex' : ''}`}>
              {images.map((name) => (
                <div key={name} className="h-[48svh] shrink-0 overflow-hidden rounded-3xl">
                  <img src={`/images/${name}.webp`} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-110" />
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/45 px-4 text-center">
          <h2 data-title className="text-mega font-extrabold">
            Behind
            <br />
            <span className="text-lime">the work</span>
          </h2>
        </div>
      </div>
    </section>
  )
}
