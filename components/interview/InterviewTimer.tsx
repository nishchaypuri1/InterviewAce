"use client"
import { useState, useEffect } from "react"
import { Clock } from "lucide-react"

interface Props { isActive: boolean }

export default function InterviewTimer({ isActive }: Props) {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    if (!isActive) return
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(interval)
  }, [isActive])

  useEffect(() => { setSeconds(0) }, [isActive])

  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60

  return (
    <div className="flex items-center gap-1.5 text-slate-400 text-sm">
      <Clock className="h-4 w-4" />
      <span className="font-mono">{mins.toString().padStart(2, "0")}:{secs.toString().padStart(2, "0")}</span>
    </div>
  )
}
