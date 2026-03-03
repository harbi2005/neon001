import { Suspense } from "react"
import { neon } from "@neondatabase/serverless"
import { PageHeader } from "@/components/admin/page-header"
import { LessonsTable } from "@/components/admin/lessons-table"
import { Plus } from "lucide-react"
import { requirePermission } from "@/lib/rbac/require-permission"
import { LocalizedHeader } from "@/components/admin/localized-header"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const dbUrl = process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL
const sql = dbUrl ? neon(dbUrl) : null

async function getLessons() {
  try {
    if (!sql) return []
    const result = await sql`
      SELECT 
        l.id,
        l.title_en as "titleEn",
        l.title_ar as "titleAr",
        COALESCE(l.slug, LOWER(REGEXP_REPLACE(l.title_en, '[^a-zA-Z0-9]+', '-', 'g'))) as slug,
        l.course_id as "courseId",
        c.title_en as "courseTitleEn",
        COALESCE(l.status, CASE WHEN c.is_published THEN 'published' ELSE 'draft' END) as status,
        COALESCE(l.content_type, 'video') as "contentType",
        l.order_index as "orderIndex",
        COALESCE(l.duration_minutes, l.duration) as duration,
        COALESCE(l.free_preview, l.is_preview) as "freePreview",
        COALESCE(l.updated_at, l.created_at) as "updatedAt"
      FROM lessons l
      LEFT JOIN courses c ON l.course_id = c.id
      WHERE l.deleted_at IS NULL OR l.deleted_at IS NULL
      ORDER BY COALESCE(l.updated_at, l.created_at) DESC
    `
    return result
  } catch (error) {
    console.error("[v0] Error fetching lessons:", error)
    // Return empty array on error to prevent page crash
    return []
  }
}

export default async function LessonsPage() {
  await requirePermission("lessons:read")
  const lessonsData = await getLessons()

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <LocalizedHeader titleEn="Lessons" titleAr="الدروس" descEn="Manage all lessons across courses" descAr="إدارة جميع الدروس عبر الدورات" />
        <Button asChild>
          <Link href="/admin/lessons/new">
            <Plus className="mr-2 h-4 w-4" />
            New Lesson / درس جديد
          </Link>
        </Button>
      </div>

      <Suspense fallback={<div>Loading...</div>}>
        <LessonsTable data={lessonsData as any} />
      </Suspense>
    </div>
  )
}
