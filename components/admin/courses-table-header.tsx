"use client"

import { useLanguage } from "@/lib/language-context"
import { TableHead, TableRow } from "@/components/ui/table"

export function CoursesTableHeader() {
  const { language } = useLanguage()
  const ar = language === "ar"
  return (
    <TableRow>
      <TableHead>{ar ? "المعرّف" : "ID"}</TableHead>
      <TableHead>{ar ? "العنوان (إنجليزي)" : "Title (EN)"}</TableHead>
      <TableHead>{ar ? "المدرّس" : "Instructor"}</TableHead>
      <TableHead>{ar ? "الفئة" : "Category"}</TableHead>
      <TableHead>{ar ? "الدروس" : "Lessons"}</TableHead>
      <TableHead>{ar ? "الاشتراكات" : "Enrollments"}</TableHead>
      <TableHead>{ar ? "الحالة" : "Status"}</TableHead>
      <TableHead>{ar ? "إجراءات" : "Actions"}</TableHead>
    </TableRow>
  )
}
