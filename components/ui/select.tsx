"use client"
import * as React from "react"
import { cn } from "@/lib/utils"
import { ChevronDown } from "lucide-react"

interface SelectProps {
  value: string
  onValueChange: (value: string) => void
  children: React.ReactNode
}

const SelectContext = React.createContext<{ value: string; onValueChange: (v: string) => void; close: () => void }>({ value: "", onValueChange: () => {}, close: () => {} })

function Select({ value, onValueChange, children }: SelectProps) {
  const [open, setOpen] = React.useState(false)
  return (
    <SelectContext.Provider value={{ value, onValueChange, close: () => setOpen(false) }}>
      <div className="relative" onClick={() => setOpen(!open)}>{children}</div>
      {open && <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />}
    </SelectContext.Provider>
  )
}

function SelectTrigger({ children, className }: { children: React.ReactNode; className?: string }) {
  const { value } = React.useContext(SelectContext)
  return (
    <button className={cn("flex h-10 w-full items-center justify-between rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white", className)}>
      {children}
      <ChevronDown className="h-4 w-4 opacity-50" />
    </button>
  )
}

function SelectValue({ placeholder }: { placeholder?: string }) {
  const { value } = React.useContext(SelectContext)
  return <span>{value || placeholder}</span>
}

function SelectContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("absolute top-full mt-1 z-50 w-full rounded-md border border-slate-700 bg-slate-800 shadow-lg max-h-60 overflow-auto", className)}>
      {children}
    </div>
  )
}

function SelectItem({ value, children }: { value: string; children: React.ReactNode }) {
  const { onValueChange, close } = React.useContext(SelectContext)
  return (
    <div
      className="px-3 py-2 text-sm text-white hover:bg-slate-700 cursor-pointer"
      onClick={(e) => { e.stopPropagation(); onValueChange(value); close() }}
    >
      {children}
    </div>
  )
}

export { Select, SelectTrigger, SelectValue, SelectContent, SelectItem }
