import { useRef } from 'react'
import RevealText from '../../components/RevealText'
import { timeline } from '../../data/content'
import { gsap, MOTION, useGSAP } from '../../lib/gsap'

/** Story line that fills as you scroll. */
export default function Timeline() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.from('[data-fill]', {
          scaleY: 0,
          ease: 'none',
          scrollTrigger: { trigger: '[data-list]', start: 'top 60%', end: 'bottom 60%', scrub: true },
        })
        gsap.utils.toArray('[data-entry]').forEach((entry) => {
          const scrollTrigger = { trigger: entry, start: 'top 65%', toggleActions: 'play none none reverse' }
          gsap.from(entry.querySelector('[data-body]'), { x: 60, autoAlpha: 0, duration: 0.7, scrollTrigger })
          gsap.from(entry.querySelector('[data-dot]'), { scale: 0, duration: 0.5, ease: 'back.out(3)', scrollTrigger })
        })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="wrap grid gap-12 py-28 lg:grid-cols-2">
      <div className="self-start lg:sticky lg:top-32">
        <RevealText className="text-title font-extrabold">How we got this loud.</RevealText>
      </div>
      <ol data-list className="relative">
        <span aria-hidden="true" className="absolute inset-y-0 left-3 w-1 rounded bg-white/10">
          <span data-fill className="block h-full w-full origin-top rounded bg-lime" />
        </span>
        {timeline.map((t) => (
          <li key={t.year} data-entry className="relative pb-20 pl-16 last:pb-0">
            <span data-dot aria-hidden="true" className="absolute top-3 left-0 size-7 rounded-full border-4 border-ink bg-lime" />
            <div data-body>
              <p className="text-outline font-display text-7xl font-extrabold">{t.year}</p>
              <h3 className="mt-3 text-2xl font-bold">{t.title}</h3>
              <p className="mt-2 max-w-md text-paper/60">{t.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
