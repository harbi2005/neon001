import { requireAdmin } from "@/lib/rbac/require-permission"
import { getCurrentUser } from "@/lib/auth"
import { redirect } from "next/navigation"
import { getPlatformStats } from "@/lib/db/queries"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, BookOpen, Trophy, Award, ShoppingBag, Target, TrendingUp } from "lucide-react"
import { LocalizedHeader } from "@/components/admin/localized-header"

export default async function AdminDashboardPage() {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/auth/login")
  }
  if (user.role !== "admin") {
    redirect("/admin/courses")
  }

  const stats = await getPlatformStats()

  return (
    <div className="space-y-6">
      <LocalizedHeader titleEn="Dashboard" titleAr="لوحة التحكم" descEn="Welcome to the Neon Admin Panel" descAr="مرحبًا بك في لوحة تحكم نيون" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Students / إجمالي الطلاب</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.student_count || 0}</div>
            <p className="text-xs text-muted-foreground">Active users on platform</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Published Courses / الدورات المنشورة</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.course_count || 0}</div>
            <p className="text-xs text-muted-foreground">Available to students</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Enrollments / إجمالي الاشتراكات</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.enrollment_count || 0}</div>
            <p className="text-xs text-muted-foreground">Course registrations</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Certificates Issued / الشهادات الصادرة</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.certificate_count || 0}</div>
            <p className="text-xs text-muted-foreground">Completions</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Challenges / التحديات النشطة</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.challenge_count || 0}</div>
            <p className="text-xs text-muted-foreground">Practice problems available</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Contests / إجمالي المسابقات</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.contest_count || 0}</div>
            <p className="text-xs text-muted-foreground">Competitions held</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Store Items / منتجات المتجر</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground">Products available</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions / إجراءات سريعة</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-muted-foreground">
            استخدم الشريط الجانبي للتنقل بين أقسام الإدارة. يتم تسجيل جميع العمليات في سجل التدقيق.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
