import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  })
}

export function getScoreColor(score: number): string {
  if (score >= 8) return "text-green-400"
  if (score >= 6) return "text-yellow-400"
  if (score >= 4) return "text-orange-400"
  return "text-red-400"
}

export function getScoreBadge(score: number): string {
  if (score >= 8) return "Excellent"
  if (score >= 6) return "Good"
  if (score >= 4) return "Average"
  return "Needs Work"
}

export function getHiringColor(likelihood: string): string {
  const colors: Record<string, string> = {
    "Very High": "text-green-400",
    "High": "text-blue-400",
    "Medium": "text-yellow-400",
    "Low": "text-orange-400",
    "Very Low": "text-red-400"
  }
  return colors[likelihood] || "text-slate-400"
}

export function calculateStreak(lastSessionDate: string | null): boolean {
  if (!lastSessionDate) return false
  const last = new Date(lastSessionDate)
  const today = new Date()
  const diff = Math.floor((today.getTime() - last.getTime()) / (1000 * 60 * 60 * 24))
  return diff <= 1
}