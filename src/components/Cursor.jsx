import { useRef, useState } from 'react'
import { FINE_POINTER, gsap, useGSAP } from '../lib/gsap'

/** Trailing ring. Elements with data-cursor="Label" turn it into a labelled disc. */
export default function Cursor() {
  const ref = useRef(null)
  const [state, setState] = useState({ label: '', active: false })

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(FINE_POINTER, () => {
      const el = ref.current
      const x = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' })
      const y = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' })

      const move = (e) => {
        gsap.set(el, { autoAlpha: 1 })
        x(e.clientX)
        y(e.clientY)
      }
      const over = (e) => {
        const labelled = e.target.closest?.('[data-cursor]')
        setState({
          label: labelled?.dataset.cursor ?? '',
          active: Boolean(e.target.closest?.('a, button, input, textarea, label')),
        })
      }
      const out = () => gsap.set(el, { autoAlpha: 0 })

      window.addEventListener('pointermove', move)
      window.addEventListener('pointerover', over)
      document.documentElement.addEventListener('pointerleave', out)
      return () => {
        window.removeEventListener('pointermove', move)
        window.removeEventListener('pointerover', over)
        document.documentElement.removeEventListener('pointerleave', out)
      }
    })
  })

  const size = state.label
    ? 'size-24 border-lime bg-lime'
    : state.active
      ? 'size-14 border-transparent bg-white/25'
      : 'size-8 border-white'

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none invisible fixed top-0 left-0 z-100 size-0 ${state.label ? '' : 'mix-blend-difference'}`}
    >
      <div
        className={`absolute top-0 left-0 flex -translate-1/2 items-center justify-center rounded-full border text-xs font-extrabold text-ink uppercase transition-[width,height,background-color] duration-300 ${size}`}
      >
        {state.label}
      </div>
    </div>
  )
}
