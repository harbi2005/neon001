import { requirePermission } from "@/lib/rbac/require-permission"
import { neon } from "@neondatabase/serverless"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Search, Filter, DollarSign } from "lucide-react"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { LocalizedHeader } from "@/components/admin/localized-header"
import { LocalizedText } from "@/components/admin/localized-text"
import { LocalizedInput } from "@/components/admin/localized-input"
import { StoreTableHeader } from "@/components/admin/store-table-header"

const dbUrl = process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL
const sql = dbUrl ? neon(dbUrl) : null

export default async function StoreManagementPage() {
  await requirePermission("store:read")

  const items =
    sql
      ? await sql`
          SELECT 
            s.*,
            cat.name_en as category_name
          FROM store_items s
          LEFT JOIN categories cat ON s.category_id = cat.id
          ORDER BY s.created_at DESC
        `
      : []

  const stats =
    sql
      ? await sql`
          SELECT 
            SUM(total_amount::numeric) as total_revenue,
            COUNT(*) as total_orders
          FROM orders
          WHERE status = 'completed'
        `
      : [{ total_revenue: 0, total_orders: 0 }]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <LocalizedHeader titleEn="Store Management" titleAr="إدارة المتجر" descEn="Manage products and inventory" descAr="إدارة المنتجات والمخزون" />
        <Button asChild>
          <Link href="/admin/store/new">
            <Plus className="mr-2 h-4 w-4" />
            <LocalizedText en="Add Product" ar="إضافة منتج" />
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              <LocalizedText en="Total Revenue" ar="إجمالي الإيرادات" />
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats[0]?.total_revenue || 0}</div>
            <p className="text-xs text-muted-foreground">
              <LocalizedText en="From completed orders" ar="من الطلبات المكتملة" />
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              <LocalizedText en="Total Orders" ar="إجمالي الطلبات" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats[0]?.total_orders || 0}</div>
            <p className="text-xs text-muted-foreground">
              <LocalizedText en="All time" ar="كافة الفترات" />
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <LocalizedInput placeholderEn="Search products..." placeholderAr="بحث عن منتجات" className="pl-9" />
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
            <LocalizedText en={`Products (${items.length})`} ar={`المنتجات (${items.length})`} />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <StoreTableHeader />
            </TableHeader>
            <TableBody>
              {items.map((item: any) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell>{item.name_en}</TableCell>
                  <TableCell><LocalizedText en={item.category_name || "None"} ar={item.category_name || "بدون"} /></TableCell>
                  <TableCell>${item.price}</TableCell>
                  <TableCell>{item.points_cost || "-"}</TableCell>
                  <TableCell>{item.stock}</TableCell>
                  <TableCell>
                    <Badge variant={item.is_active ? "default" : "secondary"}>
                      <LocalizedText en={item.is_active ? "Active" : "Inactive"} ar={item.is_active ? "نشط" : "معطّل"} />
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/admin/store/${item.id}`}><LocalizedText en="Edit" ar="تعديل" /></Link>
                    </Button>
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
