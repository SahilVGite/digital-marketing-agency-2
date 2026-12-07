import { useRef } from 'react'
import { gsap, MOTION, useGSAP } from '../../lib/gsap'

/** Pinned window that opens to full screen while the headline splits apart. */
export default function Showreel() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: '[data-pin]', start: 'top top', end: '+=1500', pin: true, scrub: 0.6 },
          })
          .fromTo(
            '[data-window]',
            { clipPath: 'inset(28% 32% 28% 32% round 32px)' },
            { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' },
            0,
          )
          .fromTo('[data-image]', { scale: 1.4 }, { scale: 1, ease: 'none' }, 0)
          .to('[data-left]', { xPercent: -110, autoAlpha: 0, ease: 'power1.in' }, 0)
          .to('[data-right]', { xPercent: 110, autoAlpha: 0, ease: 'power1.in' }, 0)
          .from('[data-caption]', { y: 80, autoAlpha: 0, duration: 0.35 }, 0.7)
          .to({}, { duration: 0.2 })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref}>
      <div data-pin className="relative h-svh overflow-hidden">
        <div data-window className="absolute inset-0">
          <img data-image src="/images/boardroom.webp" alt="The team in a planning session" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/20 to-transparent" />
          <div data-caption className="wrap absolute inset-x-0 bottom-12">
            <p className="max-w-3xl font-display text-3xl font-bold sm:text-5xl">
              Strategists, designers, editors and media buyers at one table. Nothing gets lost in a handover.
            </p>
          </div>
        </div>
        <div aria-hidden="true" className="text-mega pointer-events-none absolute inset-0 flex flex-col justify-between py-24 font-display font-extrabold motion-reduce:hidden">
          <span data-left className="px-6">
            One room.
          </span>
          <span data-right className="self-end px-6 text-lime">
            Zero silos.
          </span>
        </div>
      </div>
    </section>
  )
}
