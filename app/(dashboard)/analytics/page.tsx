"use client"

import { useAppState } from "@/lib/store"
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
} from "recharts"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  Shield,
  AlertTriangle,
  Zap,
  Target,
  ArrowUpRight,
} from "lucide-react"

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number; color: string; dataKey: string }>
  label?: string
}) {
  if (!active || !payload) return null
  return (
    <div className="glass-card rounded-xl px-4 py-3">
      <p className="mb-1 text-xs font-medium text-foreground">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} className="text-xs" style={{ color: entry.color }}>
          {entry.dataKey}: {entry.value}%
        </p>
      ))}
    </div>
  )
}

function StrengthsWeaknesses({
  coding,
  aptitude,
  communication,
}: {
  coding: number
  aptitude: number
  communication: number
}) {
  const areas = [
    { name: "Coding", score: coding },
    { name: "Aptitude", score: aptitude },
    { name: "Communication", score: communication },
  ]
  const strengths = areas.filter((a) => a.score >= 65).sort((a, b) => b.score - a.score)
  const weaknesses = areas.filter((a) => a.score < 65).sort((a, b) => a.score - b.score)

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="glass-card rounded-2xl p-5">
        <div className="mb-4 flex items-center gap-2">
          <Shield className="size-5 text-success" />
          <h3 className="text-sm font-semibold text-foreground">Strengths</h3>
        </div>
        <div className="flex flex-col gap-3">
          {strengths.length === 0 ? (
            <p className="text-xs text-muted-foreground">Keep improving to unlock strengths!</p>
          ) : (
            strengths.map((s) => (
              <div key={s.name} className="flex items-center justify-between rounded-xl border border-success/20 bg-success/5 p-3">
                <span className="text-sm font-medium text-success">{s.name}</span>
                <Badge className="border-none bg-success/15 text-success">{s.score}%</Badge>
              </div>
            ))
          )}
        </div>
      </div>
      <div className="glass-card rounded-2xl p-5">
        <div className="mb-4 flex items-center gap-2">
          <AlertTriangle className="size-5 text-warning" />
          <h3 className="text-sm font-semibold text-foreground">Areas to Improve</h3>
        </div>
        <div className="flex flex-col gap-3">
          {weaknesses.length === 0 ? (
            <p className="text-xs text-muted-foreground">All skills are performing well!</p>
          ) : (
            weaknesses.map((w) => (
              <div key={w.name} className="flex items-center justify-between rounded-xl border border-warning/20 bg-warning/5 p-3">
                <span className="text-sm font-medium text-warning">{w.name}</span>
                <Badge className="border-none bg-warning/15 text-warning">{w.score}%</Badge>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

function HeatmapGrid({ data }: { data: Array<{ coding: number; aptitude: number; communication: number }> }) {
  const lastWeeks = data.slice(-7)
  const categories = ["coding", "aptitude", "communication"] as const

  const getHeatColor = (val: number) => {
    if (val >= 80) return "bg-success/60"
    if (val >= 65) return "bg-success/30"
    if (val >= 50) return "bg-chart-3/30"
    if (val >= 35) return "bg-warning/30"
    return "bg-destructive/20"
  }

  return (
    <div className="glass-card rounded-2xl p-5">
      <h3 className="mb-4 text-sm font-semibold text-foreground">Weekly Improvement Heatmap</h3>
      <div className="overflow-x-auto">
        <div className="grid min-w-[400px] gap-1" style={{ gridTemplateColumns: `100px repeat(${lastWeeks.length}, 1fr)` }}>
          <div />
          {lastWeeks.map((_, i) => (
            <div key={i} className="text-center text-[10px] font-medium text-muted-foreground">
              W{i + 1}
            </div>
          ))}
          {categories.map((cat) => (
            <>
              <div key={`label-${cat}`} className="flex items-center text-xs font-medium capitalize text-muted-foreground">
                {cat}
              </div>
              {lastWeeks.map((week, wIdx) => (
                <div
                  key={`${cat}-${wIdx}`}
                  className={`flex items-center justify-center rounded-md py-2 text-[10px] font-bold text-foreground ${getHeatColor(week[cat])}`}
                >
                  {week[cat]}
                </div>
              ))}
            </>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-end gap-2">
        <span className="text-[10px] text-muted-foreground">Low</span>
        <div className="flex gap-1">
          {["bg-destructive/20", "bg-warning/30", "bg-chart-3/30", "bg-success/30", "bg-success/60"].map((c) => (
            <div key={c} className={`size-3 rounded-sm ${c}`} />
          ))}
        </div>
        <span className="text-[10px] text-muted-foreground">High</span>
      </div>
    </div>
  )
}

export default function AnalyticsPage() {
  const { codingScore, aptitudeScore, communicationScore, attemptHistory, overallReadiness } = useAppState()

  const radarData = [
    { subject: "Coding", value: codingScore, fullMark: 100 },
    { subject: "Aptitude", value: aptitudeScore, fullMark: 100 },
    { subject: "Communication", value: communicationScore, fullMark: 100 },
    { subject: "Problem Solving", value: Math.round((codingScore + aptitudeScore) / 2), fullMark: 100 },
    { subject: "Interview Ready", value: Math.round((communicationScore + aptitudeScore) / 2), fullMark: 100 },
  ]

  const lastAttempts = attemptHistory.slice(-5)

  const projectedImprovement = Math.min(100, overallReadiness + 18)

  const recommendations = [
    {
      priority: "High",
      text:
        communicationScore <= codingScore && communicationScore <= aptitudeScore
          ? "Focus on communication practice to boost overall readiness."
          : codingScore <= aptitudeScore
            ? "Dedicate more time to coding challenges and problem-solving."
            : "Strengthen aptitude skills with timed practice sessions.",
      color: "text-destructive border-destructive/20 bg-destructive/5",
    },
    {
      priority: "Medium",
      text: "Take at least 2 full-length mock tests this week.",
      color: "text-warning border-warning/20 bg-warning/5",
    },
    {
      priority: "Low",
      text: "Review and document learnings from completed attempts.",
      color: "text-muted-foreground border-border bg-secondary/50",
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Performance Analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Deep insights into your placement readiness journey
        </p>
      </div>

      {/* Radar Chart */}
      <div className="glass-card rounded-2xl p-5">
        <h3 className="mb-4 text-sm font-semibold text-foreground">Skill Radar</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="oklch(0.28 0.01 260)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "oklch(0.65 0.01 260)", fontSize: 11 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: "oklch(0.5 0.01 260)", fontSize: 10 }} />
              <Radar
                name="Current"
                dataKey="value"
                stroke="oklch(0.65 0.2 250)"
                fill="oklch(0.65 0.2 250)"
                fillOpacity={0.2}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar + Area charts */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="glass-card rounded-2xl p-5">
          <h3 className="mb-4 text-sm font-semibold text-foreground">Last 5 Attempts</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={lastAttempts}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.28 0.01 260)" />
                <XAxis dataKey="date" tick={{ fill: "oklch(0.65 0.01 260)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "oklch(0.65 0.01 260)", fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="coding" fill="oklch(0.65 0.2 250)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="aptitude" fill="oklch(0.55 0.18 170)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="communication" fill="oklch(0.7 0.18 80)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <h3 className="mb-4 text-sm font-semibold text-foreground">Growth Trend</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attemptHistory}>
                <defs>
                  <linearGradient id="overallGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.65 0.2 250)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="oklch(0.65 0.2 250)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.28 0.01 260)" />
                <XAxis dataKey="date" tick={{ fill: "oklch(0.65 0.01 260)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "oklch(0.65 0.01 260)", fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="coding"
                  stroke="oklch(0.65 0.2 250)"
                  fill="url(#overallGrad)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Heatmap */}
      <HeatmapGrid data={attemptHistory} />

      {/* Strengths & Weaknesses */}
      <StrengthsWeaknesses coding={codingScore} aptitude={aptitudeScore} communication={communicationScore} />

      {/* AI Recommendations */}
      <div className="glass-card rounded-2xl p-5">
        <div className="mb-4 flex items-center gap-2">
          <Zap className="size-5 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">AI Recommendations</h3>
        </div>
        <div className="flex flex-col gap-3">
          {recommendations.map((rec, i) => (
            <div key={i} className={`flex items-start gap-3 rounded-xl border p-4 ${rec.color}`}>
              <Badge
                variant="outline"
                className={`shrink-0 text-[10px] ${
                  rec.priority === "High"
                    ? "border-destructive/30 text-destructive"
                    : rec.priority === "Medium"
                      ? "border-warning/30 text-warning"
                      : "border-border text-muted-foreground"
                }`}
              >
                {rec.priority}
              </Badge>
              <p className="text-sm text-muted-foreground">{rec.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Improvement Projection */}
      <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/10 via-card to-accent/5 p-6">
        <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-primary/10 blur-3xl animate-glow-pulse" />
        <div className="relative flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Target className="size-5 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Improvement Projection</h3>
            </div>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Based on your current trajectory, your estimated readiness after 4 weeks of consistent practice.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="text-xs text-muted-foreground">Current</p>
              <p className="text-2xl font-bold text-foreground">{overallReadiness}%</p>
            </div>
            <ArrowUpRight className="size-6 text-success" />
            <div className="text-center">
              <p className="text-xs text-muted-foreground">Projected</p>
              <p className="text-2xl font-bold text-success">{projectedImprovement}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
