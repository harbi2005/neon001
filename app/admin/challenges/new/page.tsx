import { Suspense } from "react"
import { neon } from "@neondatabase/serverless"
import { ChallengeForm } from "@/components/admin/challenge-form"
import { requirePermission } from "@/lib/rbac/require-permission"
import { LocalizedHeader } from "@/components/admin/localized-header"

const dbUrl = process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL
const sql = dbUrl ? neon(dbUrl) : null

async function getCategories() {
  try {
    if (!sql) {
      return [
        { id: 1, nameEn: "General", nameAr: "عام" },
        { id: 2, nameEn: "Algorithms", nameAr: "الخوارزميات" },
      ]
    }
    const result = await sql`
      SELECT id, name_en as "nameEn", name_ar as "nameAr"
      FROM categories
      ORDER BY name_en ASC
    `
    return result
  } catch (error) {
    console.error("[v0] Error fetching categories:", error)
    return []
  }
}

export default async function NewChallengePage() {
  await requirePermission("challenges:write")
  const categories = await getCategories()

  return (
    <div>
      <LocalizedHeader
        titleEn="Create New Challenge"
        titleAr="إنشاء تحدٍ جديد"
        descEn="Add a new coding challenge"
        descAr="أضف تحديًا برمجيًا جديدًا"
      />

      <Suspense fallback={<div>Loading form...</div>}>
        <ChallengeForm categories={categories as any} />
      </Suspense>
    </div>
  )
}
