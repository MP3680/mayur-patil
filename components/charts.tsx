"use client"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Line,
  LineChart,
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  XAxis,
} from "recharts"
import type { PreviewKind } from "@/lib/portfolio-data"

// Illustrative sample series used purely for visual previews.
const trend = [
  { m: "Jan", a: 32, b: 24 },
  { m: "Feb", a: 41, b: 28 },
  { m: "Mar", a: 38, b: 34 },
  { m: "Apr", a: 52, b: 37 },
  { m: "May", a: 49, b: 45 },
  { m: "Jun", a: 63, b: 48 },
  { m: "Jul", a: 71, b: 55 },
  { m: "Aug", a: 68, b: 61 },
]

const wards = [
  { w: "W1", v: 62 },
  { w: "W2", v: 48 },
  { w: "W3", v: 74 },
  { w: "W4", v: 55 },
  { w: "W5", v: 81 },
  { w: "W6", v: 43 },
  { w: "W7", v: 66 },
]

const radial = [
  { name: "Reach", value: 82, fill: "var(--primary)" },
  { name: "Engagement", value: 64, fill: "var(--accent)" },
]

export function HeroChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={trend} margin={{ top: 8, right: 4, left: 4, bottom: 0 }}>
        <defs>
          <linearGradient id="hero-a" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.45} />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
        <Area type="monotone" dataKey="b" stroke="var(--accent)" strokeWidth={2} strokeDasharray="4 4" fill="none" isAnimationActive />
        <Area type="monotone" dataKey="a" stroke="var(--primary)" strokeWidth={2.5} fill="url(#hero-a)" isAnimationActive />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function HeroBars() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={wards} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
        <Bar dataKey="v" fill="var(--accent)" radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function ProjectPreview({ kind, id }: { kind: PreviewKind; id: string }) {
  if (kind === "bar") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={wards} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
          <XAxis dataKey="w" tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} />
          <Bar dataKey="v" fill="var(--primary)" radius={[4, 4, 0, 0]} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
    )
  }
  if (kind === "line") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={trend} margin={{ top: 12, right: 12, left: 12, bottom: 0 }}>
          <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} />
          <Line type="monotone" dataKey="a" stroke="var(--primary)" strokeWidth={2.5} dot={false} isAnimationActive={false} />
          <Line type="monotone" dataKey="b" stroke="var(--accent)" strokeWidth={2} dot={{ r: 2.5 }} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    )
  }
  if (kind === "radial") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart data={radial} innerRadius="45%" outerRadius="95%" startAngle={90} endAngle={-270} barSize={12}>
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
          <RadialBar dataKey="value" background={{ fill: "var(--muted)" }} cornerRadius={8} isAnimationActive={false} />
        </RadialBarChart>
      </ResponsiveContainer>
    )
  }
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={trend} margin={{ top: 12, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={`p-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.5} />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="a" stroke="var(--accent)" strokeWidth={2.5} fill={`url(#p-${id})`} isAnimationActive={false} />
        <Area type="monotone" dataKey="b" stroke="var(--primary)" strokeWidth={2} fill="none" isAnimationActive={false} />
      </AreaChart>
    </ResponsiveContainer>
  )
}
