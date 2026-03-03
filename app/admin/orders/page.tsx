import { requirePermission } from "@/lib/rbac/require-permission"
import { neon } from "@neondatabase/serverless"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { OrderActionsMenu } from "@/components/admin/order-actions-menu"
import { LocalizedHeader } from "@/components/admin/localized-header"
import { LocalizedText } from "@/components/admin/localized-text"
import { LocalizedInput } from "@/components/admin/localized-input"
import { OrdersTableHeader } from "@/components/admin/orders-table-header"

const dbUrl = process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL
const sql = dbUrl ? neon(dbUrl) : null

export default async function OrdersManagementPage() {
  await requirePermission("orders:read")

  const orders =
    sql
      ? await sql`
          SELECT 
            o.*,
            u.name as user_name,
            u.email as user_email
          FROM orders o
          JOIN users u ON o.user_id = u.id
          ORDER BY o.created_at DESC
          LIMIT 100
        `
      : []

  return (
    <div className="space-y-6">
      <LocalizedHeader titleEn="Orders" titleAr="الطلبات" descEn="Manage customer orders and refunds" descAr="إدارة الطلبات والاستردادات" />

      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <LocalizedInput placeholderEn="Search orders..." placeholderAr="بحث في الطلبات" className="pl-9" />
            </div>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              <LocalizedText en="Filter" ar="تصفية" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <LocalizedText en={`All Orders (${orders.length})`} ar={`جميع الطلبات (${orders.length})`} />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <OrdersTableHeader />
            </TableHeader>
            <TableBody>
              {orders.map((order: any) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">#{order.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{order.user_name}</p>
                      <p className="text-sm text-muted-foreground">{order.user_email}</p>
                    </div>
                  </TableCell>
                  <TableCell>${order.total_amount}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        order.status === "completed"
                          ? "default"
                          : order.status === "cancelled"
                            ? "destructive"
                            : "secondary"
                      }
                    >
                      <LocalizedText
                        en={order.status}
                        ar={
                          order.status === "completed"
                            ? "مكتمل"
                            : order.status === "cancelled"
                              ? "ملغي"
                              : "قيد المعالجة"
                        }
                      />
                    </Badge>
                  </TableCell>
                  <TableCell>{new Date(order.created_at).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/admin/orders/${order.id}`}><LocalizedText en="View" ar="عرض" /></Link>
                      </Button>
                      <OrderActionsMenu orderId={order.id} currentStatus={order.status} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
