"use client"

import { useAppState } from "@/lib/store"
import { Progress } from "@/components/ui/progress"
import { Code2, Brain, MessageSquare } from "lucide-react"

interface SkillCardProps {
  title: string
  score: number
  icon: React.ReactNode
  color: string
  progressColor: string
}

function SkillCard({ title, score, icon, color, progressColor }: SkillCardProps) {
  return (
    <div className="glass-card group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5">
      <div className="flex items-start justify-between">
        <div
          className="flex size-10 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${color}20` }}
        >
          {icon}
        </div>
        <span
          className="text-3xl font-bold transition-transform duration-300 group-hover:scale-110"
          style={{ color }}
        >
          {score}%
        </span>
      </div>
      <p className="mt-3 text-sm font-medium text-foreground">{title}</p>
      <div className="mt-3">
        <Progress
          value={score}
          className="h-1.5 bg-secondary"
          style={
            {
              "--progress-color": progressColor,
            } as React.CSSProperties
          }
        />
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {score >= 75 ? "Strong" : score >= 50 ? "Developing" : "Needs Practice"}
      </p>
    </div>
  )
}

export function SkillCards() {
  const { codingScore, aptitudeScore, communicationScore } = useAppState()

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <SkillCard
        title="Coding Proficiency"
        score={codingScore}
        icon={<Code2 className="size-5 text-chart-1" />}
        color="oklch(0.65 0.2 250)"
        progressColor="oklch(0.65 0.2 250)"
      />
      <SkillCard
        title="Aptitude Skills"
        score={aptitudeScore}
        icon={<Brain className="size-5 text-accent" />}
        color="oklch(0.55 0.18 170)"
        progressColor="oklch(0.55 0.18 170)"
      />
      <SkillCard
        title="Communication"
        score={communicationScore}
        icon={<MessageSquare className="size-5 text-chart-3" />}
        color="oklch(0.7 0.18 80)"
        progressColor="oklch(0.7 0.18 80)"
      />
    </div>
  )
}
