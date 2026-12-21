"use client"

import { ArrowUpRight, CheckCircle2, X } from "lucide-react"
import { useRef, useState } from "react"
import { profile, projects, type Project } from "@/lib/portfolio-data"
import { ProjectPreview } from "./charts"
import { Reveal } from "./motion"
import { Badge, Container, GithubIcon, SectionHeading, buttonClass } from "./ui"

function PreviewFrame({ project }: { project: Project }) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-muted">
      <div className="flex h-full flex-col gap-3 p-4 transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none">
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
            <span className="size-2 rounded-full bg-border" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{project.domain}</span>
        </div>
        <div className="grid grid-cols-3 gap-2" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col gap-1.5 rounded-md bg-surface p-2">
              <span className="h-1.5 w-1/2 rounded-full bg-border" />
              <span className={`h-2.5 rounded-full ${i === 0 ? "w-3/4 bg-primary" : i === 1 ? "w-2/3 bg-accent" : "w-1/2 bg-foreground/40"}`} />
            </div>
          ))}
        </div>
        <div className="min-h-0 flex-1" aria-hidden="true">
          <ProjectPreview kind={project.preview} id={project.slug} />
        </div>
      </div>
    </div>
  )
}

export function Projects() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState<Project | null>(null)

  const openProject = (p: Project) => {
    setActive(p)
    dialogRef.current?.showModal()
  }
  const close = () => dialogRef.current?.close()

  return (
    <section id="projects" className="py-20 md:py-28">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured projects"
            title="Analysis that answered real questions."
            description="Each case study covers the business problem, my approach, and what the data revealed."
          />
          <a href={profile.github} target="_blank" rel="noreferrer" className={buttonClass("secondary", "shrink-0")}>
            <GithubIcon className="size-4" />
            All work on GitHub
          </a>
        </div>

        <ul className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <article className="group flex h-full flex-col gap-6 rounded-2xl border border-border bg-surface p-4 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 md:p-5">
                  <PreviewFrame project={p} />
                  <div className="flex flex-1 flex-col gap-4 px-1">
                    <h3 className="text-balance text-xl font-semibold">{p.title}</h3>
                    <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                    {p.impact ? (
                      <p className="flex items-start gap-2 text-sm font-medium text-foreground">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                        {p.impact}
                      </p>
                    ) : null}
                    <ul className="flex flex-wrap gap-2" aria-label="Tools used">
                      {p.tools.map((t) => (
                        <li key={t}>
                          <Badge>{t}</Badge>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-col gap-3 pt-2 sm:flex-row">
                      <button type="button" onClick={() => openProject(p)} className={buttonClass("primary", "flex-1")}>
                        View Case Study
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </button>
                      <a href={profile.github} target="_blank" rel="noreferrer" className={buttonClass("secondary", "flex-1")}>
                        <GithubIcon className="size-4" />
                        GitHub
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>

      <dialog
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
        className="project-dialog m-auto max-h-[88vh] w-[min(760px,calc(100%-2rem))] overflow-y-auto rounded-[20px] border border-border bg-surface p-0 text-foreground"
      >
        {active ? (
          <div className="flex flex-col gap-6 p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-2">
                <p className="font-mono text-xs uppercase tracking-widest text-primary">{active.domain}</p>
                <h3 id="project-dialog-title" className="text-balance text-2xl font-bold">
                  {active.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close case study"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border hover:bg-muted"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <PreviewFrame project={active} />
            <div className="flex flex-col gap-2">
              <h4 className="font-semibold">Business problem</h4>
              <p className="leading-relaxed text-muted-foreground">{active.problem}</p>
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="font-semibold">Methodology</h4>
              <ol className="flex list-decimal flex-col gap-2 pl-5 leading-relaxed text-muted-foreground">
                {active.approach.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ol>
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="font-semibold">Key findings</h4>
              <ul className="flex flex-col gap-2">
                {active.findings.map((f) => (
                  <li key={f} className="flex items-start gap-2 leading-relaxed text-muted-foreground">
                    <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            {active.impact ? (
              <div className="rounded-xl border border-primary/30 bg-primary/10 p-4">
                <p className="text-sm font-semibold">Business impact</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{active.impact}</p>
              </div>
            ) : null}
            <ul className="flex flex-wrap gap-2" aria-label="Tools used">
              {active.tools.map((t) => (
                <li key={t}>
                  <Badge>{t}</Badge>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground">
              Preview charts use illustrative sample data; underlying client data is confidential.
            </p>
          </div>
        ) : null}
      </dialog>
    </section>
  )
}
