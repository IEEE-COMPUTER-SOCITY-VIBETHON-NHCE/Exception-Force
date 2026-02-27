"use client"

import { useState } from "react"
import { useAppState } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, Brain, RotateCcw } from "lucide-react"

const QUESTIONS = [
  {
    id: 1,
    question: "If a train travels 360 km in 6 hours, what is its speed?",
    options: ["50 km/h", "60 km/h", "70 km/h", "80 km/h"],
    correct: 1,
  },
  {
    id: 2,
    question: "What is 25% of 480?",
    options: ["100", "110", "120", "130"],
    correct: 2,
  },
  {
    id: 3,
    question: "A cube has 6 faces. How many edges does it have?",
    options: ["8", "10", "12", "14"],
    correct: 2,
  },
  {
    id: 4,
    question: "If the ratio of boys to girls is 3:5 and total students are 40, how many girls?",
    options: ["15", "20", "25", "30"],
    correct: 2,
  },
  {
    id: 5,
    question: "Find the next number in the series: 2, 6, 18, 54, ?",
    options: ["108", "126", "162", "180"],
    correct: 2,
  },
  {
    id: 6,
    question: "A clock shows 3:15. What is the angle between the hour and minute hands?",
    options: ["0 degrees", "7.5 degrees", "15 degrees", "22.5 degrees"],
    correct: 1,
  },
  {
    id: 7,
    question: "If 5 workers can build a wall in 10 days, how long for 10 workers?",
    options: ["3 days", "5 days", "7 days", "8 days"],
    correct: 1,
  },
  {
    id: 8,
    question: "The average of 5 numbers is 20. If one number is excluded, the average becomes 18. What is the excluded number?",
    options: ["24", "26", "28", "30"],
    correct: 2,
  },
  {
    id: 9,
    question: "A discount of 20% on the marked price of an item gives a selling price of 800. What is the marked price?",
    options: ["900", "950", "1000", "1050"],
    correct: 2,
  },
  {
    id: 10,
    question: "If log(x) = 2, what is the value of x? (base 10)",
    options: ["10", "20", "100", "200"],
    correct: 2,
  },
]

export default function AptitudePage() {
  const {
    setAptitudeScore,
    aptitudeAttempts,
    setAptitudeAttempts,
    addAttempt,
    codingScore,
    communicationScore,
    addPoints,
  } = useAppState()
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)

  const handleSelect = (questionId: number, optionIdx: number) => {
    if (submitted) return
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }))
  }

  const handleSubmit = () => {
    let correct = 0
    QUESTIONS.forEach((q) => {
      if (answers[q.id] === q.correct) correct++
    })
    const pct = Math.round((correct / QUESTIONS.length) * 100)
    setScore(pct)
    setSubmitted(true)
    setAptitudeScore(pct)
    setAptitudeAttempts(aptitudeAttempts + 1)
    addAttempt({ coding: codingScore, aptitude: pct, communication: communicationScore })
  }

  const handleReset = () => {
    setAnswers({})
    setSubmitted(false)
    setScore(0)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Aptitude Practice</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sharpen your quantitative and logical reasoning
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-muted-foreground">
            Attempts: {aptitudeAttempts}
          </Badge>
          {submitted && (
            <Badge className={score >= 70 ? "border-none bg-success/15 text-success" : "border-none bg-warning/15 text-warning"}>
              Score: {score}%
            </Badge>
          )}
        </div>
      </div>

      {submitted && (
        <div className={`flex items-center justify-between rounded-2xl border p-5 ${
          score >= 70 ? "border-success/30 bg-success/5" : "border-warning/30 bg-warning/5"
        }`}>
          <div className="flex items-center gap-3">
            <Brain className={`size-6 ${score >= 70 ? "text-success" : "text-warning"}`} />
            <div>
              <p className={`text-lg font-bold ${score >= 70 ? "text-success" : "text-warning"}`}>
                {score}% - {score >= 70 ? "Great job!" : "Keep practicing!"}
              </p>
              <p className="text-sm text-muted-foreground">
                You answered {Math.round(score / 10)} out of {QUESTIONS.length} correctly
              </p>
            </div>
          </div>
          <Button variant="outline" onClick={handleReset} className="rounded-xl border-border bg-secondary text-foreground">
            <RotateCcw className="mr-2 size-4" />
            Retry
          </Button>
        </div>
      )}

      <div className="flex flex-col gap-4">
        {QUESTIONS.map((q, qIdx) => (
          <div key={q.id} className="glass-card rounded-2xl p-5 animate-fade-in-up" style={{ animationDelay: `${qIdx * 50}ms` }}>
            <div className="flex items-start gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-xs font-bold text-primary">
                {qIdx + 1}
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{q.question}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = answers[q.id] === optIdx
                    const isCorrect = q.correct === optIdx
                    let optClasses = "border-border bg-secondary text-muted-foreground hover:border-primary/50 hover:text-foreground"
                    if (isSelected && !submitted) {
                      optClasses = "border-primary bg-primary/15 text-primary"
                    }
                    if (submitted && isCorrect) {
                      optClasses = "border-success/50 bg-success/10 text-success"
                    }
                    if (submitted && isSelected && !isCorrect) {
                      optClasses = "border-destructive/50 bg-destructive/10 text-destructive"
                    }
                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelect(q.id, optIdx)}
                        disabled={submitted}
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm transition-all ${optClasses}`}
                      >
                        {submitted && isCorrect && <CheckCircle2 className="size-4 shrink-0" />}
                        {submitted && isSelected && !isCorrect && <XCircle className="size-4 shrink-0" />}
                        {!submitted && (
                          <span className={`flex size-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold ${
                            isSelected ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground"
                          }`}>
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                        )}
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!submitted && (
        <Button
          onClick={handleSubmit}
          className="self-end rounded-xl bg-primary px-8 text-primary-foreground hover:bg-primary/90"
        >
          Submit Answers
        </Button>
      )}
    </div>
  )
}
