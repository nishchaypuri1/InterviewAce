"use client"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Brain } from "lucide-react"
import toast from "react-hot-toast"

const schema = z.object({
  full_name: z.string().min(2, "Name too short"),
  email: z.string().email("Valid email required"),
  password: z.string().min(6, "Min 6 characters"),
})
type FormData = z.infer<typeof schema>

export default function SignupPage() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: { data: { full_name: data.full_name } },
    })
    if (error) {
      toast.error(error.message)
    } else {
      toast.success("Account created! Email verify karein.")
      router.push("/dashboard")
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <span className="text-white font-bold text-xl">InterviewAce</span>
          </Link>
          <h1 className="text-2xl font-bold text-white">Free Account Banao!</h1>
          <p className="text-slate-400 mt-1">2 free interviews milte hain — koi card nahi</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="text-sm text-slate-300 mb-1 block">Full Name</label>
              <Input {...register("full_name")} placeholder="Rahul Sharma" className="bg-slate-800 border-slate-700 text-white" />
              {errors.full_name && <p className="text-red-400 text-xs mt-1">{errors.full_name.message}</p>}
            </div>
            <div>
              <label className="text-sm text-slate-300 mb-1 block">Email</label>
              <Input {...register("email")} type="email" placeholder="aapka@email.com" className="bg-slate-800 border-slate-700 text-white" />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="text-sm text-slate-300 mb-1 block">Password</label>
              <Input {...register("password")} type="password" placeholder="••••••••" className="bg-slate-800 border-slate-700 text-white" />
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
            </div>
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={loading}>
              {loading ? "Creating..." : "Create Free Account 🚀"}
            </Button>
          </form>

          <p className="text-center text-slate-400 text-sm mt-4">
            Already account hai?{" "}
            <Link href="/login" className="text-blue-400 hover:underline">Login karo</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
