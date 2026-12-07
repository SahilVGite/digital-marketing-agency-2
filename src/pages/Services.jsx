import CTA from '../components/CTA'
import Marquee from '../components/Marquee'
import PageHero from '../components/PageHero'
import Calculator from '../sections/services/Calculator'
import Faq from '../sections/services/Faq'
import Pricing from '../sections/services/Pricing'
import Showcase from '../sections/services/Showcase'

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything it takes to be heard."
        text="Five disciplines, one team and one scoreboard. Start where it hurts most and add the rest when it pays."
        image="/images/open-office.webp"
        alt="The studio floor"
      />
      <Showcase />
      <Marquee
        items={['Research', 'Strategy', 'Creative', 'Launch', 'Measure', 'Scale']}
        className="bg-coral py-5 font-display text-3xl font-extrabold text-ink uppercase"
      />
      <Calculator />
      <Pricing />
      <Faq />
      <CTA title={['Not sure where', 'to start?']} />
    </>
  )
}
