import { useRef, useState } from 'react'
import Reveal from '../../components/Reveal'
import { services } from '../../data/content'
import { ScrollTrigger, useGSAP } from '../../lib/gsap'

/** Sticky visual on the left that wipes to match the service being read. */
export default function Showcase() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      ref.current.querySelectorAll('[data-service]').forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top center',
          end: 'bottom center',
          onToggle: (self) => self.isActive && setActive(i),
        })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="wrap grid gap-10 py-28 lg:grid-cols-2">
      <div className="hidden lg:block">
        <div className="sticky top-28 h-[calc(100svh-9rem)] overflow-hidden rounded-[2.5rem]">
          {services.map((s, i) => (
            <img
              key={s.id}
              src={s.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-[clip-path,scale] duration-1000 ease-[cubic-bezier(0.77,0,0.18,1)]"
              style={{ clipPath: i <= active ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)', scale: i === active ? 1 : 1.25 }}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-linear-to-t from-ink to-transparent p-8">
            <p className="font-display text-9xl leading-none font-extrabold text-lime">0{active + 1}</p>
            <div className="flex gap-2 pb-3">
              {services.map((s, i) => (
                <span key={s.id} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-10 bg-lime' : 'w-3 bg-paper/40'}`} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div>
        {services.map((s, i) => (
          <article
            key={s.id}
            id={s.id}
            data-service
            className={`flex scroll-mt-24 flex-col justify-center py-12 transition-opacity duration-500 lg:min-h-[80svh] ${i === active ? '' : 'lg:opacity-30'}`}
          >
            <img src={s.image} alt="" className="mb-8 h-64 w-full rounded-3xl object-cover lg:hidden" />
            <Reveal>
              <p className="font-bold text-lime">0{i + 1}</p>
              <h2 className="text-title mt-3 font-extrabold">{s.title}</h2>
              <p className="mt-6 max-w-lg font-display text-2xl">{s.short}</p>
              <p className="mt-4 max-w-lg text-paper/60">{s.long}</p>
              <ul className="mt-8 max-w-lg">
                {s.points.map((point) => (
                  <li key={point} className="group flex items-center justify-between border-b border-white/15 py-4 font-semibold transition-[padding,color] duration-300 hover:pl-4 hover:text-lime">
                    {point}
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-90">
                      +
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  )
}
