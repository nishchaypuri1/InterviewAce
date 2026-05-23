"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useUser } from "@/hooks/useUser"
import { Button } from "@/components/ui/button"
import { JOB_ROLES } from "@/constants/jobRoles"
import { COMPANIES } from "@/constants/companies"
import { INTERVIEW_TYPES } from "@/constants/interviewTypes"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import toast from "react-hot-toast"

export default function SetupForm() {
  const { profile, hasSessionsRemaining } = useUser()
  const router = useRouter()
  const [jobRole, setJobRole] = useState("")
  const [interviewType, setInterviewType] = useState("mixed")
  const [companyName, setCompanyName] = useState("General")
  const [language, setLanguage] = useState("english")
  const [isLoading, setIsLoading] = useState(false)

  const handleStart = async () => {
    if (!jobRole) { toast.error("Please select a job role!"); return }
    setIsLoading(true)
    try {
      const res = await fetch("/api/interview/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobRole, interviewType, companyName, language }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      router.push(`/interview/${data.session.id}`)
    } catch (err: any) {
      toast.error(err.message || "Something went wrong!")
    } finally {
      setIsLoading(false)
    }
  }

  if (!hasSessionsRemaining()) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center space-y-4">
        <p className="text-2xl">😔</p>
        <h3 className="text-white font-semibold">Sessions Finished!</h3>
        <p className="text-slate-400 text-sm">Upgrade your plan to continue practicing</p>
        <Link href="/pricing">
          <Button className="bg-blue-600 hover:bg-blue-700">View Plans →</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-5">

        <div>
          <label className="text-sm text-slate-300 mb-2 block">Job Role *</label>
          <select
            value={jobRole}
            onChange={(e) => setJobRole(e.target.value)}
            className="w-full h-10 px-3 rounded-md border border-slate-700 bg-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">-- Select Job Role --</option>
            {JOB_ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        <div>
          <label className="text-sm text-slate-300 mb-2 block">Interview Type</label>
          <div className="grid grid-cols-3 gap-2">
            {INTERVIEW_TYPES.map((t) => (
              <button
                key={t.id}
                onClick={() => setInterviewType(t.id)}
                className={`p-3 rounded-lg border text-left transition-colors ${
                  interviewType === t.id
                    ? "border-blue-500 bg-blue-600/10 text-blue-400"
                    : "border-slate-700 text-slate-400 hover:border-slate-600"
                }`}
              >
                <div className="text-lg mb-1">{t.icon}</div>
                <div className="font-medium text-xs">{t.label}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm text-slate-300 mb-2 block">Company (Optional)</label>
          <select
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="w-full h-10 px-3 rounded-md border border-slate-700 bg-slate-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {COMPANIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className="text-sm text-slate-300 mb-2 block">Language</label>
          <div className="flex gap-2">
            {["english", "hindi"].map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`flex-1 py-2 rounded-lg border text-sm font-medium transition-colors ${
                  language === lang
                    ? "border-blue-500 bg-blue-600/10 text-blue-400"
                    : "border-slate-700 text-slate-400 hover:border-slate-600"
                }`}
              >
                {lang === "english" ? "🇬🇧 English" : "🇮🇳 Hindi"}
              </button>
            ))}
          </div>
        </div>

        <Button
          onClick={handleStart}
          disabled={!jobRole || isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-base font-semibold"
        >
          {isLoading ? "Starting..." : "Start Interview 🚀"}
        </Button>
      </div>
    </div>
  )
}