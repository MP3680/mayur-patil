"use client"

import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Download, Mail } from "lucide-react"
import { profile } from "@/lib/portfolio-data"
import { HeroBars, HeroChart } from "./charts"
import { Container, GithubIcon, LinkedinIcon, buttonClass } from "./ui"

const floatingBadges = [
  { label: "SQL", className: "-left-4 top-10 md:-left-10" },
  { label: "Power BI", className: "-right-3 top-24 md:-right-8" },
  { label: "Excel", className: "-left-2 bottom-24 md:-left-8" },
  { label: "Python", className: "-right-2 -bottom-4 md:right-10" },
]

const kpis = [
  { value: "20M+", label: "Records analysed" },
  { value: "10+", label: "Dashboards shipped" },
  { value: "30%", label: "Faster reporting" },
]

export function Hero() {
  const reduce = useReducedMotion()
  const fadeUp = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0" />
      <Container className="relative grid items-center gap-16 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col gap-8">
          <motion.div {...fadeUp(0)} className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              Open to Data Analyst / BI roles
            </span>
          </motion.div>

          <div className="flex flex-col gap-5">
            <motion.p {...fadeUp(0.05)} className="font-mono text-sm text-primary">
              {"Hi, I'm"} {profile.name}
            </motion.p>
            <motion.h1
              {...fadeUp(0.1)}
              className="text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            >
              I turn raw data into decisions people can{" "}
              <span className="text-primary">act on.</span>
            </motion.h1>
            <motion.p {...fadeUp(0.15)} className="flex flex-wrap gap-x-3 gap-y-1 text-sm font-medium text-muted-foreground">
              {profile.roles.map((role, i) => (
                <span key={role} className="flex items-center gap-3">
                  {i > 0 ? <span aria-hidden="true" className="size-1 rounded-full bg-accent" /> : null}
                  {role}
                </span>
              ))}
            </motion.p>
            <motion.p {...fadeUp(0.2)} className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
              {profile.intro}
            </motion.p>
          </div>

          <motion.div {...fadeUp(0.25)} className="flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className={buttonClass("primary")}>
              View My Projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href={profile.resume} download className={buttonClass("secondary")}>
              <Download className="size-4" aria-hidden="true" />
              Download Resume
            </a>
          </motion.div>

          <motion.ul {...fadeUp(0.3)} className="flex items-center gap-2" aria-label="Social links">
            {[
              { href: profile.linkedin, label: "LinkedIn", icon: <LinkedinIcon className="size-4" /> },
              { href: profile.github, label: "GitHub", icon: <GithubIcon className="size-4" /> },
              { href: `mailto:${profile.email}`, label: "Email", icon: <Mail className="size-4" aria-hidden="true" /> },
            ].map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={s.label}
                  className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="relative flex flex-col gap-5 rounded-[20px] border border-border bg-surface p-5 shadow-2xl shadow-primary/10 md:p-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <p className="text-xs font-medium text-muted-foreground">Analysis workspace</p>
                <p className="font-semibold">Performance trend overview</p>
              </div>
              <span className="rounded-full bg-muted px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                sample data
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {kpis.map((k) => (
                <div key={k.label} className="flex flex-col gap-1 rounded-xl border border-border bg-muted p-3">
                  <span className="font-mono text-lg font-bold text-foreground md:text-xl">{k.value}</span>
                  <span className="text-[11px] leading-tight text-muted-foreground">{k.label}</span>
                </div>
              ))}
            </div>

            <div className="h-44 w-full md:h-52">
              <HeroChart />
            </div>

            <div className="flex items-end justify-between gap-4 rounded-xl border border-border bg-muted p-3">
              <div className="flex flex-col gap-0.5">
                <p className="text-[11px] text-muted-foreground">Segment comparison</p>
                <p className="font-mono text-sm font-semibold">7 segments</p>
              </div>
              <div className="h-12 w-40">
                <HeroBars />
              </div>
            </div>
          </div>

          {floatingBadges.map((b, i) => (
            <motion.span
              key={b.label}
              aria-hidden="true"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: [0, -6, 0] }}
              transition={
                reduce
                  ? undefined
                  : {
                      opacity: { delay: 0.6 + i * 0.1, duration: 0.4 },
                      y: { delay: 0.6 + i * 0.1, duration: 4 + i, repeat: Infinity, ease: "easeInOut" },
                    }
              }
              className={`absolute ${b.className} rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-xs font-semibold text-foreground shadow-lg`}
            >
              <span className="mr-1.5 inline-block size-1.5 rounded-full bg-accent align-middle" />
              {b.label}
            </motion.span>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
