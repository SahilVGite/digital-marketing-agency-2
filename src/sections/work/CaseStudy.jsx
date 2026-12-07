import { useEffect, useRef } from 'react'
import Button from '../../components/Button'
import { gsap, MOTION, useGSAP } from '../../lib/gsap'
import { lockScroll } from '../../lib/scroll'

/** Case study drawer, built on <dialog> so focus and Escape work natively. */
export default function CaseStudy({ project, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    const unlock = lockScroll()
    return () => {
      unlock()
      dialog.close()
    }
  }, [])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap
          .timeline()
          .from('[data-panel]', { xPercent: 100, duration: 0.7, ease: 'power4.out' })
          .from('[data-item]', { y: 40, autoAlpha: 0, stagger: 0.08, duration: 0.5 }, '-=0.3')
      })
    },
    { scope: ref },
  )

  return (
    <dialog
      ref={ref}
      aria-label={`${project.client} case study`}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-3xl overflow-hidden bg-transparent text-paper backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
    >
      <div data-panel data-lenis-prevent className="h-full overflow-y-auto overscroll-contain bg-ink-2">
        <div className="relative h-80">
          <img src={project.image} alt="" className="h-full w-full object-cover" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-5 right-5 size-12 rounded-full bg-paper text-xl text-ink transition-transform hover:rotate-90"
          >
            ✕
          </button>
        </div>
        <div className="space-y-8 p-7 sm:p-12">
          <div data-item>
            <p className="font-bold text-lime">
              {project.client} · {project.category} · {project.year}
            </p>
            <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">{project.title}</h2>
          </div>
          <dl data-item className="grid grid-cols-3 gap-3">
            {project.metrics.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end rounded-2xl bg-white/5 p-4">
                <dt className="text-sm text-paper/50">{label}</dt>
                <dd className="font-display text-3xl font-extrabold text-lime sm:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
          <div data-item>
            <h3 className="text-2xl font-bold">The challenge</h3>
            <p className="mt-2 text-lg text-paper/70">{project.challenge}</p>
          </div>
          <div data-item>
            <h3 className="text-2xl font-bold">What we did</h3>
            <p className="mt-2 text-lg text-paper/70">{project.approach}</p>
          </div>
          <div data-item>
            <Button to="/contact">Get results like this</Button>
          </div>
        </div>
      </div>
    </dialog>
  )
}
