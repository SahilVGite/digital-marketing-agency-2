import { useRef, useState } from 'react'
import RevealText from '../../components/RevealText'
import { gsap, MOTION, useGSAP } from '../../lib/gsap'

/** Comparison slider: drag to swap the old ad for the new one. */
export default function BeforeAfter() {
  const ref = useRef(null)
  const [split, setSplit] = useState(50)

  // nudge the handle once so people see it moves
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const state = { v: 85 }
        gsap.to(state, {
          v: 50,
          duration: 1.8,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: ref.current, start: 'top 60%' },
          onUpdate: () => setSplit(state.v),
        })
      })
    },
    { scope: ref },
  )

  return (
    <section className="bg-paper py-28 text-ink">
      <div className="wrap">
        <p className="mb-4 text-sm font-bold tracking-[0.3em] text-violet uppercase">✺ Before / after</p>
        <RevealText className="text-title max-w-4xl font-extrabold">Same product. Very different click rate.</RevealText>
        <p className="mt-5 text-lg text-ink/60">Drag the handle to compare an old product ad with the refreshed one.</p>

        <div ref={ref} data-cursor="Drag" className="relative mt-12 h-[26rem] overflow-hidden rounded-[2.5rem] select-none sm:h-[38rem]">
          <Ad
            tone="after"
            headline={
              <>
                Turn it up.
                <br />
                Tune out.
              </>
            }
            cta="Shop the drop"
          />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
            <Ad tone="before" headline="Quality headphones for sale" cta="Click here" />
          </div>

          <div aria-hidden="true" className="absolute inset-y-0 w-1 -translate-x-1/2 bg-ink" style={{ left: `${split}%` }}>
            <span className="absolute top-1/2 left-1/2 flex size-14 -translate-1/2 items-center justify-center rounded-full bg-ink text-xl text-lime">
              ↔
            </span>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={Math.round(split)}
            onChange={(e) => setSplit(Number(e.target.value))}
            aria-label="Compare before and after"
            className="peer absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
          <span className="pointer-events-none absolute inset-0 rounded-[2.5rem] ring-violet ring-inset peer-focus-visible:ring-4" />
        </div>

        <div className="mt-5 flex justify-between font-bold">
          <span>Before · 0.6% click rate</span>
          <span className="text-violet">After · 2.9% click rate</span>
        </div>
      </div>
    </section>
  )
}

function Ad({ tone, headline, cta }) {
  const after = tone === 'after'
  return (
    <div className="absolute inset-0">
      <img src="/images/headphones.webp" alt="" className={`h-full w-full object-cover sm:-scale-x-100 ${after ? '' : 'brightness-75 grayscale'}`} />
      <div className={`absolute inset-0 flex flex-col p-6 sm:p-12 ${after ? 'items-end justify-end text-right max-sm:bg-linear-to-t max-sm:from-[#ffd10a] max-sm:from-25% max-sm:to-transparent max-sm:to-60%' : 'items-start justify-start text-white'}`}>
        <p className={after ? 'font-display text-3xl leading-none font-extrabold sm:text-7xl' : 'text-xl sm:text-2xl'}>{headline}</p>
        <span className={after ? 'mt-5 rounded-full bg-ink px-6 py-3 font-bold text-lime' : 'mt-3 border border-white px-4 py-1 text-sm'}>{cta}</span>
      </div>
    </div>
  )
}
