"use client"
import * as React from "react"
import { cn } from "@/lib/utils"
import { ChevronDown } from "lucide-react"

const AccordionContext = React.createContext<{ open: string; toggle: (v: string) => void }>({ open: "", toggle: () => {} })
const AccordionItemContext = React.createContext<string>("")

function Accordion({ children, className }: { children: React.ReactNode; className?: string }) {
  const [open, setOpen] = React.useState("")
  return (
    <AccordionContext.Provider value={{ open, toggle: (v) => setOpen(open === v ? "" : v) }}>
      <div className={className}>{children}</div>
    </AccordionContext.Provider>
  )
}

function AccordionItem({ value, children, className }: { value: string; children: React.ReactNode; className?: string }) {
  return (
    <AccordionItemContext.Provider value={value}>
      <div className={className}>{children}</div>
    </AccordionItemContext.Provider>
  )
}

function AccordionTrigger({ children, className }: { children: React.ReactNode; className?: string }) {
  const { open, toggle } = React.useContext(AccordionContext)
  const value = React.useContext(AccordionItemContext)
  return (
    <button
      className={cn("flex w-full items-center justify-between py-4 text-sm font-medium transition-all", className)}
      onClick={() => toggle(value)}
    >
      {children}
      <ChevronDown className={cn("h-4 w-4 shrink-0 transition-transform duration-200", open === value && "rotate-180")} />
    </button>
  )
}

function AccordionContent({ children, className }: { children: React.ReactNode; className?: string }) {
  const { open } = React.useContext(AccordionContext)
  const value = React.useContext(AccordionItemContext)
  if (open !== value) return null
  return <div className={cn("overflow-hidden text-sm pb-4", className)}>{children}</div>
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
