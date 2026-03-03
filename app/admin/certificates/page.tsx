import { requirePermission } from "@/lib/rbac/require-permission"
import { neon } from "@neondatabase/serverless"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Award } from "lucide-react"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { LocalizedHeader } from "@/components/admin/localized-header"
import { CertificatesTableHeader } from "@/components/admin/certificates-table-header"

const dbUrl = process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL
const sql = dbUrl ? neon(dbUrl) : null

export default async function CertificatesManagementPage() {
  await requirePermission("certificates:read")

  const certificates =
    sql
      ? await sql`
          SELECT 
            cert.*,
            u.name as user_name,
            u.email as user_email,
            c.title_en as course_title,
            con.title_en as contest_title
          FROM certificates cert
          JOIN users u ON cert.user_id = u.id
          LEFT JOIN courses c ON cert.course_id = c.id
          LEFT JOIN contests con ON cert.contest_id = con.id
          ORDER BY cert.issued_at DESC
          LIMIT 100
        `
      : []

  const stats =
    sql
      ? await sql`
          SELECT 
            COUNT(*) FILTER (WHERE status = 'issued') as issued_count,
            COUNT(*) FILTER (WHERE status = 'revoked') as revoked_count
          FROM certificates
        `
      : [{ issued_count: 0, revoked_count: 0 }]

  return (
    <div className="space-y-6">
      <LocalizedHeader titleEn="Certificates" titleAr="الشهادات" descEn="Manage and verify certificates" descAr="إدارة الشهادات والتحقق منها" />

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Issued Certificates / الشهادات الصادرة</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats[0]?.issued_count || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Revoked Certificates / الشهادات الملغاة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats[0]?.revoked_count || 0}</div>
          </CardContent>
        </Card>

      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search by certificate number or user... / بحث برقم الشهادة أو المستخدم" className="pl-9" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Certificates ({certificates.length}) / جميع الشهادات</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <CertificatesTableHeader />
            </TableHeader>
            <TableBody>
              {certificates.map((cert: any) => (
                <TableRow key={cert.id}>
                  <TableCell className="font-mono text-sm">{cert.certificate_number}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{cert.user_name}</p>
                      <p className="text-sm text-muted-foreground">{cert.user_email}</p>
                    </div>
                  </TableCell>
                  <TableCell>{cert.title_en}</TableCell>
                  <TableCell>{cert.course_title || cert.contest_title}</TableCell>
                  <TableCell>
                    <Badge variant={cert.status === "issued" ? "default" : "destructive"}>{cert.status}</Badge>
                  </TableCell>
                  <TableCell>{new Date(cert.issued_at).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/verify?cert=${cert.certificate_number}`} target="_blank">
                        View
                      </Link>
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
