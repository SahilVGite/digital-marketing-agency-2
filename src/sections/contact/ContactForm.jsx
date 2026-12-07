import { useRef, useState } from 'react'
import Button from '../../components/Button'
import { brand, services } from '../../data/content'
import { gsap, MOTION, ScrollTrigger, useGSAP } from '../../lib/gsap'

const budgets = ['Under $3k', '$3k – $8k', '$8k – $20k', '$20k+']
const timelines = ['Right away', 'In 1–3 months', 'Just exploring']
const steps = ['What you need', 'Budget & timing', 'About you']

const field =
  'w-full border-b-2 border-ink/20 bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-ink/35 focus:border-violet'

/**
 * Three-step project brief. There is no backend: submitting opens the visitor's
 * email app with the brief filled in. Swap `send` for an API call when you have one.
 */
export default function ContactForm() {
  const ref = useRef(null)
  const [step, setStep] = useState(0)
  const [sent, setSent] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const [data, setData] = useState({ needs: [], budget: '', timeline: '', name: '', email: '', company: '', message: '' })

  const update = (key, value) => {
    setError('')
    setData((d) => ({ ...d, [key]: value }))
  }
  const toggle = (need) =>
    update('needs', data.needs.includes(need) ? data.needs.filter((n) => n !== need) : [...data.needs, need])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.from('[data-step] > *', { x: 40, autoAlpha: 0, stagger: 0.07, duration: 0.45 })
      })
      ScrollTrigger.refresh()
    },
    { dependencies: [step, sent], scope: ref },
  )

  const send = () => {
    const body = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Company: ${data.company || '-'}`,
      `Needs: ${data.needs.join(', ')}`,
      `Budget: ${data.budget}`,
      `Timing: ${data.timeline}`,
      '',
      data.message,
    ].join('\n')
    setSent(body)
    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(`Project brief from ${data.name}`)}&body=${encodeURIComponent(body)}`
  }

  const submit = (e) => {
    e.preventDefault()
    if (step === 0 && !data.needs.length) return setError('Pick at least one service.')
    if (step === 1 && (!data.budget || !data.timeline)) return setError('Choose a budget and a start time.')
    setError('')
    if (step < 2) return setStep(step + 1)
    send()
  }

  const copy = async () => {
    await navigator.clipboard.writeText(`To: ${brand.email}\n\n${sent}`)
    setCopied(true)
  }

  return (
    <div ref={ref} className="rounded-[2.5rem] bg-paper p-6 text-ink sm:p-12">
      {sent ? (
        <div data-step className="py-10 text-center" role="status">
          <p className="mx-auto flex size-24 items-center justify-center rounded-full bg-lime text-5xl">✓</p>
          <h3 className="mt-8 text-4xl font-extrabold">Your brief is ready, {data.name.split(' ')[0]}.</h3>
          <p className="mx-auto mt-4 max-w-md text-ink/70">
            Press send in the email window that just opened. If nothing opened, copy the brief and email it to {brand.email}.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button variant="dark" onClick={copy}>
              {copied ? 'Copied' : 'Copy brief'}
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setSent('')
                setCopied(false)
                setStep(0)
              }}
            >
              Start over
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit}>
          <ol className="mb-10 grid grid-cols-3 gap-3">
            {steps.map((label, i) => (
              <li key={label} aria-current={i === step ? 'step' : undefined}>
                <span className="block h-1.5 overflow-hidden rounded-full bg-ink/10">
                  <span className={`block h-full origin-left bg-violet transition-transform duration-700 ${i <= step ? '' : 'scale-x-0'}`} />
                </span>
                <span className={`mt-2 block text-xs font-bold sm:text-sm ${i === step ? '' : 'text-ink/40'}`}>{label}</span>
              </li>
            ))}
          </ol>

          <div key={step} data-step className="min-h-80 space-y-6">
            {step === 0 && (
              <>
                <h3 className="text-3xl font-extrabold sm:text-4xl">What should we turn up?</h3>
                <div className="flex flex-wrap gap-3">
                  {services.map((s) => (
                    <Chip key={s.id} pressed={data.needs.includes(s.title)} onClick={() => toggle(s.title)}>
                      {s.title}
                    </Chip>
                  ))}
                </div>
                <p className="text-ink/50">Choose as many as you like.</p>
              </>
            )}

            {step === 1 && (
              <>
                <h3 className="text-3xl font-extrabold sm:text-4xl">Monthly budget?</h3>
                <div className="flex flex-wrap gap-3">
                  {budgets.map((b) => (
                    <Chip key={b} pressed={data.budget === b} onClick={() => update('budget', b)}>
                      {b}
                    </Chip>
                  ))}
                </div>
                <h3 className="text-2xl font-extrabold">And when do we start?</h3>
                <div className="flex flex-wrap gap-3">
                  {timelines.map((t) => (
                    <Chip key={t} pressed={data.timeline === t} onClick={() => update('timeline', t)}>
                      {t}
                    </Chip>
                  ))}
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h3 className="text-3xl font-extrabold sm:text-4xl">Last bit: who are you?</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input className={field} required aria-label="Your name" placeholder="Your name *" autoComplete="name" value={data.name} onChange={(e) => update('name', e.target.value)} />
                  <input className={field} required type="email" aria-label="Email" placeholder="Email *" autoComplete="email" value={data.email} onChange={(e) => update('email', e.target.value)} />
                </div>
                <input className={field} aria-label="Company" placeholder="Company" autoComplete="organization" value={data.company} onChange={(e) => update('company', e.target.value)} />
                <textarea className={`${field} resize-none`} required rows="3" aria-label="Your goal" placeholder="What number do you want to move? *" value={data.message} onChange={(e) => update('message', e.target.value)} />
              </>
            )}
          </div>

          <p role="alert" className="min-h-6 font-bold text-coral">
            {error}
          </p>

          <div className="mt-4 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                setError('')
                setStep(step - 1)
              }}
              className={`font-bold underline-offset-4 hover:underline ${step ? '' : 'invisible'}`}
            >
              ← Back
            </button>
            <Button variant="dark" type="submit">
              {step < 2 ? 'Continue' : 'Send brief'}
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}

function Chip({ pressed, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className="rounded-full border-2 border-ink/15 px-5 py-3 font-bold transition-[background-color,border-color,color,scale] hover:border-ink active:scale-95 aria-pressed:border-violet aria-pressed:bg-violet aria-pressed:text-paper"
    >
      {children}
    </button>
  )
}
