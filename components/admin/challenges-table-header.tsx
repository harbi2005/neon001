"use client"

import { useLanguage } from "@/lib/language-context"
import { TableHead, TableRow } from "@/components/ui/table"

export function ChallengesTableHeader() {
  const { language } = useLanguage()
  const ar = language === "ar"
  return (
    <TableRow>
      <TableHead>{ar ? "المعرّف" : "ID"}</TableHead>
      <TableHead>{ar ? "العنوان (إنجليزي)" : "Title (EN)"}</TableHead>
      <TableHead>{ar ? "النوع" : "Type"}</TableHead>
      <TableHead>{ar ? "الصعوبة" : "Difficulty"}</TableHead>
      <TableHead>{ar ? "النقاط" : "Points"}</TableHead>
      <TableHead>{ar ? "الإرسالات" : "Submissions"}</TableHead>
      <TableHead>{ar ? "الحالة" : "Status"}</TableHead>
      <TableHead>{ar ? "إجراءات" : "Actions"}</TableHead>
    </TableRow>
  )
}
