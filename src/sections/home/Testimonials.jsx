import { useRef } from 'react'
import RevealText from '../../components/RevealText'
import { testimonials } from '../../data/content'
import { Draggable, gsap, useGSAP } from '../../lib/gsap'

const avatars = ['bg-lime', 'bg-coral', 'bg-violet text-paper', 'bg-paper', 'bg-lime']

/** Drag-and-throw quote slider, with arrow buttons for keyboard users. */
export default function Testimonials() {
  const ref = useRef(null)
  const drag = useRef(null)

  useGSAP(
    () => {
      const viewport = ref.current.querySelector('[data-viewport]')
      const track = ref.current.querySelector('[data-track]')
      const bounds = () => ({ minX: Math.min(0, viewport.clientWidth - track.scrollWidth), maxX: 0 })

      ;[drag.current] = Draggable.create(track, {
        type: 'x',
        bounds: bounds(),
        inertia: true,
        edgeResistance: 0.85,
      })

      const observer = new ResizeObserver(() => drag.current.applyBounds(bounds()))
      observer.observe(viewport)
      return () => observer.disconnect()
    },
    { scope: ref },
  )

  const step = (direction) => {
    const track = drag.current.target
    const card = track.firstElementChild.offsetWidth + 20
    const x = gsap.utils.clamp(drag.current.minX, 0, gsap.getProperty(track, 'x') - direction * card)
    gsap.to(track, { x, duration: 0.8, ease: 'power3.out', onUpdate: () => drag.current.update() })
  }

  return (
    <section ref={ref} className="overflow-hidden py-28">
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <RevealText className="text-title font-extrabold">Clients, unprompted.</RevealText>
          <div className="flex gap-3">
            {[
              [-1, '←', 'Previous quote'],
              [1, '→', 'Next quote'],
            ].map(([direction, icon, label]) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onClick={() => step(direction)}
                className="size-14 rounded-full border border-white/20 text-xl transition-colors hover:bg-lime hover:text-ink"
              >
                {icon}
              </button>
            ))}
          </div>
        </div>

        <div data-viewport data-cursor="Drag">
          <div data-track className="flex w-max gap-5">
            {testimonials.map((t, i) => (
              <figure key={t.name} className="flex w-[80vw] max-w-md flex-col justify-between rounded-[2rem] border border-white/10 bg-ink-2 p-8 select-none">
                <blockquote className="font-display text-2xl leading-snug font-semibold sm:text-3xl">“{t.quote}”</blockquote>
                <figcaption className="mt-10 flex items-center gap-4">
                  <span className={`flex size-12 items-center justify-center rounded-full font-bold text-ink ${avatars[i]}`}>{t.name[0]}</span>
                  <span>
                    <span className="block font-bold">{t.name}</span>
                    <span className="text-sm text-paper/50">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
