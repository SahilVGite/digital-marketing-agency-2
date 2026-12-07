import { useEffect, useRef } from 'react'

const GAP = 34
const RADIUS = 160

/** Canvas dot grid that swells and parts around the pointer. */
export default function DotField({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: -999, y: -999 }
    let width = 0
    let height = 0
    let frame = 0
    let visible = true

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (let x = GAP / 2; x < width; x += GAP) {
        for (let y = GAP / 2; y < height; y += GAP) {
          const dx = x - pointer.x
          const dy = y - pointer.y
          const dist = Math.hypot(dx, dy)
          const force = Math.max(0, 1 - dist / RADIUS)
          ctx.beginPath()
          ctx.arc(x + (dx / (dist || 1)) * force * 18, y + (dy / (dist || 1)) * force * 18, 1.2 + force * 2.8, 0, Math.PI * 2)
          ctx.fillStyle = force > 0 ? `rgba(212,255,63,${0.25 + force * 0.75})` : 'rgba(243,239,230,0.16)'
          ctx.fill()
        }
      }
    }

    // only redraw when something changed
    const schedule = () => {
      if (!frame && visible) {
        frame = requestAnimationFrame(() => {
          frame = 0
          draw()
        })
      }
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2)
      width = canvas.offsetWidth
      height = canvas.offsetHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      draw()
    }

    const move = (e) => {
      const box = canvas.getBoundingClientRect()
      pointer.x = e.clientX - box.left
      pointer.y = e.clientY - box.top
      schedule()
    }

    const sizes = new ResizeObserver(resize)
    sizes.observe(canvas)
    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    sight.observe(canvas)
    if (!still) window.addEventListener('pointermove', move)

    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      sight.disconnect()
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={`h-full w-full ${className}`} />
}
