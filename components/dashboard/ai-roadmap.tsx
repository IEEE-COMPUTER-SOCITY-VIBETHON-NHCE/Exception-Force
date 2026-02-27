"use client"

import { useState } from "react"
import { useAppState, type RoadmapPhase } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Target, CheckCircle2, Loader2 } from "lucide-react"

const MOCK_ROADMAPS: Record<string, RoadmapPhase[]> = {
  default: [
    {
      title: "Foundation Building",
      duration: "Week 1-2",
      focus: "Core Concepts & Basics",
      tasks: [
        "Complete data structures fundamentals",
        "Practice 20 easy coding problems",
        "Review aptitude formulas",
        "Record 3 mock interview answers",
      ],
      outcome: "Solid grasp of fundamentals across all domains",
    },
    {
      title: "Skill Acceleration",
      duration: "Week 3-4",
      focus: "Intermediate Practice & Speed",
      tasks: [
        "Solve 15 medium coding problems",
        "Take 3 timed aptitude tests",
        "Practice STAR method for interviews",
        "Peer review communication recordings",
      ],
      outcome: "Improved speed and accuracy in problem-solving",
    },
    {
      title: "Advanced Preparation",
      duration: "Week 5-6",
      focus: "Complex Problems & Mock Tests",
      tasks: [
        "Attempt 10 hard coding challenges",
        "Complete full-length aptitude mocks",
        "Conduct 2 mock HR interviews",
        "Build and present a mini project",
      ],
      outcome: "Readiness for real placement scenarios",
    },
    {
      title: "Final Review",
      duration: "Week 7",
      focus: "Consolidation & Confidence",
      tasks: [
        "Review all weak areas from analytics",
        "One final full mock placement test",
        "Prepare questions for interviewers",
        "Mental preparation and strategy review",
      ],
      outcome: "Placement-ready confidence with polished skills",
    },
  ],
}

const SKILL_OPTIONS = [
  "JavaScript",
  "Python",
  "Data Structures",
  "Algorithms",
  "SQL",
  "System Design",
  "React",
  "Machine Learning",
  "Communication",
  "Problem Solving",
]

export function AIRoadmap() {
  const { roadmap, setRoadmap, roadmapGoal, setRoadmapGoal } = useAppState()
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    )
  }

  const handleGenerate = () => {
    if (!roadmapGoal.trim()) return
    setIsGenerating(true)
    setTimeout(() => {
      setRoadmap(MOCK_ROADMAPS.default)
      setIsGenerating(false)
    }, 1500)
  }

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="mb-5 flex items-center gap-2">
        <Sparkles className="size-5 text-primary" />
        <h3 className="text-sm font-semibold text-foreground">
          Personalized Career Roadmap
        </h3>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left - Input */}
        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
              Career Goal
            </label>
            <input
              type="text"
              value={roadmapGoal}
              onChange={(e) => setRoadmapGoal(e.target.value)}
              placeholder="e.g., Full Stack Developer at FAANG"
              className="h-10 w-full rounded-xl border border-border bg-secondary px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
              Skills to Develop
            </label>
            <div className="flex flex-wrap gap-2">
              {SKILL_OPTIONS.map((skill) => (
                <button
                  key={skill}
                  onClick={() => toggleSkill(skill)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-all ${
                    selectedSkills.includes(skill)
                      ? "border-primary bg-primary/15 text-primary"
                      : "border-border bg-secondary text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>

          <Button
            onClick={handleGenerate}
            disabled={!roadmapGoal.trim() || isGenerating}
            className="mt-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 size-4" />
                Generate Roadmap
              </>
            )}
          </Button>
        </div>

        {/* Right - Timeline */}
        <div className="relative">
          {roadmap.length === 0 ? (
            <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-border p-8">
              <p className="text-center text-sm text-muted-foreground">
                Enter your career goal and generate a personalized roadmap
              </p>
            </div>
          ) : (
            <div className="relative pl-6">
              {/* Vertical line */}
              <div className="absolute bottom-0 left-2 top-0 w-px bg-gradient-to-b from-primary via-accent to-chart-3" />

              {roadmap.map((phase, idx) => (
                <div
                  key={idx}
                  className="animate-fade-in-up relative mb-5 last:mb-0"
                  style={{ animationDelay: `${idx * 200}ms` }}
                >
                  {/* Dot */}
                  <div className="absolute -left-[18px] top-1 flex size-4 items-center justify-center rounded-full border-2 border-primary bg-background">
                    <div className="size-1.5 rounded-full bg-primary" />
                  </div>

                  <div className="rounded-xl border border-border bg-secondary/50 p-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-foreground">
                        {phase.title}
                      </h4>
                      <Badge variant="outline" className="text-xs text-primary border-primary/30">
                        {phase.duration}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      <Target className="mr-1 inline-block size-3" />
                      {phase.focus}
                    </p>
                    <ul className="mt-2.5 flex flex-col gap-1">
                      {phase.tasks.map((task, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-1.5 text-xs text-muted-foreground">
                          <CheckCircle2 className="mt-0.5 size-3 shrink-0 text-accent" />
                          {task}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2.5 text-xs font-medium text-accent">
                      {phase.outcome}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
