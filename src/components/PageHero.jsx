import { useRef } from 'react'
import { useApp } from '../lib/context'
import { gsap, MOTION, useGSAP } from '../lib/gsap'
import RevealText from './RevealText'

/** Inner-page header: big title over a parallax image band. */
export default function PageHero({ eyebrow, title, text, image, alt = '' }) {
  const ref = useRef(null)
  const { ready } = useApp()

  useGSAP(
    () => {
      if (!ready) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.from('[data-intro]', { y: 40, autoAlpha: 0, duration: 1, stagger: 0.12, delay: 0.5 })
        gsap.fromTo(
          '[data-band]',
          { clipPath: 'inset(20% 30% 20% 30% round 200px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 40px)', duration: 1.6, delay: 0.3, ease: 'expo.inOut' },
        )
        gsap.fromTo(
          '[data-parallax]',
          { yPercent: -10 },
          { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '[data-band]', scrub: true } },
        )
      })
    },
    { dependencies: [ready], scope: ref },
  )

  return (
    <section ref={ref} className="pt-36 sm:pt-44">
      <div className="wrap">
        <p data-intro className="mb-6 text-sm font-bold tracking-[0.3em] text-lime uppercase">
          ✺ {eyebrow}
        </p>
        <RevealText as="h1" className="text-mega max-w-6xl font-extrabold" delay={0.35}>
          {title}
        </RevealText>
        <p data-intro className="mt-8 max-w-xl text-lg text-paper/70">
          {text}
        </p>
      </div>
      <div data-band className="mx-3 mt-16 h-[60vh] overflow-hidden rounded-[2.5rem]">
        <img data-parallax src={image} alt={alt} className="h-full w-full scale-125 object-cover" />
      </div>
    </section>
  )
}
