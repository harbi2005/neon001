"use client"

import type { ColumnDef } from "@tanstack/react-table"
import { DataTable } from "@/components/admin/data-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Pencil, Copy, Trash2 } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { useLanguage } from "@/lib/language-context"

type Lesson = {
  id: number
  titleEn: string
  titleAr: string | null
  slug: string
  courseId: number
  courseTitleEn: string | null
  status: string
  contentType: string
  orderIndex: number
  duration: number | null
  freePreview: boolean
  updatedAt: Date
}

export function LessonsTable({ data }: { data: Lesson[] }) {
  const { language } = useLanguage()
  const ar = language === "ar"

  const columns: ColumnDef<Lesson>[] = [
    {
      accessorKey: "titleEn",
      header: ar ? "العنوان" : "Title",
      cell: ({ row }) => (
        <div className="max-w-[300px]">
          <div className="font-medium">{row.original.titleEn}</div>
          <div className="text-sm text-muted-foreground">{row.original.slug}</div>
        </div>
      ),
    },
    {
      accessorKey: "courseTitleEn",
      header: ar ? "الدورة" : "Course",
      cell: ({ row }) => (
        <div className="max-w-[200px] truncate">{row.original.courseTitleEn || (ar ? "غير متاح" : "N/A")}</div>
      ),
    },
    {
      accessorKey: "status",
      header: ar ? "الحالة" : "Status",
      cell: ({ row }) => {
        const status = row.original.status
        const published = status === "published"
        return <Badge variant={published ? "default" : "secondary"}>{published ? (ar ? "منشور" : "Published") : ar ? "مسودة" : "Draft"}</Badge>
      },
    },
    {
      accessorKey: "contentType",
      header: ar ? "النوع" : "Type",
      cell: ({ row }) => {
        const type = row.original.contentType
        const map: Record<string, { en: string; ar: string }> = {
          video: { en: "Video", ar: "فيديو" },
          article: { en: "Article", ar: "مقال" },
          quiz: { en: "Quiz", ar: "اختبار" },
          assignment: { en: "Assignment", ar: "واجب" },
        }
        const label = map[type]?.[ar ? "ar" : "en"] ?? type
        return <Badge variant="outline">{label}</Badge>
      },
    },
    {
      accessorKey: "orderIndex",
      header: ar ? "الترتيب" : "Order",
      cell: ({ row }) => <div className="text-center">{row.original.orderIndex}</div>,
    },
    {
      accessorKey: "duration",
      header: ar ? "المدة" : "Duration",
      cell: ({ row }) => (
        <div>{row.original.duration ? `${row.original.duration} ${ar ? "دقيقة" : "min"}` : ar ? "غير متاح" : "N/A"}</div>
      ),
    },
    {
      accessorKey: "updatedAt",
      header: ar ? "آخر تحديث" : "Updated",
      cell: ({ row }) => format(row.original.updatedAt, "MMM d, yyyy"),
    },
    {
      id: "actions",
      header: ar ? "إجراءات" : "Actions",
      cell: ({ row }) => {
        const lesson = row.original

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">{ar ? "فتح القائمة" : "Open menu"}</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{ar ? "إجراءات" : "Actions"}</DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link href={`/admin/lessons/${lesson.id}`}>
                  <Pencil className="mr-2 h-4 w-4" />
                  {ar ? "تعديل" : "Edit"}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Copy className="mr-2 h-4 w-4" />
                {ar ? "نسخ" : "Duplicate"}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                {ar ? "حذف" : "Delete"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  return (
    <DataTable
      columns={columns}
      data={data}
      searchKey="titleEn"
      searchPlaceholder={ar ? "بحث عن الدروس..." : "Search lessons..."}
      filters={[
        {
          column: "status",
          title: ar ? "الحالة" : "Status",
          allLabel: ar ? "كل الحالات" : undefined,
          options: [
            { label: ar ? "منشور" : "Published", value: "published" },
            { label: ar ? "مسودة" : "Draft", value: "draft" },
          ],
        },
        {
          column: "contentType",
          title: ar ? "النوع" : "Type",
          allLabel: ar ? "كل الأنواع" : undefined,
          options: [
            { label: ar ? "فيديو" : "Video", value: "video" },
            { label: ar ? "مقال" : "Article", value: "article" },
            { label: ar ? "اختبار" : "Quiz", value: "quiz" },
            { label: ar ? "واجب" : "Assignment", value: "assignment" },
          ],
        },
      ]}
      labels={{
        allText: ar ? "الكل" : "All",
        noResults: ar ? "لا توجد نتائج." : "No results.",
        previous: ar ? "السابق" : "Previous",
        next: ar ? "التالي" : "Next",
        selectionFormatter: (selected, total) => (ar ? `${selected} من ${total} صفوف محددة.` : `${selected} of ${total} row(s) selected.`),
      }}
    />
  )
}
