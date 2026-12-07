import { useState } from 'react'
import Button from '../../components/Button'
import Reveal from '../../components/Reveal'
import RevealText from '../../components/RevealText'
import Tilt from '../../components/Tilt'
import { plans } from '../../data/content'

const DISCOUNT = 0.15

export default function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <section className="wrap py-28">
      <div className="flex flex-col items-center text-center">
        <p className="mb-4 text-sm font-bold tracking-[0.3em] text-lime uppercase">✺ Pricing</p>
        <RevealText className="text-title font-extrabold">Clear plans. No mystery fees.</RevealText>

        <div role="group" aria-label="Billing period" className="relative mt-10 grid grid-cols-2 rounded-full border border-white/15 p-1.5 font-bold">
          <span
            aria-hidden="true"
            className={`absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full bg-lime transition-transform duration-500 ${yearly ? 'translate-x-full' : ''}`}
          />
          {['Monthly', 'Yearly −15%'].map((label, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={yearly === Boolean(i)}
              onClick={() => setYearly(Boolean(i))}
              className="relative px-6 py-2.5 transition-colors aria-pressed:text-ink"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <Reveal stagger={0.15} className="mt-14 grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => {
          const price = yearly ? plan.price * (1 - DISCOUNT) : plan.price
          return (
            <div key={plan.name}>
              <Tilt className="h-full rounded-[2rem]">
                <article
                  className={`flex h-full flex-col items-start rounded-[2rem] p-8 sm:p-10 ${plan.featured ? 'bg-violet' : 'border border-white/10 bg-ink-2'}`}
                >
                  <div className="flex w-full items-center justify-between">
                    <h3 className="text-3xl font-extrabold">{plan.name}</h3>
                    {plan.featured && <span className="rounded-full bg-lime px-4 py-1.5 text-xs font-extrabold text-ink uppercase">Most popular</span>}
                  </div>
                  <p className="mt-3 opacity-70">{plan.text}</p>
                  <p className="mt-8 font-display text-5xl font-extrabold whitespace-nowrap tabular-nums sm:text-6xl lg:text-5xl xl:text-6xl">
                    ${Math.round(price).toLocaleString('en-US')}
                    <span className="font-sans text-base font-semibold opacity-60"> /month</span>
                  </p>
                  <ul className="my-8 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-3">
                        <span className="text-lime">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto">
                    <Button to="/contact" variant={plan.featured ? 'lime' : 'outline'}>
                      Choose {plan.name}
                    </Button>
                  </div>
                </article>
              </Tilt>
            </div>
          )
        })}
      </Reveal>
    </section>
  )
}
