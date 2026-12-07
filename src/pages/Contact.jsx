import Marquee from '../components/Marquee'
import Reveal from '../components/Reveal'
import RevealText from '../components/RevealText'
import { brand } from '../data/content'
import ContactForm from '../sections/contact/ContactForm'
import Offices from '../sections/contact/Offices'
import Timeline from '../sections/contact/Timeline'
import Values from '../sections/contact/Values'

export default function Contact() {
  return (
    <>
      <section className="wrap grid gap-14 pt-36 pb-24 sm:pt-44 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="mb-6 text-sm font-bold tracking-[0.3em] text-lime uppercase">✺ Contact</p>
          <RevealText as="h1" className="text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] font-extrabold tracking-tight" delay={0.3}>
            Let’s make some noise.
          </RevealText>
          <Reveal className="mt-8">
            <p className="max-w-md text-lg text-paper/70">
              Three quick steps. A strategist, not a sales bot, replies within two working days.
            </p>
            <a href={`mailto:${brand.email}`} className="mt-8 block font-display text-2xl font-bold text-lime hover:underline">
              {brand.email}
            </a>
            <p className="mt-1 text-paper/60">{brand.phone}</p>
            <img src="/images/high-five.webp" alt="Two colleagues celebrating at a desk" className="mt-10 hidden h-72 w-full max-w-md -rotate-3 rounded-[2rem] object-cover lg:block" />
          </Reveal>
        </div>
        <Reveal>
          <ContactForm />
        </Reveal>
      </section>

      <Offices />
      <Values />
      <Marquee
        items={['Say hello', 'Start a project', 'Join the team']}
        className="bg-lime py-6 font-display text-4xl font-extrabold text-ink uppercase"
      />
      <Timeline />
    </>
  )
}
