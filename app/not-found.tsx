import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white gap-6">
      <h1 className="text-6xl font-bold text-blue-500">404</h1>
      <h2 className="text-2xl font-semibold">Page nahi mili!</h2>
      <p className="text-slate-400">Yeh page exist nahi karta ya delete ho gaya hai.</p>
      <Link href="/">
        <Button>Ghar Wapas Jao</Button>
      </Link>
    </div>
  )
}
