import { requirePermission } from "@/lib/rbac/require-permission"
import { getCurrentUser } from "@/lib/auth"
import { hasPermission } from "@/lib/rbac/permissions"
import { neon } from "@neondatabase/serverless"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { LocalizedHeader } from "@/components/admin/localized-header"
import { LocalizedText } from "@/components/admin/localized-text"
import { LocalizedInput } from "@/components/admin/localized-input"
import { ContestsTableHeader } from "@/components/admin/contests-table-header"

const dbUrl = process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL
const sql = dbUrl ? neon(dbUrl) : null

export default async function ContestsManagementPage() {
  await requirePermission("contests:read")
  const user = await getCurrentUser()
  const canCreate = !!(user && hasPermission(user.role as any, "contests:write"))

  const contests =
    sql
      ? await sql`
          SELECT * FROM contests
          ORDER BY start_date DESC
        `
      : []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <LocalizedHeader titleEn="Contests" titleAr="المسابقات" descEn="Manage coding competitions" descAr="إدارة المسابقات البرمجية" />
        {canCreate && (
          <Button asChild>
            <Link href="/admin/contests/new">
              <Plus className="mr-2 h-4 w-4" />
              Create Contest
            </Link>
          </Button>
        )}
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <LocalizedInput placeholderEn="Search contests..." placeholderAr="بحث عن مسابقات" className="pl-9" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <LocalizedText en={`All Contests (${contests.length})`} ar={`جميع المسابقات (${contests.length})`} />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <ContestsTableHeader />
            </TableHeader>
            <TableBody>
              {contests.map((contest: any) => (
                <TableRow key={contest.id}>
                  <TableCell className="font-medium">{contest.id}</TableCell>
                  <TableCell>{contest.title_en}</TableCell>
                  <TableCell>{new Date(contest.start_date).toLocaleDateString()}</TableCell>
                  <TableCell>{new Date(contest.end_date).toLocaleDateString()}</TableCell>
                  <TableCell>
                    {contest.participant_count} / {contest.max_participants || "∞"}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        contest.status === "active"
                          ? "default"
                          : contest.status === "completed"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {contest.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/admin/contests/${contest.id}`}>Edit</Link>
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
