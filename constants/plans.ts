export const PLANS = [
  {
    id: "free",
    name: "Free",
    price: 0,
    sessions: 2,
    label: "Free Forever",
    features: [
      "2 mock interviews/month",
      "Basic AI feedback",
      "3 job roles",
      "Email support"
    ],
    popular: false
  },
  {
    id: "starter",
    name: "Starter",
    price: 49,
    sessions: 1,
    label: "Pay Per Use",
    features: [
      "1 interview session",
      "Full AI feedback",
      "All job roles",
      "Score report"
    ],
    popular: false
  },
  {
    id: "basic",
    name: "Basic",
    price: 99,
    sessions: 10,
    label: "Per Month",
    features: [
      "10 sessions/month",
      "Detailed AI feedback",
      "All 30+ job roles",
      "Company specific prep",
      "Progress tracking"
    ],
    popular: false
  },
  {
    id: "pro",
    name: "Pro",
    price: 299,
    sessions: 999,
    label: "Per Month",
    features: [
      "Unlimited sessions",
      "Voice mode",
      "Resume analysis",
      "Hindi support",
      "Priority support",
      "All features"
    ],
    popular: true
  }
]