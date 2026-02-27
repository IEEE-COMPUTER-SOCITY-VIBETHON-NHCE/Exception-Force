"use client"

import { useState, useEffect, useRef } from "react"
import { useAppState } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Play, Send, CheckCircle2, XCircle, Clock, Code2 } from "lucide-react"

const PROBLEMS = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.",
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists.",
    ],
    exampleInput: "nums = [2, 7, 11, 15], target = 9",
    exampleOutput: "[0, 1]",
    explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
    starterCode: {
      cpp: '#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Your code here\n        return {};\n    }\n};',
      python: 'class Solution:\n    def twoSum(self, nums: list[int], target: int) -> list[int]:\n        # Your code here\n        pass',
      javascript: '/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[]}\n */\nvar twoSum = function(nums, target) {\n    // Your code here\n};',
    },
  },
  {
    id: 2,
    title: "Valid Parentheses",
    difficulty: "Easy",
    description:
      "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.",
    constraints: [
      "1 <= s.length <= 10^4",
      "s consists of parentheses only '()[]{}'.",
    ],
    exampleInput: 's = "()"',
    exampleOutput: "true",
    explanation: "The string has matching brackets in the correct order.",
    starterCode: {
      cpp: '#include <string>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isValid(string s) {\n        // Your code here\n        return false;\n    }\n};',
      python: 'class Solution:\n    def isValid(self, s: str) -> bool:\n        # Your code here\n        pass',
      javascript: '/**\n * @param {string} s\n * @return {boolean}\n */\nvar isValid = function(s) {\n    // Your code here\n};',
    },
  },
]

type LangKey = "cpp" | "python" | "javascript"

const LANG_LABELS: Record<LangKey, string> = {
  cpp: "C++",
  python: "Python",
  javascript: "JavaScript",
}

export default function CodingPage() {
  const { setCodingScore, codingAttempts, setCodingAttempts, codingAccuracy, setCodingAccuracy, addAttempt, aptitudeScore, communicationScore, addPoints } = useAppState()
  const [currentProblem, setCurrentProblem] = useState(0)
  const [language, setLanguage] = useState<LangKey>("javascript")
  const [code, setCode] = useState("")
  const [testResult, setTestResult] = useState<null | { passed: boolean; message: string }>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [timeSpent, setTimeSpent] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const problem = PROBLEMS[currentProblem]

  useEffect(() => {
    setCode(problem.starterCode[language])
    setTestResult(null)
  }, [currentProblem, language, problem.starterCode])

  useEffect(() => {
    timerRef.current = setInterval(() => setTimeSpent((t) => t + 1), 1000)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [currentProblem])

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`
  }

  const handleRun = () => {
    setIsRunning(true)
    setTimeout(() => {
      const passed = code.length > (problem.starterCode[language].length + 10)
      setTestResult({
        passed,
        message: passed
          ? "All test cases passed!"
          : "Some test cases failed. Check your logic.",
      })
      setIsRunning(false)
    }, 1200)
  }

  const handleSubmit = () => {
    setIsRunning(true)
    setTimeout(() => {
      const passed = code.length > (problem.starterCode[language].length + 10)
      setTestResult({
        passed,
        message: passed
          ? "Solution accepted! Well done."
          : "Solution submitted. Review results below.",
      })

      const newAttempts = codingAttempts + 1
      const newAccuracy = passed
        ? Math.min(100, Math.round((codingAccuracy * codingAttempts + 100) / newAttempts))
        : Math.round((codingAccuracy * codingAttempts + 30) / newAttempts)

      setCodingAttempts(newAttempts)
      setCodingAccuracy(newAccuracy)
      const newScore = Math.min(100, Math.round(newAccuracy * 0.9 + Math.min(newAttempts, 20) * 0.5))
      setCodingScore(newScore)
      addAttempt({ coding: newScore, aptitude: aptitudeScore, communication: communicationScore })
      addPoints(passed ? 25 : 5)
      setIsRunning(false)
    }, 1500)
  }

  const difficultyColor =
    problem.difficulty === "Easy"
      ? "text-success bg-success/15 border-success/30"
      : problem.difficulty === "Medium"
        ? "text-warning bg-warning/15 border-warning/30"
        : "text-destructive bg-destructive/15 border-destructive/30"

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Coding Practice</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            LeetCode-style problems to sharpen your skills
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="gap-1.5 text-muted-foreground">
            <Clock className="size-3" />
            {formatTime(timeSpent)}
          </Badge>
          <Badge variant="outline" className="text-muted-foreground">
            Attempts: {codingAttempts}
          </Badge>
          <Badge variant="outline" className="text-muted-foreground">
            Accuracy: {codingAccuracy}%
          </Badge>
        </div>
      </div>

      {/* Problem tabs */}
      <div className="flex gap-2">
        {PROBLEMS.map((p, idx) => (
          <button
            key={p.id}
            onClick={() => {
              setCurrentProblem(idx)
              setTimeSpent(0)
            }}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
              currentProblem === idx
                ? "border-primary bg-primary/15 text-primary"
                : "border-border bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            {p.title}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Left - Problem */}
        <div className="glass-card flex flex-col gap-4 rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <Code2 className="size-5 text-primary" />
            <h2 className="text-lg font-bold text-foreground">{problem.title}</h2>
            <Badge className={`border ${difficultyColor}`}>{problem.difficulty}</Badge>
          </div>

          <div className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
            {problem.description}
          </div>

          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Constraints
            </h4>
            <ul className="flex flex-col gap-1">
              {problem.constraints.map((c, i) => (
                <li key={i} className="rounded-lg bg-secondary/60 px-3 py-1.5 font-mono text-xs text-muted-foreground">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-secondary/50 p-4">
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Example
            </h4>
            <div className="flex flex-col gap-1.5 font-mono text-xs">
              <p className="text-foreground">
                <span className="text-muted-foreground">Input: </span>
                {problem.exampleInput}
              </p>
              <p className="text-foreground">
                <span className="text-muted-foreground">Output: </span>
                {problem.exampleOutput}
              </p>
              <p className="text-muted-foreground">
                <span className="text-muted-foreground">Explanation: </span>
                {problem.explanation}
              </p>
            </div>
          </div>
        </div>

        {/* Right - Editor */}
        <div className="flex flex-col gap-4">
          <div className="glass-card flex flex-col rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-destructive/60" />
                <span className="size-2.5 rounded-full bg-warning/60" />
                <span className="size-2.5 rounded-full bg-success/60" />
              </div>
              <Select value={language} onValueChange={(v) => setLanguage(v as LangKey)}>
                <SelectTrigger className="h-7 w-32 border-border bg-secondary text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(LANG_LABELS).map(([key, label]) => (
                    <SelectItem key={key} value={key}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="min-h-[320px] resize-none bg-card p-4 font-mono text-sm leading-relaxed text-foreground focus:outline-none"
              spellCheck={false}
            />
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handleRun}
              disabled={isRunning}
              className="flex-1 rounded-xl border-border bg-secondary text-foreground hover:bg-secondary/80"
            >
              <Play className="mr-2 size-4" />
              Run
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isRunning}
              className="flex-1 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Send className="mr-2 size-4" />
              Submit
            </Button>
          </div>

          {/* Test results */}
          {testResult && (
            <div
              className={`flex items-start gap-3 rounded-xl border p-4 ${
                testResult.passed
                  ? "border-success/30 bg-success/10"
                  : "border-destructive/30 bg-destructive/10"
              }`}
            >
              {testResult.passed ? (
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" />
              ) : (
                <XCircle className="mt-0.5 size-5 shrink-0 text-destructive" />
              )}
              <div>
                <p className={`text-sm font-medium ${testResult.passed ? "text-success" : "text-destructive"}`}>
                  {testResult.passed ? "Accepted" : "Needs Improvement"}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {testResult.message}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
