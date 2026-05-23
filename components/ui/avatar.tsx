import * as React from "react"
import { cn } from "@/lib/utils"

function Avatar({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full", className)} {...props}>{children}</div>
}
function AvatarFallback({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex h-full w-full items-center justify-center bg-blue-600 text-white text-sm font-bold", className)} {...props}>{children}</div>
}
export { Avatar, AvatarFallback }
