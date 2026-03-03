import { requirePermission } from "@/lib/rbac/require-permission"
import { getAuditLogs } from "@/lib/audit/audit-logger"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { LocalizedHeader } from "@/components/admin/localized-header"
import { LocalizedText } from "@/components/admin/localized-text"
import { LocalizedInput } from "@/components/admin/localized-input"
import { AuditLogsTableHeader } from "@/components/admin/audit-logs-table-header"

export default async function AuditLogsPage() {
  await requirePermission("audit:read")

  const logs = await getAuditLogs({ limit: 100 })

  return (
    <div className="space-y-6">
      <LocalizedHeader titleEn="Audit Logs" titleAr="سجل التدقيق" descEn="Track all admin actions and changes" descAr="تتبّع جميع عمليات المشرفين والتغييرات" />

      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <LocalizedInput placeholderEn="Search logs..." placeholderAr="بحث في السجل" className="pl-9" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <LocalizedText en={`Recent Activity (${logs.length})`} ar={`النشاط الأخير (${logs.length})`} />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <AuditLogsTableHeader />
            </TableHeader>
            <TableBody>
              {logs.map((log: any) => (
                <TableRow key={log.id}>
                  <TableCell className="text-sm">{new Date(log.created_at).toLocaleString()}</TableCell>
                  <TableCell>
                    {log.user_name ? (
                      <div>
                        <p className="font-medium">{log.user_name}</p>
                        <p className="text-xs text-muted-foreground">{log.user_email}</p>
                      </div>
                    ) : (
                      <span className="text-muted-foreground">System</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        log.action === "delete" || log.action === "ban"
                          ? "destructive"
                          : log.action === "create"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {log.action}
                    </Badge>
                  </TableCell>
                  <TableCell>{log.resource}</TableCell>
                  <TableCell>{log.resource_id || "-"}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{log.ip_address}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
