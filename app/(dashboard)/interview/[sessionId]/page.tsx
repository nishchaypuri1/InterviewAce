"use client"
import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import QuestionCard from "@/components/interview/QuestionCard"
import FeedbackCard from "@/components/interview/FeedbackCard"
import AnswerInput from "@/components/interview/AnswerInput"
import ProgressBar from "@/components/interview/ProgressBar"
import InterviewTimer from "@/components/interview/InterviewTimer"
import CompanyBadge from "@/components/interview/CompanyBadge"
import { Button } from "@/components/ui/button"
import toast from "react-hot-toast"
import { useRouter as useNav } from "next/navigation"

export default function InterviewSessionPage() {
  const params = useParams()
  const router = useRouter()
  const sessionId = params.sessionId as string

  const [session, setSession] = useState<any>(null)
  const [currentQuestion, setCurrentQuestion] = useState<any>(null)
  const [answer, setAnswer] = useState("")
  const [feedback, setFeedback] = useState<any>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [timeStarted, setTimeStarted] = useState<Date | null>(null)

  // Load session
  useEffect(() => {
    const loadSession = async () => {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("sessions")
        .select("*")
        .eq("id", sessionId)
        .single()

      if (error || !data) {
        toast.error("Session not found!")
        router.push("/dashboard")
        return
      }
      setSession(data)
      // Load first question
      await loadQuestion(data, 1)
    }
    loadSession()
  }, [sessionId])

  const loadQuestion = async (sessionData: any, questionNumber: number) => {
    setIsLoading(true)
    setShowFeedback(false)
    setAnswer("")
    setFeedback(null)

    try {
      const res = await fetch("/api/interview/question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, questionNumber }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setCurrentQuestion(data.question)
      setTimeStarted(new Date())
    } catch (err: any) {
      toast.error(err.message || "Failed to load question")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async () => {
    if (!answer.trim() || answer.length < 5) {
      toast.error("Please write a proper answer!")
      return
    }
    setIsSubmitting(true)
    try {
      const timeTaken = timeStarted
        ? Math.floor((Date.now() - timeStarted.getTime()) / 1000)
        : 0

      const res = await fetch("/api/interview/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: currentQuestion.id,
          sessionId,
          answer,
          timeTaken,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setFeedback(data.feedback)
      setShowFeedback(true)

      // Update session locally
      setSession((prev: any) => ({
        ...prev,
        questions_answered: (prev.questions_answered || 0) + 1,
      }))
    } catch (err: any) {
      toast.error(err.message || "Failed to get feedback")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleNext = async () => {
    const nextQ = (session.questions_answered || 0) + 1

    if (nextQ >= session.total_questions) {
      // Complete interview
      setIsLoading(true)
      try {
        const res = await fetch("/api/interview/complete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId }),
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error)
        router.push("/interview/complete")
      } catch (err: any) {
        toast.error(err.message || "Failed to complete interview")
        setIsLoading(false)
      }
    } else {
      await loadQuestion(session, nextQ + 1)
    }
  }

  if (isLoading && !currentQuestion) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-slate-700 border-t-blue-500" />
        <p className="text-slate-400">Loading question...</p>
      </div>
    )
  }

  if (!session || !currentQuestion) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-slate-400">Loading session...</p>
      </div>
    )
  }

  const questionsAnswered = session.questions_answered || 0
  const totalQuestions = session.total_questions

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <CompanyBadge
          company={session.company_name}
          jobRole={session.job_role}
        />
        <InterviewTimer isActive={!showFeedback} />
      </div>

      <ProgressBar current={questionsAnswered} total={totalQuestions} />

      <QuestionCard
        question={currentQuestion.question_text}
        questionNumber={currentQuestion.question_number}
        interviewType={session.interview_type}
      />

      {!showFeedback ? (
        <AnswerInput
          value={answer}
          onChange={setAnswer}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          language={session.language}
        />
      ) : (
        <div className="space-y-4">
          {feedback && <FeedbackCard feedback={feedback} />}
          <Button
            onClick={handleNext}
            className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-base"
            disabled={isLoading}
          >
            {isLoading
              ? "Loading..."
              : questionsAnswered >= totalQuestions
              ? "Complete Interview 🎉"
              : "Next Question →"}
          </Button>
        </div>
      )}
    </div>
  )
}