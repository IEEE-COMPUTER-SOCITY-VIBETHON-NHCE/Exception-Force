"use client"

import { SmartOverview } from "@/components/dashboard/smart-overview"
import { SkillCards } from "@/components/dashboard/skill-cards"
import { PerformanceTrend } from "@/components/dashboard/performance-trend"
import { AIRoadmap } from "@/components/dashboard/ai-roadmap"

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track your placement readiness and progress
        </p>
      </div>

      <SmartOverview />
      <SkillCards />
      <PerformanceTrend />
      <AIRoadmap />
    </div>
  )
}
