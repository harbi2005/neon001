import { requirePermission } from "@/lib/rbac/require-permission"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { LocalizedHeader } from "@/components/admin/localized-header"
import { LocalizedText } from "@/components/admin/localized-text"
import { LocalizedInput } from "@/components/admin/localized-input"

export default async function SettingsPage() {
  await requirePermission("settings:read")

  return (
    <div className="space-y-6">
      <LocalizedHeader
        titleEn="System Settings"
        titleAr="إعدادات النظام"
        descEn="Configure platform settings and integrations"
        descAr="اضبط إعدادات المنصة والتكاملات"
      />

      <Card>
        <CardHeader>
          <CardTitle>
            <LocalizedText en="General Settings" ar="الإعدادات العامة" />
          </CardTitle>
          <CardDescription>
            <LocalizedText en="Basic platform configuration" ar="إعدادات المنصة الأساسية" />
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="site_name">
              <LocalizedText en="Site Name" ar="اسم الموقع" />
            </Label>
            <Input id="site_name" defaultValue="Neon Educational Platform" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="support_email">
              <LocalizedText en="Support Email" ar="بريد الدعم" />
            </Label>
            <Input id="support_email" type="email" defaultValue="support@neon.edu" />
          </div>

          <div className="flex items-center gap-2">
            <Switch id="maintenance_mode" />
            <Label htmlFor="maintenance_mode">
              <LocalizedText en="Maintenance Mode" ar="وضع الصيانة" />
            </Label>
          </div>

          <div className="flex items-center gap-2">
            <Switch id="allow_registration" defaultChecked />
            <Label htmlFor="allow_registration">
              <LocalizedText en="Allow New Registrations" ar="السماح بتسجيل مستخدمين جدد" />
            </Label>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <LocalizedText en="Email Settings" ar="إعدادات البريد" />
          </CardTitle>
          <CardDescription>
            <LocalizedText en="Configure email notifications" ar="إعداد الإشعارات البريدية" />
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="smtp_host">
              <LocalizedText en="SMTP Host" ar="خادم SMTP" />
            </Label>
            <LocalizedInput id="smtp_host" placeholderEn="smtp.example.com" placeholderAr="smtp.example.com" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="smtp_port">
              <LocalizedText en="SMTP Port" ar="منفذ SMTP" />
            </Label>
            <LocalizedInput id="smtp_port" type="number" placeholderEn="587" placeholderAr="587" />
          </div>

          <div className="flex items-center gap-2">
            <Switch id="email_notifications" defaultChecked />
            <Label htmlFor="email_notifications">
              <LocalizedText en="Enable Email Notifications" ar="تفعيل إشعارات البريد" />
            </Label>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <LocalizedText en="Payment Settings" ar="إعدادات الدفع" />
          </CardTitle>
          <CardDescription>
            <LocalizedText en="Configure payment processing" ar="إعداد معالجة المدفوعات" />
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="currency">
              <LocalizedText en="Currency" ar="العملة" />
            </Label>
            <Input id="currency" defaultValue="USD" />
          </div>

          <div className="flex items-center gap-2">
            <Switch id="payment_enabled" defaultChecked />
            <Label htmlFor="payment_enabled">
              <LocalizedText en="Enable Payments" ar="تفعيل المدفوعات" />
            </Label>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button>
          <LocalizedText en="Save Changes" ar="حفظ التغييرات" />
        </Button>
        <Button variant="outline">
          <LocalizedText en="Reset to Defaults" ar="إعادة الإعدادات الافتراضية" />
        </Button>
      </div>
    </div>
  )
}
