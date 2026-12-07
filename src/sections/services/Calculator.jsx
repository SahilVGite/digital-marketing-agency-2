import { useRef, useState } from 'react'
import Button from '../../components/Button'
import RevealText from '../../components/RevealText'
import { gsap, useGSAP } from '../../lib/gsap'

// Illustrative assumptions only. Replace with your own benchmarks.
const channels = [
  { id: 'search', label: 'Search', color: '#d4ff3f', cpc: 2.4, rate: 0.045 },
  { id: 'social', label: 'Social', color: '#7b5cff', cpc: 1.1, rate: 0.018 },
  { id: 'video', label: 'Video', color: '#ff6b4a', cpc: 0.8, rate: 0.011 },
]

const money = (n) => `$${Math.round(n).toLocaleString('en-US')}`

export default function Calculator() {
  const ref = useRef(null)
  const shown = useRef({ clicks: 0, customers: 0, revenue: 0 })
  const [budget, setBudget] = useState(12000)
  const [order, setOrder] = useState(180)
  const [weights, setWeights] = useState({ search: 50, social: 30, video: 20 })

  const total = Object.values(weights).reduce((a, b) => a + b, 0) || 1
  const mix = channels.map((c) => ({ ...c, share: weights[c.id] / total }))
  const clicks = mix.reduce((sum, c) => sum + (budget * c.share) / c.cpc, 0)
  const customers = mix.reduce((sum, c) => sum + ((budget * c.share) / c.cpc) * c.rate, 0)
  const revenue = customers * order
  const roas = revenue / budget

  useGSAP(
    () => {
      const write = () => {
        const v = shown.current
        const set = (key, text) => {
          ref.current.querySelector(`[data-out="${key}"]`).textContent = text
        }
        set('clicks', Math.round(v.clicks).toLocaleString('en-US'))
        set('customers', Math.round(v.customers).toLocaleString('en-US'))
        set('revenue', money(v.revenue))
      }
      write()
      gsap.to(shown.current, { clicks, customers, revenue, duration: 0.7, ease: 'power3.out', onUpdate: write, overwrite: true })
    },
    { dependencies: [clicks, customers, revenue], scope: ref },
  )

  // donut segments
  const segments = mix.map((c, i) => ({ ...c, offset: mix.slice(0, i).reduce((a, m) => a + m.share, 0) }))

  return (
    <section className="bg-paper py-28 text-ink">
      <div ref={ref} className="wrap">
        <p className="mb-4 text-sm font-bold tracking-[0.3em] text-violet uppercase">✺ Growth calculator</p>
        <RevealText className="text-title max-w-4xl font-extrabold">Play with your budget before you spend it.</RevealText>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <div className="space-y-9 rounded-[2rem] bg-white p-7 sm:p-10">
            <Slider label="Monthly ad budget" value={budget} display={money(budget)} min={2000} max={100000} step={500} onChange={setBudget} />
            <Slider label="Average order value" value={order} display={money(order)} min={20} max={1000} step={10} onChange={setOrder} />
            <fieldset className="space-y-6 border-t border-ink/10 pt-8">
              <legend className="sr-only">Channel mix</legend>
              {mix.map((c) => (
                <Slider
                  key={c.id}
                  label={`${c.label} share`}
                  value={weights[c.id]}
                  display={`${Math.round(c.share * 100)}%`}
                  min={0}
                  max={100}
                  step={5}
                  onChange={(v) => setWeights((w) => ({ ...w, [c.id]: v }))}
                />
              ))}
            </fieldset>
          </div>

          <div className="flex flex-col rounded-[2rem] bg-ink p-7 text-paper sm:p-10">
            <div className="relative mx-auto size-60">
              <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#ffffff14" strokeWidth="14" />
                {segments.map((s) => (
                  <circle
                    key={s.id}
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke={s.color}
                    strokeWidth="14"
                    pathLength="100"
                    strokeDasharray={`${s.share * 100} 100`}
                    strokeDashoffset={-s.offset * 100}
                    className="transition-all duration-500"
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-5xl font-extrabold text-lime">{roas.toFixed(1)}×</span>
                <span className="text-xs text-paper/50">return on ad spend</span>
              </div>
            </div>
            <ul className="mt-5 flex justify-center gap-5 text-sm">
              {channels.map((c) => (
                <li key={c.id} className="flex items-center gap-2">
                  <span className="size-3 rounded-full" style={{ background: c.color }} />
                  {c.label}
                </li>
              ))}
            </ul>

            <dl className="mt-8 grid grid-cols-2 gap-4">
              <div className="col-span-2 rounded-2xl bg-lime p-6 text-ink">
                <dt className="text-sm font-bold">Estimated monthly revenue</dt>
                <dd data-out="revenue" className="font-display text-5xl font-extrabold tabular-nums sm:text-6xl" />
              </div>
              <div className="rounded-2xl bg-white/5 p-5">
                <dt className="text-sm text-paper/50">Visits</dt>
                <dd data-out="clicks" className="font-display text-3xl font-bold tabular-nums" />
              </div>
              <div className="rounded-2xl bg-white/5 p-5">
                <dt className="text-sm text-paper/50">Customers</dt>
                <dd data-out="customers" className="font-display text-3xl font-bold tabular-nums" />
              </div>
            </dl>

            <p className="my-6 text-sm text-paper/50">
              A rough illustration based on sample click costs and conversion rates, not a forecast or a guarantee.
            </p>
            <div className="mt-auto">
              <Button to="/contact">Get a real forecast</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Slider({ label, value, display, min, max, step, onChange }) {
  return (
    <label className="block">
      <span className="mb-3 flex justify-between font-bold">
        {label}
        <span className="font-display text-xl text-violet tabular-nums">{display}</span>
      </span>
      <input
        type="range"
        className="slider"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--fill': `${((value - min) / (max - min)) * 100}%` }}
      />
    </label>
  )
}
