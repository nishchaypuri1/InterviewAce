"use client"
import Link from "next/link"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Brain } from "lucide-react"

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data: { user } }) => {
      setIsLoggedIn(!!user)
    })
  }, [])

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-600 rounded-lg">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <span className="text-white font-bold text-lg">InterviewAce</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-slate-400 hover:text-white text-sm">Features</Link>
            <Link href="#how-it-works" className="text-slate-400 hover:text-white text-sm">How it Works</Link>
            <Link href="/pricing" className="text-slate-400 hover:text-white text-sm">Pricing</Link>
          </div>

          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <Link href="/dashboard">
                <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-md transition-colors">
                  Dashboard →
                </button>
              </Link>
            ) : (
              <>
                <Link href="/login">
                  <button className="text-slate-300 hover:text-white text-sm px-3 py-2 rounded-md hover:bg-slate-800 transition-colors">
                    Login
                  </button>
                </Link>
                <Link href="/signup">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-md transition-colors">
                    Get Started Free
                  </button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}