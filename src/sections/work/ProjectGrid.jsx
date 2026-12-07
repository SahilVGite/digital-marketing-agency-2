import { useRef, useState } from 'react'
import Tilt from '../../components/Tilt'
import { projects } from '../../data/content'
import { Flip, gsap, MOTION, ScrollTrigger, useGSAP } from '../../lib/gsap'
import CaseStudy from './CaseStudy'

const filters = ['All', ...new Set(projects.map((p) => p.category))]

/** Filterable grid; cards glide to their new places with GSAP Flip. */
export default function ProjectGrid() {
  const ref = useRef(null)
  const layout = useRef(null)
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const choose = (next) => {
    if (next === filter) return
    layout.current = Flip.getState(ref.current.querySelectorAll('[data-card]'))
    setFilter(next)
  }

  useGSAP(
    () => {
      if (!layout.current) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      Flip.from(layout.current, {
        targets: ref.current.querySelectorAll('[data-card]'),
        duration: reduce ? 0 : 0.7,
        ease: 'power3.inOut',
        absolute: true,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: reduce ? 0 : 0.6 }),
        onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.6, duration: reduce ? 0 : 0.4 }),
        onComplete: () => ScrollTrigger.refresh(),
      })
      layout.current = null
    },
    { dependencies: [filter], scope: ref },
  )

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.utils.toArray('[data-cover]').forEach((cover) => {
          gsap.fromTo(
            cover,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power4.inOut', scrollTrigger: { trigger: cover, start: 'top 90%' } },
          )
        })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="wrap py-28">
      <div role="group" aria-label="Filter projects" className="mb-12 flex flex-wrap gap-3">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => choose(f)}
            className="rounded-full border border-white/20 px-6 py-3 font-bold transition-colors hover:border-lime aria-pressed:border-lime aria-pressed:bg-lime aria-pressed:text-ink"
          >
            {f}
            <sup className="ml-1.5">{f === 'All' ? projects.length : projects.filter((p) => p.category === f).length}</sup>
          </button>
        ))}
      </div>

      <div className="relative grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <div key={p.id} data-card data-flip-id={p.id} className={filter === 'All' || filter === p.category ? '' : 'hidden'}>
            <Tilt className="h-full rounded-[2rem]" max={6}>
              <button
                type="button"
                data-cursor="Open"
                onClick={() => setSelected(p)}
                className="group block w-full overflow-hidden rounded-[2rem] text-left"
              >
                <span data-cover className="relative block h-[22rem] overflow-hidden sm:h-[28rem]">
                  <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <span className="absolute inset-0 bg-linear-to-t from-ink via-ink/30 to-transparent" />
                  <span className="absolute top-5 left-5 rounded-full bg-paper px-4 py-1.5 text-xs font-extrabold text-ink uppercase">
                    {p.category} · {p.year}
                  </span>
                  <span className="absolute inset-x-0 bottom-0 block p-6 sm:p-8">
                    <span className="block font-display text-4xl font-extrabold">{p.client}</span>
                    <span className="mt-1 block text-paper/80">{p.title}</span>
                    <span className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr] md:group-focus-visible:grid-rows-[1fr]">
                      <span className="overflow-hidden">
                        <span className="mt-4 inline-block rounded-full bg-lime px-5 py-2 font-bold text-ink">{p.result}</span>
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            </Tilt>
          </div>
        ))}
      </div>

      {selected && <CaseStudy project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
