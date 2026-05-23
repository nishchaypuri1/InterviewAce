"use client"
import { Button } from "@/components/ui/button"

interface Props {
  language: "english" | "hindi"
  onChange: (lang: "english" | "hindi") => void
}

export default function LanguageToggle({ language, onChange }: Props) {
  return (
    <div className="flex gap-2 bg-slate-800 p-1 rounded-lg">
      <Button
        size="sm"
        variant={language === "english" ? "default" : "ghost"}
        onClick={() => onChange("english")}
        className="text-xs"
      >
        🇬🇧 English
      </Button>
      <Button
        size="sm"
        variant={language === "hindi" ? "default" : "ghost"}
        onClick={() => onChange("hindi")}
        className="text-xs"
      >
        🇮🇳 Hindi
      </Button>
    </div>
  )
}