"use client"

import React, { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react"
import { createClient } from "@/lib/supabase/client"
import type { User } from "@supabase/supabase-js"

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

export interface GamificationData {
  total_points: number
  current_streak: number
  badge_level: string
  last_activity_date: string | null
}

interface AppState {
  user: User | null
  profile: { display_name: string; email: string } | null
  isLoading: boolean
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
  gamification: GamificationData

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
  persistScores: (coding: number, aptitude: number, communication: number) => Promise<void>
  addPoints: (pts: number) => void
  signOut: () => Promise<void>
  overallReadiness: number
  readinessLevel: string
}

const AppContext = createContext<AppState | null>(null)

const defaultGamification: GamificationData = {
  total_points: 0,
  current_streak: 0,
  badge_level: "Bronze",
  last_activity_date: null,
}

export function AppProvider({ children }: { children: ReactNode }) {
  const supabase = createClient()
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<{ display_name: string; email: string } | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [codingScore, setCodingScore] = useState(0)
  const [aptitudeScore, setAptitudeScore] = useState(0)
  const [communicationScore, setCommunicationScore] = useState(0)
  const [codingAttempts, setCodingAttempts] = useState(0)
  const [codingAccuracy, setCodingAccuracy] = useState(0)
  const [aptitudeAttempts, setAptitudeAttempts] = useState(0)
  const [commAttempts, setCommAttempts] = useState(0)
  const [attemptHistory, setAttemptHistory] = useState<AttemptRecord[]>([])
  const [roadmap, setRoadmap] = useState<RoadmapPhase[]>([])
  const [roadmapGoal, setRoadmapGoal] = useState("")
  const [commFeedback, setCommFeedback] = useState<CommunicationFeedback | null>(null)
  const [gamification, setGamification] = useState<GamificationData>(defaultGamification)

  // Load user session and data from Supabase
  useEffect(() => {
    async function loadSession() {
      const { data: { user: authUser } } = await supabase.auth.getUser()
      setUser(authUser)

      if (authUser) {
        // Load profile
        const { data: profileData } = await supabase
          .from("profiles")
          .select("display_name, email")
          .eq("id", authUser.id)
          .single()
        if (profileData) setProfile(profileData)

        // Load performance history
        const { data: history } = await supabase
          .from("performance_history")
          .select("coding_score, aptitude_score, communication_score, overall_readiness, created_at")
          .eq("user_id", authUser.id)
          .order("created_at", { ascending: true })

        if (history && history.length > 0) {
          const mapped: AttemptRecord[] = history.map((h, i) => ({
            date: `Week ${i + 1}`,
            coding: h.coding_score,
            aptitude: h.aptitude_score,
            communication: h.communication_score,
          }))
          setAttemptHistory(mapped)

          const latest = history[history.length - 1]
          setCodingScore(latest.coding_score)
          setAptitudeScore(latest.aptitude_score)
          setCommunicationScore(latest.communication_score)
          setCodingAttempts(history.length)
          setAptitudeAttempts(Math.max(1, Math.floor(history.length * 0.8)))
          setCommAttempts(Math.max(1, Math.floor(history.length * 0.6)))
          if (history.length > 0) {
            const passedCount = history.filter(h => h.coding_score >= 60).length
            setCodingAccuracy(Math.round((passedCount / history.length) * 100))
          }
        }

        // Load gamification
        const { data: gam } = await supabase
          .from("gamification")
          .select("total_points, current_streak, badge_level, last_activity_date")
          .eq("user_id", authUser.id)
          .single()
        if (gam) setGamification(gam)

        // Load saved roadmap
        const { data: savedRoadmap } = await supabase
          .from("roadmaps")
          .select("goal, skills, roadmap_json")
          .eq("user_id", authUser.id)
          .order("created_at", { ascending: false })
          .limit(1)
          .single()
        if (savedRoadmap && savedRoadmap.roadmap_json) {
          setRoadmapGoal(savedRoadmap.goal || "")
          setRoadmap(savedRoadmap.roadmap_json as RoadmapPhase[])
        }
      }

      setIsLoading(false)
    }

    loadSession()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (!session?.user) {
        setProfile(null)
        setAttemptHistory([])
        setGamification(defaultGamification)
      }
    })

    return () => subscription.unsubscribe()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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

  const persistScores = useCallback(
    async (coding: number, aptitude: number, communication: number) => {
      if (!user) return
      const overall = Math.round(coding * 0.4 + aptitude * 0.3 + communication * 0.3)
      await supabase.from("performance_history").insert({
        user_id: user.id,
        coding_score: coding,
        aptitude_score: aptitude,
        communication_score: communication,
        overall_readiness: overall,
      })
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user]
  )

  const addAttempt = useCallback(
    (record: Omit<AttemptRecord, "date">) => {
      setAttemptHistory((prev) => [
        ...prev,
        { ...record, date: `Week ${prev.length + 1}` },
      ])
      persistScores(record.coding, record.aptitude, record.communication)
    },
    [persistScores]
  )

  const addPoints = useCallback(
    (pts: number) => {
      setGamification((prev) => {
        const today = new Date().toISOString().split("T")[0]
        const lastDate = prev.last_activity_date
        const newStreak = lastDate === today ? prev.current_streak : (
          lastDate && new Date(today).getTime() - new Date(lastDate).getTime() <= 86400000 * 1.5
            ? prev.current_streak + 1
            : 1
        )
        const newPoints = prev.total_points + pts
        const newBadge =
          newPoints >= 5000 ? "Platinum" :
          newPoints >= 2000 ? "Gold" :
          newPoints >= 500 ? "Silver" :
          "Bronze"

        const updated = {
          total_points: newPoints,
          current_streak: newStreak,
          badge_level: newBadge,
          last_activity_date: today,
        }

        // Persist gamification to DB
        if (user) {
          supabase.from("gamification").update(updated).eq("user_id", user.id).then(() => {})
        }

        return updated
      })
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user]
  )

  const signOut = useCallback(async () => {
    await supabase.auth.signOut()
    setUser(null)
    setProfile(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <AppContext.Provider
      value={{
        user,
        profile,
        isLoading,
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
        gamification,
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
        persistScores,
        addPoints,
        signOut,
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
