"use client"
import { useState } from "react"
import { useUser } from "@/hooks/useUser"
import { useUserStore } from "@/store/userStore"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { formatDate } from "@/lib/utils"
import toast from "react-hot-toast"
import Link from "next/link"

export default function ProfilePage() {
  const { profile } = useUser()
  const { updateProfile } = useUserStore()
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(profile?.full_name || "")
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { error } = await supabase.from("profiles").update({ full_name: name }).eq("id", user.id)
    if (error) {
      toast.error("Update failed")
    } else {
      updateProfile({ full_name: name })
      toast.success("Profile updated!")
      setEditing(false)
    }
    setSaving(false)
  }

  if (!profile) return <div className="flex justify-center h-48 items-center"><div className="animate-spin rounded-full h-8 w-8 border-2 border-slate-700 border-t-blue-500" /></div>

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-white">Profile</h1>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {profile.full_name?.[0]?.toUpperCase() || "U"}
          </div>
          <div>
            <h2 className="text-white text-lg font-semibold">{profile.full_name || "User"}</h2>
            <p className="text-slate-400 text-sm">{profile.email}</p>
          </div>
        </div>

        {editing ? (
          <div className="flex gap-2">
            <Input value={name} onChange={(e) => setName(e.target.value)} className="bg-slate-800 border-slate-700 text-white" placeholder="Full name" />
            <Button onClick={handleSave} disabled={saving} className="bg-blue-600 hover:bg-blue-700">{saving ? "..." : "Save"}</Button>
            <Button variant="outline" onClick={() => setEditing(false)} className="border-slate-700">Cancel</Button>
          </div>
        ) : (
          <Button variant="outline" onClick={() => setEditing(true)} className="border-slate-700 text-slate-300">Edit Name</Button>
        )}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
        <h3 className="text-white font-semibold">Plan Details</h3>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Current Plan</span>
          <Badge className={profile.plan_type === "pro" ? "bg-blue-600" : "bg-slate-700"}>
            {profile.plan_type.toUpperCase()}
          </Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Sessions Used</span>
          <span className="text-white">{profile.sessions_used} / {profile.plan_type === "pro" ? "∞" : profile.sessions_limit}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Member Since</span>
          <span className="text-white">{formatDate(profile.created_at)}</span>
        </div>
        {profile.plan_type !== "pro" && (
          <Link href="/pricing">
            <Button className="w-full bg-blue-600 hover:bg-blue-700 mt-2">Upgrade to Pro ✨</Button>
          </Link>
        )}
      </div>
    </div>
  )
}
