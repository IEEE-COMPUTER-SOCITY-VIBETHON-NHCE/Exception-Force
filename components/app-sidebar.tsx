"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Code2,
  Brain,
  MessageSquare,
  BarChart3,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Coding Practice", href: "/coding", icon: Code2 },
  { label: "Aptitude Practice", href: "/aptitude", icon: Brain },
  { label: "Communication", href: "/communication", icon: MessageSquare },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-sidebar-border bg-sidebar">
      <div className="flex h-16 items-center gap-2.5 px-6">
        <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
          <Sparkles className="size-4 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-sm font-bold tracking-tight text-sidebar-foreground">
            Placement Intelligence
          </h1>
          <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
            AI Platform
          </p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4">
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-primary/15 text-primary shadow-sm"
                      : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  )}
                >
                  <item.icon className={cn("size-[18px]", isActive && "text-primary")} />
                  {item.label}
                  {isActive && (
                    <span className="ml-auto size-1.5 rounded-full bg-primary" />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="border-t border-sidebar-border p-4">
        <div className="glass-card rounded-xl p-3">
          <p className="text-xs font-medium text-muted-foreground">
            Pro Tip
          </p>
          <p className="mt-1 text-xs text-sidebar-foreground/80">
            Practice daily for consistent improvement in placement readiness.
          </p>
        </div>
      </div>
    </aside>
  )
}
