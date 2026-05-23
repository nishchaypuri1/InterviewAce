import { create } from "zustand"
import { persist } from "zustand/middleware"
import { Session, Question, Feedback, InterviewSummary } from "@/types/interview"

interface InterviewState {
  currentSession: Session | null
  currentQuestion: Question | null
  questions: Question[]
  currentFeedback: Feedback | null
  summary: InterviewSummary | null
  isLoading: boolean
  isSubmitting: boolean

  setSession: (session: Session) => void
  setCurrentQuestion: (question: Question) => void
  addQuestion: (question: Question) => void
  setCurrentFeedback: (feedback: Feedback) => void
  setSummary: (summary: InterviewSummary) => void
  setLoading: (loading: boolean) => void
  setSubmitting: (submitting: boolean) => void
  resetInterview: () => void
}

export const useInterviewStore = create<InterviewState>()(
  persist(
    (set) => ({
      currentSession: null,
      currentQuestion: null,
      questions: [],
      currentFeedback: null,
      summary: null,
      isLoading: false,
      isSubmitting: false,

      setSession: (session) => set({ currentSession: session }),
      setCurrentQuestion: (question) => set({ currentQuestion: question }),
      addQuestion: (question) =>
        set((state) => ({ questions: [...state.questions, question] })),
      setCurrentFeedback: (feedback) => set({ currentFeedback: feedback }),
      setSummary: (summary) => set({ summary }),
      setLoading: (isLoading) => set({ isLoading }),
      setSubmitting: (isSubmitting) => set({ isSubmitting }),
      resetInterview: () =>
        set({
          currentSession: null,
          currentQuestion: null,
          questions: [],
          currentFeedback: null,
          summary: null,
          isLoading: false,
          isSubmitting: false
        })
    }),
    {
      name: "interview-store",
      partialize: (state) => ({
        currentSession: state.currentSession,
        questions: state.questions,
        summary: state.summary
      })
    }
  )
)