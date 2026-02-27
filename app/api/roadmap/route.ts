import { streamText, Output } from "ai"
import { z } from "zod"
import { createClient } from "@/lib/supabase/server"

const roadmapSchema = z.object({
  phases: z.array(
    z.object({
      title: z.string(),
      duration: z.string(),
      focus: z.string(),
      tasks: z.array(z.string()),
      outcome: z.string(),
    })
  ),
})

export async function POST(req: Request) {
  const { goal, skills, codingScore, aptitudeScore, communicationScore } = await req.json()

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const result = streamText({
    model: "openai/gpt-5-mini",
    system: `You are a placement readiness career coach AI. Generate a detailed, personalized study roadmap for students preparing for campus placements. The roadmap should have 4-6 phases, each with specific tasks, timelines, and outcomes. Be practical and actionable. Respond with a JSON object matching the schema.`,
    prompt: `Student Profile:
- Career Goal: ${goal}
- Skills to develop: ${skills.join(", ")}
- Current Scores: Coding ${codingScore}%, Aptitude ${aptitudeScore}%, Communication ${communicationScore}%

Generate a personalized placement preparation roadmap with 4-6 phases. Each phase should have a title, duration (e.g., "Week 1-2"), focus area, 3-5 actionable tasks, and an expected outcome. Tailor tasks based on the student's weak areas and career goal.`,
    output: Output.object({ schema: roadmapSchema }),
  })

  const response = result.toUIMessageStreamResponse()

  // Save roadmap to DB in background (non-blocking)
  if (user) {
    result.object.then(async (obj) => {
      if (obj) {
        await supabase.from("roadmaps").upsert(
          {
            user_id: user.id,
            goal,
            skills,
            roadmap_json: obj.phases,
          },
          { onConflict: "user_id" }
        )
      }
    }).catch(() => {})
  }

  return response
}
