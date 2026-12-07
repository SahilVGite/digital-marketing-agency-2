import { brand, nav, services, socials } from '../data/content'
import { scrollToTarget } from '../lib/scroll'
import Magnetic from './Magnetic'
import TLink from './TLink'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink pt-20">
      <div className="wrap grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="max-w-xs font-display text-2xl font-bold">Marketing that moves numbers, and people.</p>
          <a href={`mailto:${brand.email}`} className="mt-4 inline-block text-lime underline-offset-4 hover:underline">
            {brand.email}
          </a>
          <p className="text-paper/60">{brand.phone}</p>
        </div>

        <FooterList title="Explore">
          {nav.map((item) => (
            <TLink key={item.to} to={item.to} className="hover:text-lime">
              {item.label}
            </TLink>
          ))}
        </FooterList>

        <FooterList title="Services">
          {services.map((s) => (
            <TLink key={s.id} to={`/services#${s.id}`} className="hover:text-lime">
              {s.title}
            </TLink>
          ))}
        </FooterList>

        <FooterList title="Follow">
          {socials.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </FooterList>
      </div>

      <p
        aria-hidden="true"
        className="mt-16 flex justify-center font-display text-[19vw] leading-[0.9] font-extrabold tracking-tighter select-none"
      >
        {brand.name.split('').map((letter, i) => (
          <span
            key={i}
            className="inline-block transition-[translate,color] duration-300 hover:-translate-y-[0.08em] hover:text-lime"
          >
            {letter}
          </span>
        ))}
      </p>

      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-paper/50">
        <p>
          © {year} {brand.name}. All rights reserved.
        </p>
        <Magnetic>
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="rounded-full border border-white/20 px-5 py-3 text-paper"
          >
            Back to top ↑
          </button>
        </Magnetic>
      </div>
    </footer>
  )
}

function FooterList({ title, children }) {
  return (
    <div>
      <h2 className="mb-4 font-sans text-xs font-bold tracking-widest text-paper/40 uppercase">{title}</h2>
      <div className="flex flex-col items-start gap-2">{children}</div>
    </div>
  )
}
