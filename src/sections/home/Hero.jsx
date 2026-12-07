import { useRef } from 'react'
import Button from '../../components/Button'
import DotField from '../../components/DotField'
import { useApp } from '../../lib/context'
import { FINE_POINTER, gsap, MOTION, useGSAP } from '../../lib/gsap'

const words = ['louder.', 'faster.', 'bolder.', 'further.']

const floats = [
  { src: '/images/team-laptops.webp', depth: 40, className: 'top-[16%] right-[4%] hidden h-44 w-32 rotate-6 sm:block lg:h-60 lg:w-44' },
  { src: '/images/gradient-wave.webp', depth: 90, className: 'top-[44%] right-[22%] hidden h-36 w-36 -rotate-8 xl:block' },
  { src: '/images/high-five.webp', depth: 60, className: 'right-[6%] bottom-[8%] hidden h-36 w-56 -rotate-3 md:block' },
]

export default function Hero() {
  const ref = useRef(null)
  const { ready } = useApp()

  useGSAP(
    () => {
      if (!ready) return
      const mm = gsap.matchMedia()

      mm.add(MOTION, () => {
        gsap
          .timeline({ delay: 0.2, defaults: { ease: 'power4.out' } })
          .from('[data-line]', { yPercent: 120, rotate: 5, duration: 1.2, stagger: 0.12 })
          .from('[data-fade]', { y: 30, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, '-=0.7')
          .from('[data-float]', { scale: 0, autoAlpha: 0, duration: 1, stagger: 0.12, ease: 'back.out(1.6)' }, '-=0.9')
          .from('[data-squiggle]', { drawSVG: '0%', duration: 1, ease: 'power2.inOut' }, '-=0.6')

        // rotating word: roll up one slot at a time, loop seamlessly
        const roll = gsap.timeline({ repeat: -1, delay: 2 })
        words.forEach((_, i) => {
          roll.to('[data-words]', {
            yPercent: (-100 / (words.length + 1)) * (i + 1),
            duration: 0.8,
            ease: 'expo.inOut',
            delay: 1.4,
          })
        })

        gsap.to('[data-badge]', { rotate: 360, duration: 18, ease: 'none', repeat: -1 })

        gsap.to('[data-content]', {
          yPercent: 22,
          autoAlpha: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
        })
        gsap.utils.toArray('[data-drift]').forEach((el, i) => {
          gsap.to(el, {
            y: -120 - i * 90,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
          })
        })
      })

      mm.add(FINE_POINTER, () => {
        const movers = gsap.utils.toArray('[data-float]').map((el) => ({
          depth: Number(el.dataset.depth),
          x: gsap.quickTo(el, 'x', { duration: 1, ease: 'power3' }),
          y: gsap.quickTo(el, 'y', { duration: 1, ease: 'power3' }),
        }))
        const move = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5
          const ny = e.clientY / window.innerHeight - 0.5
          movers.forEach((m) => {
            m.x(nx * m.depth)
            m.y(ny * m.depth)
          })
        }
        window.addEventListener('pointermove', move)
        return () => window.removeEventListener('pointermove', move)
      })
    },
    { dependencies: [ready], scope: ref },
  )

  return (
    <section ref={ref} className="relative flex min-h-svh items-center overflow-hidden pt-24 pb-16">
      <DotField className="absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 -left-40 size-[36rem] rounded-full bg-violet/30 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 -bottom-60 size-[32rem] rounded-full bg-coral/20 blur-[120px]" />

      {floats.map((f) => (
        <div key={f.src} data-drift className={`absolute ${f.className}`}>
          <div data-float data-depth={f.depth} className="h-full w-full overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
            <img src={f.src} alt="" className="h-full w-full object-cover" />
          </div>
        </div>
      ))}

      <div data-content className="wrap relative">
        <p data-fade className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-ink/70 px-4 py-2 text-sm font-semibold">
          <span className="size-2 animate-pulse rounded-full bg-lime" />
          Digital marketing agency · Taking new projects
        </p>

        <h1 className="text-[clamp(3.2rem,12vw,11rem)] leading-[0.9] font-extrabold tracking-[-0.045em]">
          <span className="sr-only">We make brands louder.</span>
          <span aria-hidden="true">
            <span className="block overflow-hidden pb-[0.05em]">
              <span data-line className="block origin-left">
                We make
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.05em]">
              <span data-line className="text-outline block origin-left">
                brands
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-line className="block origin-left">
                <span className="block h-[1.05em] overflow-hidden text-lime">
                  <span data-words className="block">
                    {[...words, words[0]].map((word, i) => (
                      <span key={i} className="block h-[1.05em] leading-[1.05]">
                        {word}
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </span>
          </span>
        </h1>

        <svg aria-hidden="true" viewBox="0 0 320 20" className="mt-2 w-72 text-violet" fill="none">
          <path data-squiggle d="M3 14C60 2 90 18 150 10S250 2 317 12" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>

        <p data-fade className="mt-6 max-w-lg text-lg text-paper/70">
          Strategy, creative and media in one team, built to turn attention into revenue you can actually trace.
        </p>

        <div data-fade className="mt-8 flex flex-wrap items-center gap-4">
          <Button to="/contact">Start a project</Button>
          <Button to="/work" variant="outline">
            See our work
          </Button>
        </div>
      </div>

      <div aria-hidden="true" className="absolute bottom-8 left-1/2 hidden size-28 -translate-x-1/2 lg:block">
        <svg data-badge viewBox="0 0 100 100" className="h-full w-full fill-paper">
          <path id="ring" fill="none" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" />
          <text className="text-[9.5px] font-bold tracking-[0.2em] uppercase">
            <textPath href="#ring">Scroll to explore ✺ Scroll down ✺</textPath>
          </text>
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-2xl text-lime">↓</span>
      </div>
    </section>
  )
}
