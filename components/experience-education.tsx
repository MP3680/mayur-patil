import { Award, Briefcase, GraduationCap } from "lucide-react"
import { certifications, education, experience, stats } from "@/lib/portfolio-data"
import { Counter, Reveal } from "./motion"
import { Badge, Container, SectionHeading } from "./ui"

export function Stats() {
  return (
    <section aria-label="Highlights" className="pb-4">
      <Container>
        <Reveal>
          <dl className="grid grid-cols-2 overflow-hidden rounded-[20px] border border-border bg-surface lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col gap-2 p-6 md:p-8 ${i % 2 === 1 ? "border-l border-border" : ""} ${i >= 2 ? "border-t border-border lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
              >
                <dt className="order-2 text-sm text-muted-foreground">{s.label}</dt>
                <dd className="order-1 font-mono text-4xl font-bold tracking-tight text-primary md:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  )
}

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 md:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading eyebrow="Experience" title="Where I've put data to work." />
        <ol className="relative flex flex-col gap-10 border-l border-border pl-8 md:pl-12">
          {experience.map((job, i) => (
            <li key={job.company} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[calc(2rem+9px)] top-1 flex size-[18px] items-center justify-center rounded-full border-2 border-primary bg-background md:-left-[calc(3rem+9px)]"
              >
                <span className="size-1.5 rounded-full bg-primary" />
              </span>
              <Reveal delay={i * 0.08}>
                <article className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-6 md:p-8">
                  <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                    <div className="flex flex-col gap-1">
                      <h3 className="flex items-center gap-2 text-xl font-semibold">
                        <Briefcase className="size-5 text-primary" aria-hidden="true" />
                        {job.role}
                      </h3>
                      <p className="font-medium text-muted-foreground">
                        {job.company} <span className="text-muted-foreground/70">· {job.type}</span>
                      </p>
                    </div>
                    <p className="font-mono text-sm text-primary">{job.period}</p>
                  </div>
                  <ul className="flex flex-col gap-2.5">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                    {job.tools.map((t) => (
                      <li key={t}>
                        <Badge>{t}</Badge>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

export function EducationSection() {
  return (
    <section id="education" className="border-y border-border bg-surface py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow="Education" title="Grounded in data science." />
          <ul className="flex flex-col gap-4">
            {education.map((e, i) => (
              <li key={e.degree}>
                <Reveal delay={i * 0.08}>
                  <div className="flex gap-4 rounded-2xl border border-border bg-background p-6">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <GraduationCap className="size-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-semibold">{e.degree}</h3>
                      <p className="text-sm text-muted-foreground">{e.institution}</p>
                      <p className="flex items-center gap-2 pt-1 font-mono text-xs text-primary">
                        {e.period}
                        <span className="rounded-full bg-muted px-2 py-0.5 text-muted-foreground">{e.status}</span>
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow="Certifications" title="Verified learning." />
          <ul className="grid gap-4 sm:grid-cols-2">
            {certifications.map((c, i) => (
              <li key={c.title}>
                <Reveal delay={i * 0.05} className="h-full">
                  <div className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-background p-5 transition-colors hover:border-primary/50">
                    <Award className="size-5 text-accent" aria-hidden="true" />
                    <h3 className="font-semibold leading-snug">{c.title}</h3>
                    <p className="mt-auto text-sm text-muted-foreground">{c.issuer}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
