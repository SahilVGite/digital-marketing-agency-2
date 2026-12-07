import { useRef } from 'react'
import { gsap, MOTION, useGSAP } from '../lib/gsap'

/** Fades content up on scroll. With `stagger`, animates each direct child. */
export default function Reveal({ children, className = '', stagger = 0, y = 60 }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.from(stagger ? ref.current.children : ref.current, {
          y,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          stagger,
          scrollTrigger: { trigger: ref.current, start: 'top 88%' },
        })
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
