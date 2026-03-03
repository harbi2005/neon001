import { requirePermission } from "@/lib/rbac/require-permission"
import { neon } from "@neondatabase/serverless"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { LocalizedHeader } from "@/components/admin/localized-header"
import { EnrollmentsTableHeader } from "@/components/admin/enrollments-table-header"

const dbUrl = process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL
const sql = dbUrl ? neon(dbUrl) : null

export default async function EnrollmentsManagementPage() {
  await requirePermission("enrollments:read")

  const enrollments =
    sql
      ? await sql`
          SELECT 
            e.*,
            u.name as user_name,
            u.email as user_email,
            c.title_en as course_title
          FROM enrollments e
          JOIN users u ON e.user_id = u.id
          JOIN courses c ON e.course_id = c.id
          ORDER BY e.updated_at DESC NULLS LAST, e.created_at DESC
          LIMIT 100
        `
      : []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <LocalizedHeader titleEn="Enrollments" titleAr="الاشتراكات" descEn="Manage course enrollments and progress" descAr="إدارة اشتراكات الدورات والتقدم" />
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search by user or course... / بحث بالمستخدم أو الدورة" className="pl-9" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Enrollments ({enrollments.length}) / جميع الاشتراكات</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <EnrollmentsTableHeader />
            </TableHeader>
            <TableBody>
              {enrollments.map((en: any) => (
                <TableRow key={en.id}>
                  <TableCell className="font-medium">#{en.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{en.user_name}</p>
                      <p className="text-sm text-muted-foreground">{en.user_email}</p>
                    </div>
                  </TableCell>
                  <TableCell>{en.course_title}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{en.progress || 0}%</Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs break-all">{en.completed_lessons || "[]"}</TableCell>
                  <TableCell>{en.last_accessed_at ? new Date(en.last_accessed_at).toLocaleString() : "-"}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/courses/${en.course_id}`}>View Course</Link>
                      </Button>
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
