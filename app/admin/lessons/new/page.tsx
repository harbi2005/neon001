import { Suspense } from "react"
import { neon } from "@neondatabase/serverless"
import { PageHeader } from "@/components/admin/page-header"
import { LessonForm } from "@/components/admin/lesson-form"
import { requirePermission } from "@/lib/rbac/require-permission"

const dbUrl = process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL
const sql = dbUrl ? neon(dbUrl) : null

async function getCourses() {
  try {
    if (!sql)
      return [
        { id: 101, titleEn: "Demo Course", titleAr: "دورة تجريبية", isPublished: true },
        { id: 102, titleEn: "Sample Course", titleAr: "دورة مثال", isPublished: true },
      ]
    const result = await sql`
      SELECT id, title_en as "titleEn", title_ar as "titleAr", is_published as "isPublished"
      FROM courses
      WHERE is_published = true
      ORDER BY title_en ASC
    `
    return result
  } catch (error) {
    console.error("[v0] Error fetching courses:", error)
    return []
  }
}

export default async function NewLessonPage() {
  await requirePermission("lessons:write")
  const coursesData = await getCourses()

  return (
    <div>
      <PageHeader
        title="Create New Lesson"
        description="Add a new lesson to a course"
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Lessons", href: "/admin/lessons" },
          { label: "New" },
        ]}
      />

      <Suspense fallback={<div>Loading form...</div>}>
        <LessonForm courses={coursesData as any} />
      </Suspense>
    </div>
  )
}
