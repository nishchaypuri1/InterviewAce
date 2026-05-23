"use client"
import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Upload, CheckCircle, X } from "lucide-react"
import toast from "react-hot-toast"

interface Props { onUpload: (url: string) => void }

export default function ResumeUpload({ onUpload }: Props) {
  const [uploading, setUploading] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    if (!file || file.size > 5 * 1024 * 1024) { toast.error("File too large (max 5MB)"); return }
    setUploading(true)
    const formData = new FormData()
    formData.append("resume", file)
    try {
      const res = await fetch("/api/resume/analyze", { method: "POST", body: formData })
      const { url, error } = await res.json()
      if (error) throw new Error(error)
      onUpload(url)
      setFileName(file.name)
      toast.success("Resume uploaded!")
    } catch (err: unknown) {
      toast.error((err as Error).message || "Upload failed")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <input ref={inputRef} type="file" accept=".pdf" className="hidden" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
      {fileName ? (
        <div className="flex items-center gap-2 p-3 bg-slate-800 border border-green-700/50 rounded-lg">
          <CheckCircle className="h-4 w-4 text-green-400" />
          <span className="text-sm text-slate-300 flex-1 truncate">{fileName}</span>
          <button onClick={() => { setFileName(null); onUpload("") }} className="text-slate-500 hover:text-white"><X className="h-4 w-4" /></button>
        </div>
      ) : (
        <Button variant="outline" onClick={() => inputRef.current?.click()} disabled={uploading} className="w-full border-dashed border-slate-700 gap-2">
          <Upload className="h-4 w-4" />
          {uploading ? "Uploading..." : "Upload Resume (PDF)"}
        </Button>
      )}
    </div>
  )
}
