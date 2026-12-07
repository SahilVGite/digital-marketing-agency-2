import { useRef } from 'react'
import TLink from '../../components/TLink'
import { services } from '../../data/content'
import { DESKTOP, gsap, useGSAP } from '../../lib/gsap'

/** Desktop: pinned section scrolling sideways. Mobile and reduced motion: a stack. */
export default function ServicesRail() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(DESKTOP, () => {
        const track = ref.current.querySelector('[data-track]')
        const distance = () => track.scrollWidth - document.documentElement.clientWidth

        const slide = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-pin]',
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })

        gsap.to('[data-meter]', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top top', end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
        })

        gsap.utils.toArray('[data-shot]').forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -10 },
            {
              xPercent: 10,
              ease: 'none',
              scrollTrigger: { trigger: img.parentElement, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true },
            },
          )
        })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="overflow-hidden">
      <div data-pin className="flex flex-col justify-center py-24 motion-safe:lg:h-svh motion-safe:lg:py-0">
        <div data-track className="flex flex-col gap-5 px-5 motion-safe:lg:w-max motion-safe:lg:flex-row motion-safe:lg:px-14">
          <div className="flex shrink-0 flex-col justify-center motion-safe:lg:w-[34rem] motion-safe:lg:pr-10">
            <p className="mb-4 text-sm font-bold tracking-[0.3em] text-lime uppercase">✺ What we do</p>
            <h2 className="text-title font-extrabold">Five ways to turn up the volume.</h2>
            <p className="mt-6 max-w-sm text-paper/60">Pick one or run them together. Every squad reports to the same scoreboard.</p>
          </div>

          {services.map((s, i) => (
            <TLink
              key={s.id}
              to={`/services#${s.id}`}
              data-cursor="Open"
              className={`group flex shrink-0 flex-col overflow-hidden rounded-[2rem] border border-white/10 p-7 motion-safe:lg:h-[74svh] motion-safe:lg:w-[28rem] ${s.color}`}
            >
              <div className="flex items-center justify-between font-bold">
                <span>0{i + 1}</span>
                <span className="flex size-11 items-center justify-center rounded-full border border-current text-xl transition-transform duration-500 group-hover:rotate-45">
                  ↗
                </span>
              </div>
              <h3 className="mt-6 text-4xl leading-none font-extrabold">{s.title}</h3>
              <p className="mt-3 max-w-xs opacity-75">{s.short}</p>
              <div className="relative mt-6 h-64 overflow-hidden rounded-3xl motion-safe:lg:h-auto motion-safe:lg:flex-1">
                <div data-shot className="absolute inset-y-0 -inset-x-[12%]">
                  <img
                    src={s.image}
                    alt=""
                    className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-110 group-hover:grayscale-0"
                  />
                </div>
              </div>
            </TLink>
          ))}
        </div>

        <div aria-hidden="true" className="mx-14 mt-6 hidden h-1 overflow-hidden rounded bg-white/10 motion-safe:lg:block">
          <div data-meter className="h-full origin-left bg-lime" style={{ transform: 'scaleX(0)' }} />
        </div>
      </div>
    </section>
  )
}
