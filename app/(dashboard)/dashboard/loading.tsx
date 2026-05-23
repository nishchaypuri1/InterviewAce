import LoadingSpinner from "@/components/common/LoadingSpinner"

export default function DashboardLoading() {
  return (
    <div className="flex items-center justify-center h-64">
      <LoadingSpinner size="lg" />
    </div>
  )
}
