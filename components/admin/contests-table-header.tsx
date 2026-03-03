"use client"

import { useLanguage } from "@/lib/language-context"
import { TableHead, TableRow } from "@/components/ui/table"

export function ContestsTableHeader() {
  const { language } = useLanguage()
  const ar = language === "ar"
  return (
    <TableRow>
      <TableHead>{ar ? "المعرّف" : "ID"}</TableHead>
      <TableHead>{ar ? "العنوان (إنجليزي)" : "Title (EN)"}</TableHead>
      <TableHead>{ar ? "تاريخ البدء" : "Start Date"}</TableHead>
      <TableHead>{ar ? "تاريخ الانتهاء" : "End Date"}</TableHead>
      <TableHead>{ar ? "المشاركون" : "Participants"}</TableHead>
      <TableHead>{ar ? "الحالة" : "Status"}</TableHead>
      <TableHead>{ar ? "إجراءات" : "Actions"}</TableHead>
    </TableRow>
  )
}
