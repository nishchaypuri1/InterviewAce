import SetupForm from "@/components/interview/SetupForm"

export default function InterviewSetupPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">New Interview Setup</h1>
        <p className="text-slate-400 mt-1">Choose your preferences and start AI interview</p>
      </div>
      <SetupForm />
    </div>
  )
}