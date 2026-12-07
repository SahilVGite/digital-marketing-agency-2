import { useRef } from 'react'
import { gsap, MOTION, useGSAP } from '../lib/gsap'

export default function Counter({ value, prefix = '', suffix = '', decimals = 0 }) {
  const ref = useRef(null)
  const format = (n) => `${prefix}${n.toFixed(decimals)}${suffix}`

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      const state = { n: 0 }
      const render = () => {
        ref.current.textContent = format(state.n)
      }
      render()
      gsap.to(state, {
        n: value,
        duration: 2,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 90%' },
        onUpdate: render,
      })
    })
  })

  return <span ref={ref}>{format(value)}</span>
}
