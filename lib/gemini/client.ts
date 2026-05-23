import Groq from "groq-sdk"

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
})

export async function generateWithRetry(prompt: string, retries = 2): Promise<string> {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 1000,
        temperature: 0.7,
      })
      return response.choices[0].message.content || ""
    } catch (err: any) {
      console.error("Groq error:", err.message)
      if (i === retries - 1) throw err
      await new Promise(res => setTimeout(res, 2000 * (i + 1)))
    }
  }
  throw new Error("Failed after retries")
}