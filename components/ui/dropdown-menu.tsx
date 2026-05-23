"use client"
import * as React from "react"
import { cn } from "@/lib/utils"

function DropdownMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="relative inline-block" onClick={() => setOpen(!open)}>
      {open && <div className="fixed inset-0 z-40" onClick={(e) => { e.stopPropagation(); setOpen(false) }} />}
      {children}
    </div>
  )
}
function DropdownMenuTrigger({ children, asChild }: { children: React.ReactNode; asChild?: boolean }) { return <>{children}</> }
function DropdownMenuContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("absolute right-0 top-full mt-1 z-50 min-w-40 rounded-md border border-slate-700 bg-slate-800 p-1 shadow-lg", className)}>{children}</div>
}
function DropdownMenuItem({ children, className, onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) {
  return <div className={cn("px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 cursor-pointer rounded", className)} onClick={onClick}>{children}</div>
}
export { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem }
