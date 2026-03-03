import { NextResponse } from "next/server"
import { getAllChallenges } from "@/lib/db/queries"

export async function GET() {
  try {
    // Try real data via server query
    const real = await getAllChallenges()
    if (Array.isArray(real) && real.length > 0) {
      return NextResponse.json({ challenges: real })
    }

    // Fallback demo data when DB not configured
    const demo = [
      {
        id: 1,
        title_en: "FizzBuzz Challenge",
        title_ar: "تحدي FizzBuzz",
        description_en: "Print numbers with FizzBuzz rules.",
        description_ar: "اطبع الأعداد وفق قواعد FizzBuzz.",
        type: "coding",
        difficulty: "beginner",
        points: 10,
        time_limit: 15,
      },
      {
        id: 2,
        title_en: "React Quiz",
        title_ar: "اختبار React",
        description_en: "A short quiz about React fundamentals.",
        description_ar: "اختبار قصير عن أساسيات React.",
        type: "quiz",
        difficulty: "intermediate",
        points: 15,
        time_limit: 10,
      },
    ]
    return NextResponse.json({ challenges: demo })
  } catch (error) {
    console.error("[v0] Error in challenges API:", error)
    return NextResponse.json({ error: "Failed to fetch challenges" }, { status: 500 })
  }
}
