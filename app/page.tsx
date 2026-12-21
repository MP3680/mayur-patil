import { About, Skills } from "@/components/about-skills"
import { Contact, SiteFooter } from "@/components/contact"
import { EducationSection, ExperienceSection, Stats } from "@/components/experience-education"
import { Hero } from "@/components/hero"
import { ScrollProgress } from "@/components/motion"
import { Projects } from "@/components/projects"
import { SiteHeader } from "@/components/site-header"

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main>
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Projects />
        <ExperienceSection />
        <EducationSection />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
