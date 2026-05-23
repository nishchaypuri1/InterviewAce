"use client"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import VoiceRecorder from "./VoiceRecorder"
import { UI_TEXT } from "@/constants/languages"

interface Props {
  value: string
  onChange: (v: string) => void
  onSubmit: () => void
  isSubmitting: boolean
  language: string
}

export default function AnswerInput({ value, onChange, onSubmit, isSubmitting, language }: Props) {
  const t = UI_TEXT[language as keyof typeof UI_TEXT] || UI_TEXT.english

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm text-slate-400">{t.yourAnswer}</label>
        <VoiceRecorder onResult={(text) => onChange(value + " " + text)} language={language} />
      </div>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t.typeAnswer}
        className="min-h-[150px] bg-slate-800 border-slate-700 text-white text-sm"
      />
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">{value.length} / 2000</span>
        <Button
          onClick={onSubmit}
          disabled={isSubmitting || value.trim().length < 10}
          className="bg-blue-600 hover:bg-blue-700"
        >
          {isSubmitting ? "Evaluating..." : t.submitAnswer}
        </Button>
      </div>
    </div>
  )
}
