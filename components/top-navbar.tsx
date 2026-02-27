"use client"

import { Bell, Search, Menu, LogOut, Flame, Trophy } from "lucide-react"
import { useAppState } from "@/lib/store"
import { Badge } from "@/components/ui/badge"
import { useRouter } from "next/navigation"

interface TopNavbarProps {
  onToggleSidebar?: () => void
}

export function TopNavbar({ onToggleSidebar }: TopNavbarProps) {
  const { readinessLevel, overallReadiness, profile, gamification, signOut } = useAppState()
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut()
    router.push("/auth/login")
  }

  const initials = profile?.display_name
    ? profile.display_name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2)
    : "U"

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/80 px-6 backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground lg:hidden"
          aria-label="Toggle sidebar"
        >
          <Menu className="size-5" />
        </button>
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search modules..."
            className="h-9 w-64 rounded-lg border border-border bg-secondary pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Streak */}
        {gamification.current_streak > 0 && (
          <Badge variant="outline" className="gap-1.5 border-chart-5/30 bg-chart-5/10 text-chart-5">
            <Flame className="size-3" />
            {gamification.current_streak}d streak
          </Badge>
        )}

        {/* Points */}
        <Badge variant="outline" className="gap-1.5 border-chart-3/30 bg-chart-3/10 text-chart-3">
          <Trophy className="size-3" />
          {gamification.total_points} pts
        </Badge>

        {/* Readiness */}
        <Badge
          variant="outline"
          className="border-primary/30 bg-primary/10 text-primary"
        >
          {readinessLevel} ({overallReadiness}%)
        </Badge>

        <button
          className="relative flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Notifications"
        >
          <Bell className="size-4" />
          <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-primary" />
        </button>

        {/* User avatar */}
        <div className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
          {initials}
        </div>

        <button
          onClick={handleSignOut}
          className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/15 hover:text-destructive"
          aria-label="Sign out"
        >
          <LogOut className="size-4" />
        </button>
      </div>
    </header>
  )
}
