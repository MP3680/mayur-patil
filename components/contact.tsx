"use client"

import { ArrowUp, CircleAlert, CircleCheck, LoaderCircle, Mail, MapPin, Phone, Send } from "lucide-react"
import { useActionState } from "react"
import { sendContactMessage, type ContactState } from "@/app/actions/contact"
import { navLinks, profile } from "@/lib/portfolio-data"
import { Reveal } from "./motion"
import { Container, GithubIcon, LinkedinIcon, SectionHeading, buttonClass, cn } from "./ui"

const initialState: ContactState = { status: "idle" }

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-60 aria-[invalid=true]:border-red-500"

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-xs text-red-500">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function Contact() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState)
  const fe = state.fieldErrors ?? {}
  const aria = (name: keyof typeof fe) => ({
    "aria-invalid": fe[name] ? true : undefined,
    "aria-describedby": fe[name] ? `${name}-error` : undefined,
  })

  const channels = [
    { icon: <Mail className="size-5" aria-hidden="true" />, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: <LinkedinIcon />, label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin },
    { icon: <GithubIcon />, label: "GitHub", value: profile.githubLabel, href: profile.github },
    { icon: <Phone className="size-5" aria-hidden="true" />, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: <MapPin className="size-5" aria-hidden="true" />, label: "Location", value: profile.location },
  ]

  return (
    <section id="contact" className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <SectionHeading
            eyebrow="Contact"
            title="Have data that needs a story? Let's talk."
            description="I'm open to Data Analyst and BI Analyst roles, and happy to chat about dashboards, reporting, or analytics projects."
          />
          <ul className="flex flex-col gap-3">
            {channels.map((c) => {
              const inner = (
                <>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">{c.icon}</span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-xs text-muted-foreground">{c.label}</span>
                    <span className="truncate text-sm font-medium">{c.value}</span>
                  </span>
                </>
              )
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="flex items-center gap-4 rounded-xl border border-border bg-surface p-3 transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 rounded-xl border border-border bg-surface p-3">{inner}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        <Reveal className="lg:col-span-7">
          <form
            action={formAction}
            noValidate
            className="flex flex-col gap-5 rounded-[20px] border border-border bg-surface p-6 md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Full name" error={fe.name}>
                <input id="name" name="name" autoComplete="name" required maxLength={100} placeholder="Your name" disabled={pending} className={inputClass} {...aria("name")} />
              </Field>
              <Field id="email" label="Email address" error={fe.email}>
                <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} placeholder="you@company.com" disabled={pending} className={inputClass} {...aria("email")} />
              </Field>
            </div>
            <Field id="subject" label="Subject" error={fe.subject}>
              <input id="subject" name="subject" required maxLength={150} placeholder="Data Analyst opportunity" disabled={pending} className={inputClass} {...aria("subject")} />
            </Field>
            <Field id="message" label="Message" error={fe.message}>
              <textarea id="message" name="message" required rows={6} maxLength={5000} placeholder="Tell me a little about the role or project..." disabled={pending} className={cn(inputClass, "resize-y")} {...aria("message")} />
            </Field>
            <div aria-hidden="true" className="hidden">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" tabIndex={-1} autoComplete="off" />
            </div>

            <div aria-live="polite">
              {state.status === "success" ? (
                <p className="flex items-start gap-2 rounded-lg border border-accent/40 bg-accent/10 p-3 text-sm">
                  <CircleCheck className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  {state.message}
                </p>
              ) : null}
              {state.status === "error" ? (
                <p className="flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm">
                  <CircleAlert className="mt-0.5 size-4 shrink-0 text-red-500" aria-hidden="true" />
                  <span>
                    {state.message}{" "}
                    {!state.fieldErrors ? (
                      <a href={`mailto:${profile.email}`} className="font-semibold text-primary underline underline-offset-4">
                        {profile.email}
                      </a>
                    ) : null}
                  </span>
                </p>
              ) : null}
            </div>

            <button type="submit" disabled={pending} className={buttonClass("primary", "w-full sm:w-auto sm:self-start")}>
              {pending ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
              {pending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </Reveal>
      </Container>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="flex flex-col gap-10 py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary font-mono text-sm font-bold text-primary-foreground">
                {profile.initials}
              </span>
              <span className="font-semibold">{profile.name}</span>
            </p>
            <p className="text-sm text-muted-foreground">{profile.roles.join(" · ")}</p>
            <a href={`mailto:${profile.email}`} className="text-sm text-primary hover:underline">
              {profile.email}
            </a>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-4">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col-reverse items-start justify-between gap-6 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            {"© 2026 "}
            {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={buttonClass("ghost", "p-2.5")}>
              <LinkedinIcon className="size-4" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={buttonClass("ghost", "p-2.5")}>
              <GithubIcon className="size-4" />
            </a>
            <a href="#home" className={buttonClass("secondary", "px-3 py-2 text-xs")}>
              <ArrowUp className="size-4" aria-hidden="true" />
              Back to top
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
