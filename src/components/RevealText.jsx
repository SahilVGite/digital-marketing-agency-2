import { useRef } from 'react'
import { useApp } from '../lib/context'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'

/** Heading whose words rise out of a mask when scrolled into view. */
export default function RevealText({ as: Tag = 'h2', children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const { ready } = useApp()

  useGSAP(
    () => {
      if (!ready) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        SplitText.create(ref.current, {
          type: 'lines,words',
          mask: 'lines',
          linesClass: 'split-line',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 115,
              rotate: 4,
              duration: 1.1,
              ease: 'power4.out',
              stagger: 0.04,
              delay,
              scrollTrigger: { trigger: ref.current, start: 'top 88%' },
            }),
        })
      })
    },
    { dependencies: [ready], scope: ref },
  )

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
