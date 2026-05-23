import { cn } from "@/lib/utils"
function Separator({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("h-px bg-slate-800 w-full", className)} {...props} />
}
export { Separator }
