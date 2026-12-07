import { useRef, useState } from 'react'
import Button from '../../components/Button'
import Reveal from '../../components/Reveal'
import RevealText from '../../components/RevealText'
import TLink from '../../components/TLink'
import { projects } from '../../data/content'
import { FINE_POINTER, gsap, useGSAP } from '../../lib/gsap'

const featured = projects.slice(0, 5)

/** Project list with an image preview that trails the pointer. */
export default function FeaturedWork() {
  const ref = useRef(null)
  const [active, setActive] = useState(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(FINE_POINTER, () => {
        const list = ref.current.querySelector('[data-list]')
        const preview = ref.current.querySelector('[data-preview]')
        const x = gsap.quickTo(preview, 'x', { duration: 0.6, ease: 'power3' })
        const y = gsap.quickTo(preview, 'y', { duration: 0.6, ease: 'power3' })
        const rotate = gsap.quickTo(preview, 'rotation', { duration: 0.6, ease: 'power3' })

        const move = (e) => {
          x(e.clientX)
          y(e.clientY)
          rotate(gsap.utils.clamp(-12, 12, e.movementX * 0.6))
        }
        list.addEventListener('pointermove', move)
        return () => list.removeEventListener('pointermove', move)
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="wrap py-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="mb-4 text-sm font-bold tracking-[0.3em] text-lime uppercase">✺ Selected work</p>
          <RevealText className="text-title font-extrabold">Loud, on purpose.</RevealText>
        </div>
        <Button to="/work" variant="outline">
          All projects
        </Button>
      </div>

      <div data-list onPointerLeave={() => setActive(null)}>
        {featured.map((p, i) => (
          <Reveal key={p.id}>
            <TLink
              to="/work"
              data-cursor="View"
              onPointerEnter={() => setActive(i)}
              className="group relative grid items-center gap-3 border-t border-white/15 py-8 sm:grid-cols-[1fr_auto]"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-paper transition-transform duration-500 group-hover:scale-y-100" />
              <span className="relative px-2 transition-[color,translate] duration-500 group-hover:translate-x-5 group-hover:text-ink">
                <span className="block font-display text-4xl font-extrabold sm:text-6xl">{p.client}</span>
                <span className="mt-1 block opacity-60">{p.title}</span>
              </span>
              <span className="relative flex items-center gap-4 px-2 transition-colors duration-500 group-hover:text-ink sm:pr-6">
                <img src={p.image} alt="" className="h-16 w-24 rounded-xl object-cover lg:hidden" />
                <span className="rounded-full border border-current px-4 py-2 text-sm font-bold">{p.result}</span>
              </span>
            </TLink>
          </Reveal>
        ))}
      </div>

      <div data-preview aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-30 hidden size-0 lg:block">
        <div
          className={`absolute -top-32 left-12 h-64 w-80 overflow-hidden rounded-3xl shadow-2xl transition-[scale,opacity] duration-500 ${
            active === null ? 'scale-50 opacity-0' : 'scale-100 opacity-100'
          }`}
        >
          <div className="h-full transition-[translate] duration-500 ease-out" style={{ translate: `0 ${-(active ?? 0) * 100}%` }}>
            {featured.map((p) => (
              <img key={p.id} src={p.image} alt="" className="h-full w-full object-cover" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
