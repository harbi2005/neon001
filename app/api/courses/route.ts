"use server"

import { neon } from "@neondatabase/serverless"

const dbUrl = process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL
const sql = dbUrl ? neon(dbUrl) : null

export async function GET() {
  try {
    if (!sql) {
      const demo = [
        {
          id: 1,
          title_en: "Intro to Web Development",
          title_ar: "مقدمة في تطوير الويب",
          instructor_name: "Neon Instructor",
          category_name_en: "Web",
          category_name_ar: "الويب",
          difficulty: "beginner",
          duration: 3600,
          rating: 4.8,
          enrollment_count: 1200,
          thumbnail_url: null,
          is_free: true,
          price: 0,
        },
        {
          id: 2,
          title_en: "Advanced React Patterns",
          title_ar: "أنماط React المتقدمة",
          instructor_name: "Neon Instructor",
          category_name_en: "Frontend",
          category_name_ar: "الواجهة الأمامية",
          difficulty: "intermediate",
          duration: 5400,
          rating: 4.6,
          enrollment_count: 850,
          thumbnail_url: null,
          is_free: false,
          price: 199,
        },
      ]
      return Response.json(demo)
    }
    const courses = await sql`
      SELECT 
        c.*,
        u.name as instructor_name,
        cat.name_en as category_name_en,
        cat.name_ar as category_name_ar
      FROM courses c
      JOIN users u ON c.instructor_id = u.id
      LEFT JOIN categories cat ON c.category_id = cat.id
      WHERE c.is_published = true
      ORDER BY c.created_at DESC
    `

    return Response.json(courses)
  } catch (error) {
    console.error("[v0] Error fetching courses:", error)
    return Response.json({ error: "Failed to fetch courses" }, { status: 500 })
  }
}
