export type InterviewType = "hr" | "technical" | "mixed"
export type SessionStatus = "active" | "completed" | "abandoned"
export type Language = "english" | "hindi"

export interface Session {
  id: string
  user_id: string
  job_role: string
  interview_type: InterviewType
  company_name: string
  language: Language
  total_questions: number
  questions_answered: number
  total_score: number
  overall_feedback?: string
  top_strengths?: string[]
  areas_to_improve?: string[]
  hiring_likelihood?: string
  recommended_resources?: string[]
  status: SessionStatus
  resume_url?: string
  created_at: string
  completed_at?: string
}

export interface Question {
  id: string
  session_id: string
  question_number: number
  question_text: string
  user_answer?: string
  ai_feedback?: string
  score?: number
  strengths?: string
  weaknesses?: string
  better_answer?: string
  tip?: string
  time_taken_seconds?: number
  answered_at?: string
  created_at: string
}

export interface Feedback {
  score: number
  strengths: string
  weaknesses: string
  better_answer: string
  tip: string
}

export interface InterviewSummary {
  overall_score: number
  overall_feedback: string
  top_strengths: string[]
  areas_to_improve: string[]
  recommended_resources: string[]
  hiring_likelihood: string
}