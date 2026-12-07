import CTA from '../components/CTA'
import Marquee from '../components/Marquee'
import { projects } from '../data/content'
import FeaturedWork from '../sections/home/FeaturedWork'
import GoalExplorer from '../sections/home/GoalExplorer'
import Hero from '../sections/home/Hero'
import Manifesto from '../sections/home/Manifesto'
import Process from '../sections/home/Process'
import ServicesRail from '../sections/home/ServicesRail'
import Showreel from '../sections/home/Showreel'
import Stats from '../sections/home/Stats'
import Testimonials from '../sections/home/Testimonials'

export default function Home() {
  return (
    <>
      <Hero />
      <div className="relative z-10 -my-4 -rotate-2 scale-105">
        <Marquee
          items={['SEO', 'Paid media', 'Social', 'Brand', 'Web', 'Email']}
          className="bg-lime py-5 font-display text-3xl font-extrabold text-ink uppercase"
        />
      </div>
      <Manifesto />
      <ServicesRail />
      <Showreel />
      <Stats />
      <GoalExplorer />
      <FeaturedWork />
      <Process />
      <Marquee
        reverse
        items={projects.map((p) => p.client)}
        className="text-outline border-y border-white/10 py-8 font-display text-5xl font-extrabold [--stroke:rgb(243_239_230/0.5)]"
      />
      <Testimonials />
      <CTA />
    </>
  )
}
