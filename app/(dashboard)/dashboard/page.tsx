"use client"
import Link from "next/link"
import { useUser } from "@/hooks/useUser"
import { Button } from "@/components/ui/button"
import StatsCards from "@/components/dashboard/StatsCards"
import RecentInterviews from "@/components/dashboard/RecentInterviews"
import StreakTracker from "@/components/dashboard/StreakTracker"
import { Plus, Zap } from "lucide-react"

export default function DashboardPage() {
  const { profile, isLoading } = useUser()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-slate-700 border-t-blue-500" />
      </div>
    )
  }

  const sessionsLeft = profile
    ? profile.plan_type === "pro"
      ? "Unlimited"
      : Math.max(0, profile.sessions_limit - profile.sessions_used)
    : 0

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Hello, {profile?.full_name?.split(" ")[0] || "User"}! 👋
          </h1>
          <p className="text-slate-400 mt-1">
            {sessionsLeft} sessions remaining • {profile?.plan_type} plan
          </p>
        </div>
        <Link href="/interview/setup">
          <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
            <Plus className="h-4 w-4" /> New Interview
          </Button>
        </Link>
      </div>

      {typeof sessionsLeft === "number" && sessionsLeft === 0 && (
        <div className="bg-yellow-900/20 border border-yellow-700/50 rounded-xl p-4 flex items-center gap-3">
          <Zap className="h-5 w-5 text-yellow-400 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-yellow-300 font-medium">Sessions finished!</p>
            <p className="text-yellow-400/70 text-sm">Upgrade to continue practicing.</p>
          </div>
          <Link href="/pricing">
            <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700">Upgrade</Button>
          </Link>
        </div>
      )}

      <StreakTracker streak={profile?.streak_count || 0} lastSession={profile?.last_session_date || null} />
      <StatsCards profile={profile} />
      <RecentInterviews />
    </div>
  )
}