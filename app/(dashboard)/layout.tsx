"use client"
import { useRouter } from "next/navigation"
import Sidebar from "@/components/layout/Sidebar"
import MobileSidebar from "@/components/layout/MobileSidebar"
import { useUser } from "@/hooks/useUser"
import { createClient } from "@/lib/supabase/client"
import { ArrowLeft, Home, CreditCard, User, LogOut, BarChart2 } from "lucide-react"
import Link from "next/link"
import { useRef, useState } from "react"
import toast from "react-hot-toast"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { profile } = useUser()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    toast.success("Logged out!")
    router.push("/")
  }

  const initials = profile?.full_name
    ? profile.full_name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U"

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">

        <header className="flex items-center justify-between h-14 border-b border-slate-800 px-4 bg-slate-900 sticky top-0 z-40">

          {/* Left: Back + Home */}
          <div className="flex items-center gap-1">
            <div className="md:hidden mr-1">
              <MobileSidebar />
            </div>
            <button
              onClick={() => router.back()}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white text-sm px-2 py-1.5 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back</span>
            </button>
            <Link
              href="/"
              className="flex items-center gap-1.5 text-slate-400 hover:text-white text-sm px-2 py-1.5 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <Home className="h-4 w-4" />
              <span className="hidden sm:inline">Home</span>
            </Link>
          </div>

          {/* Right: Avatar Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 hover:bg-slate-800 px-2 py-1.5 rounded-lg transition-colors"
            >
              <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                {initials}
              </div>
              <span className="text-white text-sm font-medium hidden sm:inline">
                {profile?.full_name?.split(" ")[0] || "User"}
              </span>
            </button>

            {dropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                <div className="absolute right-0 top-full mt-2 z-50 w-56 bg-slate-800 border border-slate-700 rounded-xl shadow-lg overflow-hidden">

                  {/* User Info */}
                  <div className="px-4 py-3 border-b border-slate-700">
                    <p className="text-white font-semibold text-sm">{profile?.full_name || "User"}</p>
                    <p className="text-slate-400 text-xs truncate">{profile?.email}</p>
                    <p className="text-blue-400 text-xs mt-1 font-medium capitalize">{profile?.plan_type} Plan</p>
                  </div>

                  {/* Interviews Attended */}
                  <div className="px-4 py-2.5 border-b border-slate-700 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-300 text-sm">
                      <BarChart2 className="h-4 w-4 text-blue-400" />
                      Interviews Done
                    </div>
                    <span className="text-white font-bold text-sm bg-blue-600/20 px-2 py-0.5 rounded-full">
                      {profile?.total_sessions || 0}
                    </span>
                  </div>

                  <div className="py-1">
                    <Link
                      href="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                    >
                      <User className="h-4 w-4" /> Account Info
                    </Link>
                    <Link
                      href="/pricing"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                    >
                      <CreditCard className="h-4 w-4" /> Plans Dekho
                    </Link>
                    <div className="border-t border-slate-700 mt-1 pt-1">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-red-900/20 hover:text-red-300 transition-colors"
                      >
                        <LogOut className="h-4 w-4" /> Logout
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}