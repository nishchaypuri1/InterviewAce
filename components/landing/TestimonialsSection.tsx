"use client"
import { Star } from "lucide-react"

const testimonials = [
  { name: "Rahul Sharma", role: "Software Engineer at TCS", text: "InterviewAce ne meri poori preparation badal di! 3 baar fail hone ke baad finally TCS mein select hua.", rating: 5, avatar: "RS" },
  { name: "Priya Gupta", role: "HR Executive at Infosys", text: "Voice mode bohot realistic hai. Real interview jaisa feel hota hai. Highly recommend!", rating: 5, avatar: "PG" },
  { name: "Amit Kumar", role: "Data Analyst at Flipkart", text: "Hindi support ki wajah se mujhe bohot help mili. Mere jaise tier-2 city students ke liye perfect app!", rating: 5, avatar: "AK" },
  { name: "Sneha Patel", role: "MBA Fresher at Deloitte", text: "Case study aur HR questions dono ke liye practice kar sakta hai. Ek hi platform mein sab kuch!", rating: 4, avatar: "SP" },
  { name: "Vikash Singh", role: "DevOps Engineer at Wipro", text: "Company-specific prep feature is amazing! TCS ke liye alag questions, Wipro ke liye alag. Bohot helpful!", rating: 5, avatar: "VS" },
  { name: "Ananya Roy", role: "Frontend Developer at Zomato", text: "Sirf ₹299 mein unlimited practice! Coaching center wale 5000 lete hain. InterviewAce much better!", rating: 5, avatar: "AR" },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Students Jo Apni Dream Job Mein Hain 🎉
          </h2>
          <p className="text-slate-400">Join thousands of successful job seekers</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
