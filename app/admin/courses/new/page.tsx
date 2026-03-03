import { Suspense } from "react"
import { PageHeader } from "@/components/admin/page-header"
import { CourseForm } from "@/components/admin/course-form"
import { requirePermission } from "@/lib/rbac/require-permission"
import { getAllCategories, getInstructors } from "@/lib/db/queries"
import { LocalizedHeader } from "@/components/admin/localized-header"

export default async function NewCoursePage() {
  await requirePermission("courses:write")

  const categories = await getAllCategories()
  const instructors = await getInstructors()

  if (!instructors || instructors.length === 0) {
    return (
      <div className="p-8">
        <LocalizedHeader titleEn="Create New Course" titleAr="إنشاء دورة جديدة" descEn="Add a new course to the platform" descAr="أضف دورة جديدة إلى المنصة" />
        <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 rounded-lg">
          <p className="font-medium">No instructors available / لا يوجد مدرسون متاحون</p>
          <p className="text-sm mt-1">Please add instructors before creating a course. / يرجى إضافة مدرسين قبل إنشاء دورة.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <LocalizedHeader titleEn="Create New Course" titleAr="إنشاء دورة جديدة" descEn="Add a new course to the platform with complete details" descAr="أضف دورة جديدة إلى المنصة مع التفاصيل الكاملة" />

      <div className="grid gap-8">
        <Suspense fallback={<div className="p-8 text-center text-muted-foreground">Loading form... / جاري تحميل النموذج...</div>}>
          <CourseForm categories={categories as any} instructors={instructors as any} />
        </Suspense>
      </div>
    </div>
  )
}
