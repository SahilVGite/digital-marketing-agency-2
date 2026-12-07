import { useRef } from 'react'
import { FINE_POINTER, gsap, useGSAP } from '../lib/gsap'

/** 3D tilt toward the pointer, with a soft glare. */
export default function Tilt({ children, className = '', max = 8 }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(FINE_POINTER, () => {
        const el = ref.current
        gsap.set(el, { transformPerspective: 900 })
        const rx = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3' })
        const ry = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3' })

        const move = (e) => {
          const box = el.getBoundingClientRect()
          const px = (e.clientX - box.left) / box.width
          const py = (e.clientY - box.top) / box.height
          rx((0.5 - py) * max)
          ry((px - 0.5) * max)
          el.style.setProperty('--gx', `${px * 100}%`)
          el.style.setProperty('--gy', `${py * 100}%`)
        }
        const leave = () => {
          rx(0)
          ry(0)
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
    <div ref={ref} className={`group/tilt relative ${className}`}>
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(circle_at_var(--gx,50%)_var(--gy,50%),rgb(255_255_255/0.18),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
      />
    </div>
  )
}
