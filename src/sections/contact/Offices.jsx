import { useEffect, useState } from 'react'
import Reveal from '../../components/Reveal'
import { offices } from '../../data/content'

const read = (date, timeZone, options) => new Intl.DateTimeFormat('en-GB', { timeZone, ...options }).format(date)

/** Live local time in each studio city. */
export default function Offices() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="wrap pb-10">
      <Reveal stagger={0.12} className="grid gap-5 md:grid-cols-3">
        {offices.map((o) => {
          const hour = Number(read(now, o.zone, { hour: 'numeric', hourCycle: 'h23' }))
          const weekend = ['Sat', 'Sun'].includes(read(now, o.zone, { weekday: 'short' }))
          const open = !weekend && hour >= 9 && hour < 18
          return (
            <div key={o.city} className="group rounded-[2rem] border border-white/10 p-8 transition-colors duration-500 hover:bg-violet">
              <p className="flex items-center justify-between font-bold">
                {o.city}
                <span className="flex items-center gap-2 text-sm opacity-70">
                  <span className={`size-2 rounded-full ${open ? 'animate-pulse bg-lime' : 'bg-coral'}`} />
                  {open ? 'Open now' : 'Closed'}
                </span>
              </p>
              <p className="mt-6 font-display text-5xl font-extrabold tabular-nums">
                {read(now, o.zone, { hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' })}
              </p>
            </div>
          )
        })}
      </Reveal>
    </section>
  )
}
