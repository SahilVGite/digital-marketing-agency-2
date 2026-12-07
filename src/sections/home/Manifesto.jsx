import { useRef } from 'react'
import { gsap, MOTION, SplitText, useGSAP } from '../../lib/gsap'

/** Pinned statement that lights up word by word as you scroll. */
export default function Manifesto() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const split = SplitText.create('[data-statement]', { type: 'words' })
        gsap
          .timeline({
            scrollTrigger: { trigger: '[data-pin]', start: 'top top', end: '+=1600', pin: true, scrub: 0.5 },
          })
          .fromTo(split.words, { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: 'none' })
          .from('[data-chip]', { scale: 0, rotate: -40, stagger: 0.6, ease: 'back.out(2)', duration: 1 }, 0.4)
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="bg-paper text-ink">
      <div data-pin className="flex min-h-svh items-center py-24">
        <div className="wrap relative">
          <p className="mb-8 text-sm font-bold tracking-[0.3em] text-violet uppercase">✺ Why we exist</p>
          <p data-statement className="max-w-6xl font-display text-[clamp(2rem,5.2vw,5rem)] leading-[1.08] font-bold tracking-tight">
            Most marketing is wallpaper. People scroll past it, budgets disappear into it and reports dress it up. We build
            the other kind: work that gets noticed, gets remembered and shows up in your bank account.
          </p>
          <span data-chip className="absolute -top-4 right-8 hidden rotate-12 rounded-full bg-lime px-6 py-3 font-display text-xl font-extrabold sm:block">
            No fluff
          </span>
          <span data-chip className="mt-10 mr-4 inline-block -rotate-6 rounded-full bg-violet px-6 py-3 font-display text-xl font-extrabold text-paper">
            Real numbers
          </span>
          <span data-chip className="mt-4 inline-block rotate-3 rounded-full bg-coral px-6 py-3 font-display text-xl font-extrabold">
            Brave ideas
          </span>
        </div>
      </div>
    </section>
  )
}
