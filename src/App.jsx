import { useRef } from 'react'
import { gsap, useGSAP } from './lib/gsap'

function App() {
  const container = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-animate]', {
          y: 40,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
        })
      })
    },
    { scope: container },
  )

  return (
    <main
      ref={container}
      className="flex min-h-svh flex-col items-center justify-center gap-4 bg-slate-950 px-6 text-center text-white"
    >
      <h1 data-animate className="text-4xl font-bold sm:text-6xl">
        Digital Marketing Agency
      </h1>
      <p data-animate className="text-lg text-slate-400">
        React, Tailwind CSS and GSAP are ready.
      </p>
    </main>
  )
}

export default App
