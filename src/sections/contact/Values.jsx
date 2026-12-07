import { useState } from 'react'
import RevealText from '../../components/RevealText'
import { values } from '../../data/content'

/** Image panels that expand on hover, focus or tap. */
export default function Values() {
  const [active, setActive] = useState(0)

  return (
    <section className="wrap py-28">
      <p className="mb-4 text-sm font-bold tracking-[0.3em] text-lime uppercase">✺ Meet the studio</p>
      <RevealText className="text-title mb-12 max-w-3xl font-extrabold">Four rules we actually follow.</RevealText>

      <div className="flex h-[40rem] flex-col gap-3 md:h-[32rem] md:flex-row">
        {values.map((v, i) => (
          <button
            key={v.title}
            type="button"
            aria-expanded={i === active}
            onClick={() => setActive(i)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
            onFocus={() => setActive(i)}
            className={`relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-[2rem] text-left transition-[flex-grow] duration-700 ease-[cubic-bezier(0.77,0,0.18,1)] ${i === active ? 'grow-[4]' : 'grow'}`}
          >
            <img src={v.image} alt="" className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${i === active ? '' : 'scale-125 grayscale'}`} />
            <span className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <span className="block text-sm font-bold text-lime">0{i + 1}</span>
              <span className="block font-display text-2xl font-extrabold sm:text-3xl">{v.title}</span>
              <span className={`mt-2 block max-w-sm text-paper/80 transition-opacity duration-500 md:w-80 ${i === active ? 'delay-300' : 'sr-only opacity-0'}`}>
                {v.text}
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
