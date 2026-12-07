import { useRef } from 'react'
import RevealText from '../../components/RevealText'
import { process } from '../../data/content'
import { gsap, MOTION, useGSAP } from '../../lib/gsap'

const tones = [
  'bg-lime text-ink [--stroke:var(--color-ink)]',
  'bg-violet text-paper',
  'bg-coral text-ink [--stroke:var(--color-ink)]',
  'bg-paper text-ink [--stroke:var(--color-ink)]',
]

/** Cards that stick and stack, each shrinking as the next arrives. */
export default function Process() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const slots = gsap.utils.toArray('[data-slot]')
        slots.slice(0, -1).forEach((slot, i) => {
          gsap.fromTo(
            slot.firstElementChild,
            { scale: 1, filter: 'brightness(1)' },
            {
              scale: 1 - (slots.length - 1 - i) * 0.04,
              filter: 'brightness(0.7)',
              ease: 'none',
              scrollTrigger: { trigger: slots[i + 1], start: 'top bottom', end: 'top 20%', scrub: true },
            },
          )
        })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="wrap py-28">
      <p className="mb-4 text-sm font-bold tracking-[0.3em] text-lime uppercase">✺ How it works</p>
      <RevealText className="text-title mb-16 max-w-3xl font-extrabold">Four moves. Repeat until loud.</RevealText>

      {process.map((p, i) => (
        <div key={p.step} data-slot className="sticky mb-8" style={{ top: `${6 + i * 1.5}rem` }}>
          <article className={`grid min-h-[60svh] origin-top gap-8 rounded-[2.5rem] p-7 sm:p-12 md:grid-cols-2 ${tones[i]}`}>
            <div className="flex flex-col justify-between gap-8">
              <span className="text-outline font-display text-8xl font-extrabold sm:text-9xl">{p.step}</span>
              <div>
                <h3 className="text-5xl font-extrabold sm:text-6xl">{p.title}</h3>
                <p className="mt-4 max-w-md text-lg opacity-80">{p.text}</p>
              </div>
            </div>
            <div className="group relative min-h-52 overflow-hidden rounded-3xl">
              <img src={p.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            </div>
          </article>
        </div>
      ))}
    </section>
  )
}
