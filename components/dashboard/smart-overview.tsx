"use client"

import { useAppState } from "@/lib/store"
import { ReadinessRing } from "./readiness-ring"
import { Badge } from "@/components/ui/badge"
import { Sparkles } from "lucide-react"

export function SmartOverview() {
  const { overallReadiness, readinessLevel, codingScore, aptitudeScore, communicationScore } = useAppState()

  const summaryText =
    overallReadiness >= 75
      ? "Excellent progress! You are demonstrating strong placement readiness across all domains."
      : overallReadiness >= 50
        ? "Solid momentum. Focus on weaker areas to accelerate your placement readiness."
        : "You are building a foundation. Consistent practice across all modules will boost your scores."

  return (
    <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-accent/5 p-6 md:p-8">
      {/* Glow effect */}
      <div className="pointer-events-none absolute -right-20 -top-20 size-60 rounded-full bg-primary/10 blur-3xl animate-glow-pulse" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 size-40 rounded-full bg-accent/10 blur-3xl animate-glow-pulse" />

      <div className="relative flex flex-col items-center gap-6 md:flex-row md:gap-10">
        <ReadinessRing value={overallReadiness} />

        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <h2 className="text-2xl font-bold text-foreground">
              Overall Readiness
            </h2>
            <Badge className="border-none bg-primary/20 text-primary">
              {readinessLevel}
            </Badge>
          </div>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
            <Sparkles className="mr-1.5 inline-block size-3.5 text-primary" />
            {summaryText}
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-6 text-sm md:justify-start">
            <div>
              <span className="text-muted-foreground">Coding:</span>{" "}
              <span className="font-semibold text-chart-1">{codingScore}%</span>
            </div>
            <div>
              <span className="text-muted-foreground">Aptitude:</span>{" "}
              <span className="font-semibold text-accent">{aptitudeScore}%</span>
            </div>
            <div>
              <span className="text-muted-foreground">Communication:</span>{" "}
              <span className="font-semibold text-chart-3">{communicationScore}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
