"use client"

import { useAppState } from "@/lib/store"
import { Flame, Trophy, Star, Target } from "lucide-react"
import { Progress } from "@/components/ui/progress"

const BADGE_CONFIG: Record<string, { color: string; next: string; threshold: number }> = {
  Bronze: { color: "oklch(0.65 0.12 55)", next: "Silver", threshold: 500 },
  Silver: { color: "oklch(0.75 0.02 260)", next: "Gold", threshold: 2000 },
  Gold: { color: "oklch(0.78 0.15 80)", next: "Platinum", threshold: 5000 },
  Platinum: { color: "oklch(0.65 0.2 250)", next: "Max", threshold: 99999 },
}

export function GamificationPanel() {
  const { gamification } = useAppState()
  const config = BADGE_CONFIG[gamification.badge_level] || BADGE_CONFIG.Bronze
  const progressToNext = Math.min(100, Math.round((gamification.total_points / config.threshold) * 100))

  return (
    <div className="glass-card rounded-2xl p-5">
      <h3 className="mb-4 text-sm font-semibold text-foreground">Your Progress</h3>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Points */}
        <div className="flex items-center gap-3 rounded-xl border border-border bg-secondary/50 p-4">
          <div className="flex size-10 items-center justify-center rounded-xl bg-chart-3/15">
            <Star className="size-5 text-chart-3" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{gamification.total_points}</p>
            <p className="text-xs text-muted-foreground">Total Points</p>
          </div>
        </div>

        {/* Streak */}
        <div className="flex items-center gap-3 rounded-xl border border-border bg-secondary/50 p-4">
          <div className="flex size-10 items-center justify-center rounded-xl bg-chart-5/15">
            <Flame className="size-5 text-chart-5" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{gamification.current_streak}</p>
            <p className="text-xs text-muted-foreground">Day Streak</p>
          </div>
        </div>

        {/* Badge */}
        <div className="flex items-center gap-3 rounded-xl border border-border bg-secondary/50 p-4">
          <div className="flex size-10 items-center justify-center rounded-xl" style={{ backgroundColor: `${config.color}20` }}>
            <Trophy className="size-5" style={{ color: config.color }} />
          </div>
          <div>
            <p className="text-lg font-bold text-foreground">{gamification.badge_level}</p>
            <p className="text-xs text-muted-foreground">Badge Level</p>
          </div>
        </div>

        {/* Progress to next badge */}
        <div className="flex flex-col justify-center gap-2 rounded-xl border border-border bg-secondary/50 p-4">
          <div className="flex items-center gap-2">
            <Target className="size-4 text-primary" />
            <p className="text-xs font-medium text-muted-foreground">
              {gamification.badge_level === "Platinum" ? "Max Level!" : `Next: ${config.next}`}
            </p>
          </div>
          <Progress value={progressToNext} className="h-2 bg-secondary" />
          <p className="text-[10px] text-muted-foreground">
            {gamification.total_points} / {config.threshold} pts
          </p>
        </div>
      </div>
    </div>
  )
}
