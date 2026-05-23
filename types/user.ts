export type PlanType = "free" | "basic" | "pro"

export interface Profile {
  id: string
  email: string
  full_name?: string
  phone?: string
  avatar_url?: string
  plan_type: PlanType
  sessions_used: number
  sessions_limit: number
  plan_expires_at?: string
  preferred_language: string
  streak_count: number
  last_session_date?: string
  total_sessions: number
  average_score: number
  created_at: string
  updated_at: string
}