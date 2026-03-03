"use client"

import { useLanguage } from "@/lib/language-context"
import { TableHead, TableRow } from "@/components/ui/table"

export function CertificatesTableHeader() {
  const { language } = useLanguage()
  const ar = language === "ar"
  return (
    <TableRow>
      <TableHead>{ar ? "رقم الشهادة" : "Certificate #"}</TableHead>
      <TableHead>{ar ? "المستخدم" : "User"}</TableHead>
      <TableHead>{ar ? "العنوان" : "Title"}</TableHead>
      <TableHead>{ar ? "عن" : "For"}</TableHead>
      <TableHead>{ar ? "الحالة" : "Status"}</TableHead>
      <TableHead>{ar ? "تاريخ الإصدار" : "Issued"}</TableHead>
      <TableHead>{ar ? "إجراءات" : "Actions"}</TableHead>
    </TableRow>
  )
}
