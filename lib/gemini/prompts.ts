export function getQuestionPrompt({
  jobRole,
  interviewType,
  companyName,
  language,
  questionNumber,
  totalQuestions,
  previousQuestions
}: {
  jobRole: string
  interviewType: string
  companyName: string
  language: string
  questionNumber: number
  totalQuestions: number
  previousQuestions: string[]
}) {
  return `You are a senior interviewer at ${companyName} India.
Conducting a ${interviewType} interview for ${jobRole} position.
Language: ${language}

Already asked questions (DO NOT repeat these):
${previousQuestions.map((q, i) => `${i + 1}. ${q}`).join("\n")}

Rules:
- Ask exactly ONE question
- Question ${questionNumber} of ${totalQuestions} — make it progressively harder
- HR type: behavioral, situational, culture fit
- Technical type: coding concepts, problem solving, system design
- Mixed type: alternate HR and technical
- If language is hindi: respond in Hindi/Hinglish
- Return ONLY the question text, nothing else, no numbering`
}

export function getFeedbackPrompt({
  jobRole,
  companyName,
  question,
  answer
}: {
  jobRole: string
  companyName: string
  question: string
  answer: string
}) {
  return `Evaluate this interview answer strictly.

Role: ${jobRole}
Company: ${companyName}
Question: ${question}
Candidate Answer: ${answer}

Return ONLY valid JSON (no markdown, no backticks, no extra text):
{
  "score": <number 1-10>,
  "strengths": "<one sentence about what was good>",
  "weaknesses": "<one sentence about what was missing>",
  "better_answer": "<model answer in 3-4 sentences>",
  "tip": "<one specific actionable improvement tip>"
}`
}

export function getSummaryPrompt({
  jobRole,
  companyName,
  questionsAndAnswers
}: {
  jobRole: string
  companyName: string
  questionsAndAnswers: { question: string; answer: string; score: number }[]
}) {
  return `Analyze this complete interview for ${jobRole} at ${companyName}.

Interview Data:
${questionsAndAnswers.map((qa, i) =>
  `Q${i + 1}: ${qa.question}\nAnswer: ${qa.answer}\nScore: ${qa.score}/10`
).join("\n\n")}

Return ONLY valid JSON (no markdown, no backticks):
{
  "overall_score": <average score rounded to 1 decimal>,
  "overall_feedback": "<2-3 sentence summary of performance>",
  "top_strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "areas_to_improve": ["<area 1>", "<area 2>", "<area 3>"],
  "recommended_resources": ["<resource 1>", "<resource 2>", "<resource 3>"],
  "hiring_likelihood": "<Very Low | Low | Medium | High | Very High>"
}`
}