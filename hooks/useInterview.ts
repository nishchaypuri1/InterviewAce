"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useInterviewStore } from "@/store/interviewStore"
import { Feedback } from "@/types/interview"
import toast from "react-hot-toast"

export function useInterview() {
  const router = useRouter()
  const {
    currentSession,
    currentQuestion,
    questions,
    setSession,
    setCurrentQuestion,
    addQuestion,
    setCurrentFeedback,
    setSummary,
    setLoading,
    setSubmitting,
    resetInterview
  } = useInterviewStore()

  const [answer, setAnswer] = useState("")

  const createSession = async (data: {
    jobRole: string
    interviewType: string
    companyName: string
    language: string
    resumeUrl?: string
  }) => {
    setLoading(true)
    try {
      const res = await fetch("/api/interview/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setSession(json.session)
      router.push(`/interview/${json.session.id}`)
    } catch (err: any) {
      toast.error(err.message || "Failed to create interview")
    } finally {
      setLoading(false)
    }
  }

  const getNextQuestion = async (sessionId: string, questionNumber: number) => {
    setLoading(true)
    try {
      const res = await fetch("/api/interview/question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, questionNumber })
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setCurrentQuestion(json.question)
      addQuestion(json.question)
      setCurrentFeedback(null)
      setAnswer("")
    } catch (err: any) {
      toast.error(err.message || "Failed to get question")
    } finally {
      setLoading(false)
    }
  }

  const submitAnswer = async (timeTaken?: number): Promise<Feedback | null> => {
    if (!currentQuestion || !currentSession) return null
    if (answer.trim().length < 10) {
      toast.error("Answer too short!")
      return null
    }
    setSubmitting(true)
    try {
      const res = await fetch("/api/interview/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: currentQuestion.id,
          sessionId: currentSession.id,
          answer: answer.trim(),
          timeTaken
        })
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setCurrentFeedback(json.feedback)
      return json.feedback
    } catch (err: any) {
      toast.error(err.message || "Failed to get feedback")
      return null
    } finally {
      setSubmitting(false)
    }
  }

  const completeInterview = async (sessionId: string) => {
    setLoading(true)
    try {
      const res = await fetch("/api/interview/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId })
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setSummary(json.summary)
      router.push("/interview/complete")
    } catch (err: any) {
      toast.error(err.message || "Failed to complete interview")
    } finally {
      setLoading(false)
    }
  }

  return {
    currentSession,
    currentQuestion,
    questions,
    answer,
    setAnswer,
    createSession,
    getNextQuestion,
    submitAnswer,
    completeInterview,
    resetInterview
  }
}