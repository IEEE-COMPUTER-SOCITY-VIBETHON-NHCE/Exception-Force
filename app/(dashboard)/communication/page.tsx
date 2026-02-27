"use client"

import { useState } from "react"
import { useAppState, type CommunicationFeedback } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Sparkles, Loader2, Target, TrendingUp, Lightbulb } from "lucide-react"

const INTERVIEW_QUESTIONS = [
  {
    id: 1,
    question: "Tell me about yourself and why you are interested in this role.",
    tip: "Use the STAR method. Keep it concise (60-90 seconds). Focus on relevant experience.",
  },
  {
    id: 2,
    question: "Describe a challenging project you worked on. What was your role and the outcome?",
    tip: "Highlight your contribution, tools used, and measurable results.",
  },
]

function generateMockFeedback(responses: Record<number, string>): CommunicationFeedback {
  const totalLength = Object.values(responses).join("").length
  const clarity = Math.min(95, Math.max(30, Math.round(40 + totalLength * 0.08 + Math.random() * 15)))
  const confidence = Math.min(95, Math.max(25, Math.round(35 + totalLength * 0.07 + Math.random() * 20)))
  const structure = Math.min(95, Math.max(30, Math.round(38 + totalLength * 0.06 + Math.random() * 18)))

  const suggestions: string[] = []
  if (clarity < 70) suggestions.push("Try to be more specific with examples and data points.")
  if (confidence < 70) suggestions.push("Use more assertive language and avoid hedging words like 'maybe' or 'I think'.")
  if (structure < 70) suggestions.push("Structure your answer using the STAR method (Situation, Task, Action, Result).")
  if (totalLength < 100) suggestions.push("Expand your answers with more detail and context.")
  suggestions.push("Practice speaking your answers aloud to improve delivery.")
  if (clarity >= 70 && confidence >= 70) suggestions.push("Great foundation! Focus on adding quantitative results to strengthen impact.")

  return { clarity_score: clarity, confidence_score: confidence, structure_score: structure, suggestions }
}

export default function CommunicationPage() {
  const {
    setCommunicationScore,
    commAttempts,
    setCommAttempts,
    commFeedback,
    setCommFeedback,
    addAttempt,
    codingScore,
    aptitudeScore,
  } = useAppState()
  const [responses, setResponses] = useState<Record<number, string>>({})
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      const feedback = generateMockFeedback(responses)
      setCommFeedback(feedback)
      const avgScore = Math.round((feedback.clarity_score + feedback.confidence_score + feedback.structure_score) / 3)
      setCommunicationScore(avgScore)
      setCommAttempts(commAttempts + 1)
      addAttempt({ coding: codingScore, aptitude: aptitudeScore, communication: avgScore })
      setSubmitted(true)
      setIsAnalyzing(false)
    }, 2000)
  }

  const handleReset = () => {
    setResponses({})
    setSubmitted(false)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Communication Practice</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Improve your interview communication skills with AI feedback
          </p>
        </div>
        <Badge variant="outline" className="text-muted-foreground">
          Attempts: {commAttempts}
        </Badge>
      </div>

      {/* Questions */}
      <div className="flex flex-col gap-5">
        {INTERVIEW_QUESTIONS.map((q) => (
          <div key={q.id} className="glass-card rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-chart-3/15">
                <MessageSquare className="size-4 text-chart-3" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">{q.question}</p>
                <p className="mt-1 text-xs text-muted-foreground">{q.tip}</p>
                <textarea
                  value={responses[q.id] || ""}
                  onChange={(e) => setResponses((prev) => ({ ...prev, [q.id]: e.target.value }))}
                  placeholder="Type your response here..."
                  disabled={submitted}
                  rows={5}
                  className="mt-3 w-full resize-none rounded-xl border border-border bg-secondary p-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-60"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {!submitted && (
        <Button
          onClick={handleSubmit}
          disabled={isAnalyzing}
          className="self-end rounded-xl bg-primary px-8 text-primary-foreground hover:bg-primary/90"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              Analyzing with AI...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 size-4" />
              Submit for AI Feedback
            </>
          )}
        </Button>
      )}

      {/* Feedback */}
      {submitted && commFeedback && (
        <div className="flex flex-col gap-5 animate-fade-in-up">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">AI Feedback Analysis</h2>
            <Button variant="outline" onClick={handleReset} className="rounded-xl border-border bg-secondary text-foreground">
              Try Again
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <FeedbackScoreCard
              label="Clarity"
              score={commFeedback.clarity_score}
              icon={<Target className="size-5 text-chart-1" />}
              color="oklch(0.65 0.2 250)"
            />
            <FeedbackScoreCard
              label="Confidence"
              score={commFeedback.confidence_score}
              icon={<TrendingUp className="size-5 text-accent" />}
              color="oklch(0.55 0.18 170)"
            />
            <FeedbackScoreCard
              label="Structure"
              score={commFeedback.structure_score}
              icon={<Lightbulb className="size-5 text-chart-3" />}
              color="oklch(0.7 0.18 80)"
            />
          </div>

          <div className="glass-card rounded-2xl p-5">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <Sparkles className="size-4 text-primary" />
              AI Suggestions
            </h3>
            <ul className="flex flex-col gap-2.5">
              {commFeedback.suggestions.map((s, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

function FeedbackScoreCard({
  label,
  score,
  icon,
  color,
}: {
  label: string
  score: number
  icon: React.ReactNode
  color: string
}) {
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <div className="flex size-10 items-center justify-center rounded-xl" style={{ backgroundColor: `${color}20` }}>
          {icon}
        </div>
        <span className="text-3xl font-bold" style={{ color }}>
          {score}
        </span>
      </div>
      <p className="mt-3 text-sm font-medium text-foreground">{label}</p>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${score}%`, backgroundColor: color }}
        />
      </div>
      <p className="mt-1.5 text-xs text-muted-foreground">
        {score >= 75 ? "Strong" : score >= 50 ? "Developing" : "Needs Work"}
      </p>
    </div>
  )
}
