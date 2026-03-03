"use client"

import { useLanguage } from "@/lib/language-context"
import { TableHead, TableRow } from "@/components/ui/table"

export function OrdersTableHeader() {
  const { language } = useLanguage()
  const ar = language === "ar"
  return (
    <TableRow>
      <TableHead>{ar ? "رقم الطلب" : "Order ID"}</TableHead>
      <TableHead>{ar ? "العميل" : "Customer"}</TableHead>
      <TableHead>{ar ? "الإجمالي" : "Total"}</TableHead>
      <TableHead>{ar ? "الحالة" : "Status"}</TableHead>
      <TableHead>{ar ? "التاريخ" : "Date"}</TableHead>
      <TableHead>{ar ? "إجراءات" : "Actions"}</TableHead>
    </TableRow>
  )
}
