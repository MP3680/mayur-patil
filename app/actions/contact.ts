"use server"

import { Resend } from "resend"
import { z } from "zod"

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100, "Name is too long."),
  email: z.email("Please enter a valid email address.").max(200),
  subject: z.string().trim().min(3, "Please add a short subject.").max(150, "Subject is too long."),
  message: z.string().trim().min(10, "Message should be at least 10 characters.").max(5000, "Message is too long."),
})

type Field = keyof z.infer<typeof contactSchema>

export type ContactState = {
  status: "idle" | "success" | "error"
  message?: string
  fieldErrors?: Partial<Record<Field, string>>
}

export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real users never fill this hidden field.
  if (formData.get("company")) return { status: "idle" }

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: String(formData.get("email") ?? "").trim(),
    subject: formData.get("subject"),
    message: formData.get("message"),
  })

  if (!parsed.success) {
    const fieldErrors: Partial<Record<Field, string>> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as Field | undefined
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message
    }
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors }
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return {
      status: "error",
      message: "The contact form isn't connected to an email service yet. Please email me directly instead.",
    }
  }

  const { name, email, subject, message } = parsed.data
  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>",
    to: process.env.CONTACT_TO_EMAIL ?? "Patilmayur26661@gmail.com",
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    text: `From: ${name} <${email}>\n\n${message}`,
  })

  if (error) {
    return { status: "error", message: "Your message couldn't be sent. Please try again or email me directly." }
  }
  return { status: "success", message: "Thanks — your message has been sent. I'll get back to you soon." }
}
