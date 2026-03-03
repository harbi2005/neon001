import { Suspense } from "react"
import { neon } from "@neondatabase/serverless"
import { PageHeader } from "@/components/admin/page-header"
import { StoreItemForm } from "@/components/admin/store-item-form"
import { requirePermission } from "@/lib/rbac/require-permission"
import { LocalizedHeader } from "@/components/admin/localized-header"

const dbUrl = process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL
const sql = dbUrl ? neon(dbUrl) : null

async function getCategories() {
  try {
    if (!sql) {
      return [
        { id: 1, nameEn: "General", nameAr: "عام" },
        { id: 2, nameEn: "Accessories", nameAr: "اكسسوارات" },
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

export default async function NewStoreItemPage() {
  await requirePermission("store:write")
  const categories = await getCategories()

  return (
    <div>
      <LocalizedHeader
        titleEn="Create New Store Item"
        titleAr="إنشاء منتج جديد"
        descEn="Add a new product to the store"
        descAr="أضف منتجًا جديدًا إلى المتجر"
      />

      <Suspense fallback={<div>Loading form...</div>}>
        <StoreItemForm categories={categories as any} />
      </Suspense>
    </div>
  )
}
