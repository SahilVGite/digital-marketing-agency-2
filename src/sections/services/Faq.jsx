import { useState } from 'react'
import Reveal from '../../components/Reveal'
import RevealText from '../../components/RevealText'
import { faqs } from '../../data/content'
import { ScrollTrigger } from '../../lib/gsap'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="wrap grid gap-12 py-28 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <RevealText className="text-title font-extrabold">Questions, answered straight.</RevealText>
      </div>
      <Reveal>
        {faqs.map(([question, answer], i) => {
          const isOpen = open === i
          return (
            <div key={question} className="border-b border-white/15">
              <h3>
                <button
                  type="button"
                  id={`faq-q${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left text-xl font-bold transition-colors hover:text-lime sm:text-2xl"
                >
                  {question}
                  <span
                    aria-hidden="true"
                    className={`flex size-11 shrink-0 items-center justify-center rounded-full border border-current transition-[rotate,background-color] duration-300 ${isOpen ? 'rotate-45 bg-lime text-ink' : ''}`}
                  >
                    +
                  </span>
                </button>
              </h3>
              <div
                id={`faq-a${i}`}
                role="region"
                aria-labelledby={`faq-q${i}`}
                inert={!isOpen}
                // page height changed, so scroll positions need recalculating
                onTransitionEnd={() => ScrollTrigger.refresh()}
                className={`grid transition-[grid-template-rows] duration-500 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
              >
                <div className="overflow-hidden">
                  <p className="max-w-xl pb-6 text-lg text-paper/60">{answer}</p>
                </div>
              </div>
            </div>
          )
        })}
      </Reveal>
    </section>
  )
}
