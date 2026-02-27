"use client"

import { useAppState } from "@/lib/store"
import { SmartOverview } from "@/components/dashboard/smart-overview"
import { SkillCards } from "@/components/dashboard/skill-cards"
import { PerformanceTrend } from "@/components/dashboard/performance-trend"
import { AIRoadmap } from "@/components/dashboard/ai-roadmap"
import { GamificationPanel } from "@/components/dashboard/gamification-panel"
import { Loader2 } from "lucide-react"

export default function DashboardPage() {
  const { isLoading, profile } = useAppState()

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          {profile ? `Welcome back, ${profile.display_name || "Student"}` : "Dashboard"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track your placement readiness and progress
        </p>
      </div>

      <SmartOverview />
      <GamificationPanel />
      <SkillCards />
      <PerformanceTrend />
      <AIRoadmap />
    </div>
  )
}
