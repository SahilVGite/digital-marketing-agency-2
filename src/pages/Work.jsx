import CTA from '../components/CTA'
import PageHero from '../components/PageHero'
import BeforeAfter from '../sections/work/BeforeAfter'
import Gallery from '../sections/work/Gallery'
import ProjectGrid from '../sections/work/ProjectGrid'

export default function Work() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Campaigns that earned their keep."
        text="A selection of launches, rebuilds and growth runs. Open any project for the problem, the move and the result."
        image="/images/team-laptops.webp"
        alt="Team working together"
      />
      <ProjectGrid />
      <BeforeAfter />
      <Gallery />
      <CTA title={['Your brand', 'next?']} />
    </>
  )
}
