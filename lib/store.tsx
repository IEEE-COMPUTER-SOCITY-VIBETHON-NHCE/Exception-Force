"use client"

import React, { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export interface AttemptRecord {
  date: string
  coding: number
  aptitude: number
  communication: number
}

export interface RoadmapPhase {
  title: string
  duration: string
  focus: string
  tasks: string[]
  outcome: string
}

export interface CommunicationFeedback {
  clarity_score: number
  confidence_score: number
  structure_score: number
  suggestions: string[]
}

interface AppState {
  codingScore: number
  aptitudeScore: number
  communicationScore: number
  codingAttempts: number
  codingAccuracy: number
  aptitudeAttempts: number
  commAttempts: number
  attemptHistory: AttemptRecord[]
  roadmap: RoadmapPhase[]
  roadmapGoal: string
  commFeedback: CommunicationFeedback | null

  setCodingScore: (score: number) => void
  setAptitudeScore: (score: number) => void
  setCommunicationScore: (score: number) => void
  addAttempt: (record: Omit<AttemptRecord, "date">) => void
  setCodingAttempts: (n: number) => void
  setCodingAccuracy: (n: number) => void
  setAptitudeAttempts: (n: number) => void
  setCommAttempts: (n: number) => void
  setRoadmap: (phases: RoadmapPhase[]) => void
  setRoadmapGoal: (goal: string) => void
  setCommFeedback: (fb: CommunicationFeedback) => void
  overallReadiness: number
  readinessLevel: string
}

const AppContext = createContext<AppState | null>(null)

const initialHistory: AttemptRecord[] = [
  { date: "Week 1", coding: 35, aptitude: 40, communication: 30 },
  { date: "Week 2", coding: 42, aptitude: 48, communication: 38 },
  { date: "Week 3", coding: 55, aptitude: 52, communication: 45 },
  { date: "Week 4", coding: 60, aptitude: 58, communication: 52 },
  { date: "Week 5", coding: 68, aptitude: 65, communication: 60 },
]

export function AppProvider({ children }: { children: ReactNode }) {
  const [codingScore, setCodingScore] = useState(68)
  const [aptitudeScore, setAptitudeScore] = useState(65)
  const [communicationScore, setCommunicationScore] = useState(60)
  const [codingAttempts, setCodingAttempts] = useState(12)
  const [codingAccuracy, setCodingAccuracy] = useState(72)
  const [aptitudeAttempts, setAptitudeAttempts] = useState(8)
  const [commAttempts, setCommAttempts] = useState(5)
  const [attemptHistory, setAttemptHistory] = useState<AttemptRecord[]>(initialHistory)
  const [roadmap, setRoadmap] = useState<RoadmapPhase[]>([])
  const [roadmapGoal, setRoadmapGoal] = useState("")
  const [commFeedback, setCommFeedback] = useState<CommunicationFeedback | null>(null)

  const overallReadiness = Math.round(
    codingScore * 0.4 + aptitudeScore * 0.3 + communicationScore * 0.3
  )

  const readinessLevel =
    overallReadiness >= 90
      ? "Placement Ready"
      : overallReadiness >= 75
        ? "Strong"
        : overallReadiness >= 50
          ? "Developing"
          : "Beginner"

  const addAttempt = useCallback(
    (record: Omit<AttemptRecord, "date">) => {
      setAttemptHistory((prev) => [
        ...prev,
        { ...record, date: `Week ${prev.length + 1}` },
      ])
    },
    []
  )

  return (
    <AppContext.Provider
      value={{
        codingScore,
        aptitudeScore,
        communicationScore,
        codingAttempts,
        codingAccuracy,
        aptitudeAttempts,
        commAttempts,
        attemptHistory,
        roadmap,
        roadmapGoal,
        commFeedback,
        setCodingScore,
        setAptitudeScore,
        setCommunicationScore,
        addAttempt,
        setCodingAttempts,
        setCodingAccuracy,
        setAptitudeAttempts,
        setCommAttempts,
        setRoadmap,
        setRoadmapGoal,
        setCommFeedback,
        overallReadiness,
        readinessLevel,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useAppState() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useAppState must be used within an AppProvider")
  }
  return context
}
