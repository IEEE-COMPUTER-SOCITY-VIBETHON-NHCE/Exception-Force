"use client"

import { useAppState } from "@/lib/store"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts"

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; color: string; dataKey: string }>; label?: string }) {
  if (!active || !payload) return null
  return (
    <div className="glass-card rounded-xl px-4 py-3">
      <p className="mb-1.5 text-xs font-medium text-foreground">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} className="text-xs" style={{ color: entry.color }}>
          {entry.dataKey}: {entry.value}%
        </p>
      ))}
    </div>
  )
}

export function PerformanceTrend() {
  const { attemptHistory } = useAppState()

  return (
    <div className="glass-card rounded-2xl p-5">
      <h3 className="mb-4 text-sm font-semibold text-foreground">
        Performance Trend
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={attemptHistory}>
            <defs>
              <linearGradient id="codingGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.65 0.2 250)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="oklch(0.65 0.2 250)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="aptitudeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.55 0.18 170)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="oklch(0.55 0.18 170)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="commGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.7 0.18 80)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="oklch(0.7 0.18 80)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.28 0.01 260)" />
            <XAxis dataKey="date" tick={{ fill: "oklch(0.65 0.01 260)", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "oklch(0.65 0.01 260)", fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="coding" stroke="oklch(0.65 0.2 250)" fill="url(#codingGrad)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="aptitude" stroke="oklch(0.55 0.18 170)" fill="url(#aptitudeGrad)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="communication" stroke="oklch(0.7 0.18 80)" fill="url(#commGrad)" strokeWidth={2} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
