import LoadingSpinner from "@/components/common/LoadingSpinner"

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-950">
      <LoadingSpinner size="lg" />
    </div>
  )
}
