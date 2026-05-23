"use client"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white gap-4">
      <h2 className="text-2xl font-bold">Kuch galat ho gaya! 😅</h2>
      <p className="text-slate-400">{error.message || "Unexpected error occurred"}</p>
      <Button onClick={reset}>Try Again</Button>
    </div>
  )
}
