"use client"

import { useLanguage } from "@/lib/language-context"
import { TableHead, TableRow } from "@/components/ui/table"

export function AuditLogsTableHeader() {
  const { language } = useLanguage()
  const ar = language === "ar"
  return (
    <TableRow>
      <TableHead>{ar ? "الوقت" : "Timestamp"}</TableHead>
      <TableHead>{ar ? "المستخدم" : "User"}</TableHead>
      <TableHead>{ar ? "الإجراء" : "Action"}</TableHead>
      <TableHead>{ar ? "المورد" : "Resource"}</TableHead>
      <TableHead>{ar ? "معرّف المورد" : "Resource ID"}</TableHead>
      <TableHead>{ar ? "عنوان IP" : "IP Address"}</TableHead>
    </TableRow>
  )
}
