import { useRef } from 'react'
import { FINE_POINTER, gsap, useGSAP } from '../lib/gsap'

/** Pulls its content toward the pointer. */
export default function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(FINE_POINTER, () => {
        const el = ref.current
        const inner = el.firstElementChild
        const x = gsap.quickTo(inner, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.4)' })
        const y = gsap.quickTo(inner, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.4)' })

        const move = (e) => {
          const box = el.getBoundingClientRect()
          x((e.clientX - box.left - box.width / 2) * strength)
          y((e.clientY - box.top - box.height / 2) * strength)
        }
        const leave = () => {
          x(0)
          y(0)
        }
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', leave)
        return () => {
          el.removeEventListener('pointermove', move)
          el.removeEventListener('pointerleave', leave)
        }
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={`inline-block ${className}`}>
      {children}
    </div>
  )
}
