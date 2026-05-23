export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          phone: string | null
          avatar_url: string | null
          plan_type: string
          sessions_used: number
          sessions_limit: number
          plan_expires_at: string | null
          preferred_language: string
          streak_count: number
          last_session_date: string | null
          total_sessions: number
          average_score: number
          created_at: string
          updated_at: string
        }
        Insert: Partial<Database["public"]["Tables"]["profiles"]["Row"]>
        Update: Partial<Database["public"]["Tables"]["profiles"]["Row"]>
      }
      sessions: {
        Row: {
          id: string
          user_id: string
          job_role: string
          interview_type: string
          company_name: string
          language: string
          total_questions: number
          questions_answered: number
          total_score: number
          overall_feedback: string | null
          top_strengths: string[] | null
          areas_to_improve: string[] | null
          hiring_likelihood: string | null
          recommended_resources: string[] | null
          status: string
          resume_url: string | null
          created_at: string
          completed_at: string | null
        }
        Insert: Partial<Database["public"]["Tables"]["sessions"]["Row"]>
        Update: Partial<Database["public"]["Tables"]["sessions"]["Row"]>
      }
      questions: {
        Row: {
          id: string
          session_id: string
          question_number: number
          question_text: string
          user_answer: string | null
          ai_feedback: string | null
          score: number | null
          strengths: string | null
          weaknesses: string | null
          better_answer: string | null
          tip: string | null
          time_taken_seconds: number | null
          answered_at: string | null
          created_at: string
        }
        Insert: Partial<Database["public"]["Tables"]["questions"]["Row"]>
        Update: Partial<Database["public"]["Tables"]["questions"]["Row"]>
      }
      payments: {
        Row: {
          id: string
          user_id: string
          razorpay_order_id: string
          razorpay_payment_id: string | null
          razorpay_signature: string | null
          amount: number
          currency: string
          plan_type: string
          sessions_granted: number
          status: string
          created_at: string
        }
        Insert: Partial<Database["public"]["Tables"]["payments"]["Row"]>
        Update: Partial<Database["public"]["Tables"]["payments"]["Row"]>
      }
    }
  }
}