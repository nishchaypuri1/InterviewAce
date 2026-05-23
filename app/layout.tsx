import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "react-hot-toast"
import { Analytics } from "@vercel/analytics/react"
import ErrorBoundary from "@/components/common/ErrorBoundary"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "InterviewAce - India's #1 AI Interview Preparation Platform",
  description: "Practice mock interviews with AI, get real-time feedback, and land your dream job. Starting at just ₹49!",
  keywords: "interview preparation, mock interview, AI interview, TCS interview, Infosys interview, job preparation India",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={inter.className}>
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#1e293b",
              color: "#fff",
              border: "1px solid #334155",
            },
          }}
        />
        <Analytics />
      </body>
    </html>
  )
}
