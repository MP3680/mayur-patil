import type { Metadata, Viewport } from "next"
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

const description =
  "Mayur M Patil — Data Analyst specializing in Power BI dashboards, SQL, Advanced Excel, and MIS reporting. Turning large datasets into actionable business insights."

export const metadata: Metadata = {
  title: {
    default: "Mayur Patil — Data Analyst | Business Intelligence | Data Visualization",
    template: "%s — Mayur Patil",
  },
  description,
  keywords: ["Data Analyst", "Power BI", "SQL", "Excel", "Business Intelligence", "Mayur Patil", "Portfolio"],
  authors: [{ name: "Mayur M Patil" }],
  openGraph: {
    type: "website",
    title: "Mayur Patil — Data Analyst",
    description,
    siteName: "Mayur Patil Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mayur Patil — Data Analyst",
    description,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
  ],
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${geistMono.variable} bg-background antialiased`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange={false}>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
