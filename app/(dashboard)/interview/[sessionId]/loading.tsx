import LoadingSpinner from "@/components/common/LoadingSpinner"

export default function SessionLoading() {
  return (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <LoadingSpinner size="lg" />
      <p className="text-slate-400">Interview load ho rahi hai...</p>
    </div>
  )
}
