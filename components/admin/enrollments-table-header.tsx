"use client"

import { useLanguage } from "@/lib/language-context"
import { TableHead, TableRow } from "@/components/ui/table"

export function EnrollmentsTableHeader() {
  const { language } = useLanguage()
  const ar = language === "ar"
  return (
    <TableRow>
      <TableHead>{ar ? "المعرّف" : "ID"}</TableHead>
      <TableHead>{ar ? "المستخدم" : "User"}</TableHead>
      <TableHead>{ar ? "الدورة" : "Course"}</TableHead>
      <TableHead>{ar ? "التقدّم" : "Progress"}</TableHead>
      <TableHead>{ar ? "المكتمل" : "Completed"}</TableHead>
      <TableHead>{ar ? "آخر دخول" : "Last Access"}</TableHead>
      <TableHead>{ar ? "إجراءات" : "Actions"}</TableHead>
    </TableRow>
  )
}
