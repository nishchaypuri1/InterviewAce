import Link from "next/link"
import { Brain } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-blue-600 rounded-lg">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <span className="text-white font-bold">InterviewAce</span>
            </Link>
            <p className="text-slate-400 text-sm">
              India ka #1 AI Interview Preparation Platform
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Product</h4>
            <ul className="space-y-2">
              {["Features", "Pricing", "How it Works"].map(item => (
                <li key={item}>
                  <Link href="#" className="text-slate-400 hover:text-white text-sm transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Company</h4>
            <ul className="space-y-2">
              {["About", "Blog", "Contact"].map(item => (
                <li key={item}>
                  <Link href="#" className="text-slate-400 hover:text-white text-sm transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Legal</h4>
            <ul className="space-y-2">
              {["Privacy Policy", "Terms of Service", "Refund Policy"].map(item => (
                <li key={item}>
                  <Link href="#" className="text-slate-400 hover:text-white text-sm transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-8 pt-8 text-center">
          <p className="text-slate-400 text-sm">© 2024 InterviewAce. Made with ❤️ in India 🇮🇳</p>
        </div>
      </div>
    </footer>
  )
}