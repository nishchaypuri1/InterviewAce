"use client"
import * as React from "react"

function TooltipProvider({ children }: { children: React.ReactNode }) { return <>{children}</> }
function Tooltip({ children }: { children: React.ReactNode }) { return <div className="relative inline-block">{children}</div> }
function TooltipTrigger({ children, asChild }: { children: React.ReactNode; asChild?: boolean }) { return <>{children}</> }
function TooltipContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={`absolute z-50 px-2 py-1 text-xs bg-slate-800 text-white rounded border border-slate-700 whitespace-nowrap bottom-full mb-1 left-1/2 -translate-x-1/2 ${className || ""}`}>{children}</div>
}
export { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent }
