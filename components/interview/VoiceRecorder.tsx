"use client"
import { useVoiceInput } from "@/hooks/useVoiceInput"
import { Button } from "@/components/ui/button"
import { Mic, MicOff } from "lucide-react"

interface Props { onResult: (text: string) => void; language: string }

export default function VoiceRecorder({ onResult, language }: Props) {
  const { isListening, isSupported, startListening, stopListening } = useVoiceInput(onResult)

  if (!isSupported) return null

  return (
    <Button
      type="button"
      size="sm"
      variant={isListening ? "destructive" : "outline"}
      onClick={isListening ? stopListening : startListening}
      className="gap-1.5"
    >
      {isListening ? <><MicOff className="h-3.5 w-3.5" /> Stop</> : <><Mic className="h-3.5 w-3.5" /> Voice</>}
    </Button>
  )
}
