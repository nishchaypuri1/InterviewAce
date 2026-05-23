export function parseGeminiJSON<T>(text: string): T {
  try {
    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim()
    return JSON.parse(cleaned) as T
  } catch {
    throw new Error("Failed to parse Gemini response as JSON")
  }
}

export function sanitizeAnswer(answer: string): string {
  return answer.trim().slice(0, 2000)
}