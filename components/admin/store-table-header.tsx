"use client"

import { useLanguage } from "@/lib/language-context"
import { TableHead, TableRow } from "@/components/ui/table"

export function StoreTableHeader() {
  const { language } = useLanguage()
  const ar = language === "ar"
  return (
    <TableRow>
      <TableHead>{ar ? "المعرّف" : "ID"}</TableHead>
      <TableHead>{ar ? "الاسم (إنجليزي)" : "Name (EN)"}</TableHead>
      <TableHead>{ar ? "الفئة" : "Category"}</TableHead>
      <TableHead>{ar ? "السعر" : "Price"}</TableHead>
      <TableHead>{ar ? "النقاط" : "Points"}</TableHead>
      <TableHead>{ar ? "المخزون" : "Stock"}</TableHead>
      <TableHead>{ar ? "الحالة" : "Status"}</TableHead>
      <TableHead>{ar ? "إجراءات" : "Actions"}</TableHead>
    </TableRow>
  )
}
