import Counter from '../../components/Counter'
import Reveal from '../../components/Reveal'
import { stats } from '../../data/content'

export default function Stats() {
  return (
    <section className="wrap py-28">
      <Reveal stagger={0.12} className="grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="group bg-ink p-8 transition-colors duration-500 hover:bg-lime hover:text-ink">
            <p className="font-display text-6xl font-extrabold tabular-nums lg:text-7xl">
              <Counter {...s} />
            </p>
            <p className="mt-3 text-sm font-semibold opacity-60">{s.label}</p>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
