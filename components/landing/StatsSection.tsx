"use client"

const stats = [
  { value: "50,000+", label: "Mock Interviews" },
  { value: "95%", label: "User Satisfaction" },
  { value: "30+", label: "Job Roles" },
  { value: "20+", label: "Top Companies" }
]

export default function StatsSection() {
  return (
    <section className="bg-slate-900 border-y border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              
              
              
              className="text-center"
            >
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-slate-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}