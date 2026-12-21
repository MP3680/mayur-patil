import { BarChart3, Bot, Database, FileSpreadsheet, MapPin, Search, Sparkles, Workflow } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { about, profile, skillGroups } from "@/lib/portfolio-data"
import { Reveal } from "./motion"
import { Badge, Container, SectionHeading } from "./ui"

const skillIcons: Record<string, LucideIcon> = {
  analysis: Search,
  sql: Database,
  bi: BarChart3,
  transform: Workflow,
  excel: FileSpreadsheet,
  ai: Bot,
}

export function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="flex h-full flex-col gap-6 rounded-[20px] bg-ink p-8 text-ink-foreground">
            <div className="flex items-center gap-4">
              <span className="flex size-16 items-center justify-center rounded-2xl bg-primary font-mono text-2xl font-bold text-primary-foreground">
                {profile.initials}
              </span>
              <div className="flex flex-col gap-1">
                <p className="text-lg font-semibold">{profile.name}</p>
                <p className="text-sm opacity-70">{profile.currentRole}</p>
              </div>
            </div>
            <p className="flex items-center gap-2 text-sm opacity-70">
              <MapPin className="size-4" aria-hidden="true" />
              {profile.location}
            </p>
            <dl className="mt-auto flex flex-col divide-y divide-ink-foreground/10 border-t border-ink-foreground/10">
              {about.facts.map((f) => (
                <div key={f.label} className="flex flex-col gap-1 py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-accent">{f.label}</dt>
                  <dd className="text-sm font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <div className="flex flex-col gap-8 lg:col-span-7">
          <SectionHeading eyebrow="About me" title="Analytical by habit, business-minded by design." />
          <Reveal delay={0.1} className="flex flex-col gap-5">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="text-pretty leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.15}>
            <p className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-5 text-sm leading-relaxed">
              <Sparkles className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <span className="font-semibold">Career objective — </span>
                <span className="text-muted-foreground">
                  deliver measurable operational improvements and support strategic decisions as a Data Analyst / BI
                  Analyst in a growth-oriented organization.
                </span>
              </span>
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="border-y border-border bg-surface py-20 md:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Skills & tools"
          title="The toolkit behind the insights."
          description="Grouped by how I actually use them — from querying and cleaning to modelling and reporting."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = skillIcons[group.id] ?? Search
            return (
              <li key={group.id}>
                <Reveal delay={i * 0.05} className="h-full">
                  <div className="group flex h-full flex-col gap-5 rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-lg font-semibold">{group.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                    </div>
                    <ul className="mt-auto flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                      {group.skills.map((s) => (
                        <li key={s}>
                          <Badge>{s}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
