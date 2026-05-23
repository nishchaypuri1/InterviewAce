interface Props { company: string; jobRole: string }

export default function CompanyBadge({ company, jobRole }: Props) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
        {company[0]}
      </div>
      <div>
        <p className="text-white text-sm font-medium">{company}</p>
        <p className="text-slate-500 text-xs">{jobRole}</p>
      </div>
    </div>
  )
}
