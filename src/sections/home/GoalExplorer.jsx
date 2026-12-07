import { useRef, useState } from 'react'
import Button from '../../components/Button'
import RevealText from '../../components/RevealText'
import { goals } from '../../data/content'
import { gsap, MOTION, useGSAP } from '../../lib/gsap'

/** Pick a business goal; the recommended mix and chart respond. */
export default function GoalExplorer() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const goal = goals[active]

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.from('[data-swap]', { y: 24, autoAlpha: 0, duration: 0.5, stagger: 0.06 })
        const state = { n: 0 }
        const label = ref.current.querySelector('[data-metric]')
        gsap.to(state, {
          n: goal.metric.value,
          duration: 1.2,
          ease: 'power3.out',
          onUpdate: () => {
            label.textContent = Math.round(state.n)
          },
        })
      })
    },
    { dependencies: [active], scope: ref },
  )

  // bars grow the first time the chart scrolls into view
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.from('[data-bar]', {
          scaleY: 0,
          transformOrigin: 'bottom',
          duration: 1,
          stagger: 0.07,
          ease: 'back.out(1.4)',
          scrollTrigger: { trigger: '[data-chart]', start: 'top 80%' },
        })
      })
    },
    { scope: ref },
  )

  return (
    <section className="bg-paper py-28 text-ink">
      <div ref={ref} className="wrap">
        <p className="mb-4 text-sm font-bold tracking-[0.3em] text-violet uppercase">✺ Try it</p>
        <RevealText className="text-title max-w-3xl font-extrabold">What do you want to grow?</RevealText>

        <div role="group" aria-label="Business goal" className="mt-10 flex flex-wrap gap-3">
          {goals.map((g, i) => (
            <button
              key={g.id}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className="rounded-full border-2 border-ink px-6 py-3 font-bold transition-colors hover:bg-ink/10 aria-pressed:bg-ink aria-pressed:text-lime"
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="flex flex-col items-start rounded-[2rem] bg-white p-8 sm:p-10">
            <h3 data-swap className="text-3xl font-extrabold sm:text-4xl">
              {goal.headline}
            </h3>
            <p data-swap className="mt-4 text-lg text-ink/70">
              {goal.text}
            </p>
            <ul data-swap className="mt-6 flex flex-wrap gap-2">
              {goal.mix.map((m) => (
                <li key={m} className="rounded-full bg-violet/10 px-4 py-2 text-sm font-bold text-violet">
                  {m}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <Button to="/services" variant="dark">
                Build this plan
              </Button>
            </div>
          </div>

          <div className="flex flex-col rounded-[2rem] bg-ink p-8 text-paper sm:p-10">
            <p className="font-display text-7xl font-extrabold text-lime tabular-nums sm:text-8xl">
              {goal.metric.sign}
              <span data-metric>{goal.metric.value}</span>
              {goal.metric.suffix}
            </p>
            <p className="text-paper/60">
              {goal.metric.label} · illustrative client average
            </p>
            <div data-chart aria-hidden="true" className="mt-10 flex h-56 items-end gap-2 sm:gap-3">
              {goal.bars.map((h, i) => (
                <div key={i} data-bar className="flex h-full flex-1 items-end">
                  <div
                    className={`w-full rounded-t-xl transition-[height,background-color] duration-700 ease-out hover:bg-coral ${i === goal.bars.length - 1 ? 'bg-lime' : 'bg-violet'}`}
                    style={{ height: `${h}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between text-xs text-paper/40">
              <span>Month 1</span>
              <span>Month 8</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
