"use client"

import type React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, DollarSign, Cog, ImageIcon } from "lucide-react"
import { z } from "zod"
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { CourseFormProps } from "@/types/course-form-props"
import { useLanguage } from "@/lib/language-context"

const courseSchema = z.object({
  titleEn: z.string().min(1, "English title is required"),
  titleAr: z.string().min(1, "Arabic title is required"),
  descriptionEn: z.string().min(10, "English description must be at least 10 characters"),
  descriptionAr: z.string().min(10, "Arabic description must be at least 10 characters"),
  instructorId: z.number({ required_error: "Instructor is required" }).int().positive(),
  categoryId: z.number().int().positive().optional().nullable(),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
  duration: z.number().int().min(0),
  price: z.number().min(0),
  isFree: z.boolean().default(false),
  isPublished: z.boolean().default(false),
  thumbnailUrl: z.string().url("Invalid thumbnail URL").optional().or(z.literal("")),
  videoUrl: z.string().url("Invalid video URL").optional().or(z.literal("")),
})

export function CourseForm({ categories, instructors }: CourseFormProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [previewThumbnail, setPreviewThumbnail] = useState<string | null>(null)
  const { language } = useLanguage()
  const ar = language === "ar"

  const form = useForm<z.infer<typeof courseSchema>>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      titleEn: "",
      titleAr: "",
      descriptionEn: "",
      descriptionAr: "",
      instructorId: 0,
      categoryId: null,
      difficulty: "beginner",
      duration: 0,
      price: 0,
      isFree: true,
      isPublished: false,
      thumbnailUrl: "",
      videoUrl: "",
    },
  })

  const onSubmit = async (data: z.infer<typeof courseSchema>) => {
    setIsLoading(true)

    try {
      const response = await fetch("/api/admin/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Failed to create course")
      }

      const result = await response.json()

      toast({
        title: ar ? "نجاح" : "Success",
        description: ar ? "تم إنشاء الدورة بنجاح" : "Course created successfully",
      })

      // Redirect to the course edit page with the new ID
      router.push(`/admin/courses/${result.id}`)
    } catch (error) {
      console.error("[v0] Error creating course:", error)
      toast({
        title: ar ? "خطأ" : "Error",
        description: error instanceof Error ? error.message : ar ? "فشل إنشاء الدورة" : "Failed to create course",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const FormLayout = ({
    title,
    description,
    children,
  }: { title: string; description: string; children: React.ReactNode }) => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </div>
      {children}
    </div>
  )

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="basic">
              <FileText className="w-4 h-4 mr-2" />
              {ar ? "الأساسيات" : "Basic"}
            </TabsTrigger>
            <TabsTrigger value="description">
              <FileText className="w-4 h-4 mr-2" />
              {ar ? "الوصف" : "Description"}
            </TabsTrigger>
            <TabsTrigger value="media">
              <ImageIcon className="w-4 h-4 mr-2" />
              {ar ? "الوسائط" : "Media"}
            </TabsTrigger>
            <TabsTrigger value="advanced">
              <Cog className="w-4 h-4 mr-2" />
              {ar ? "خيارات متقدمة" : "Advanced"}
            </TabsTrigger>
          </TabsList>

          {/* Basic Information Tab */}
          <TabsContent value="basic" className="space-y-6 mt-6">
            <FormLayout title={ar ? "المعلومات الأساسية" : "Basic Information"} description={ar ? "أدخل تفاصيل الدورة الأساسية" : "Enter the basic course details"}>
              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="titleEn"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{ar ? "العنوان (إنجليزي) *" : "Title (English) *"}</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder={ar ? "مثال: Python للمبتدئين" : "e.g., Python for Beginners"} />
                      </FormControl>
                      <p className="text-xs text-muted-foreground">{ar ? "العنوان المعروض للطلاب" : "The course title displayed to students"}</p>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="titleAr"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{ar ? "العنوان (عربي) *" : "Title (Arabic) *"}</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="بايثون للمبتدئين" dir="rtl" />
                      </FormControl>
                      <p className="text-xs text-muted-foreground">{ar ? "العنوان المعروض للطلاب" : "Title shown to students (Arabic)"}</p>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="instructorId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{ar ? "المدرّس *" : "Instructor *"}</FormLabel>
                      <Select
                        onValueChange={(value) => field.onChange(Number.parseInt(value))}
                        value={field.value?.toString() || "0"}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={ar ? "اختر مدرّس الدورة" : "Select the course instructor"} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {instructors.map((instructor) => (
                            <SelectItem key={instructor.id} value={instructor.id.toString()}>
                              {instructor.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-muted-foreground">{ar ? "من سيقوم بتدريس هذه الدورة" : "Who will teach this course"}</p>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="categoryId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{ar ? "الفئة (اختياري)" : "Category (Optional)"}</FormLabel>
                      <Select
                        onValueChange={(value) => field.onChange(value ? Number.parseInt(value) : null)}
                        value={field.value?.toString() || "null"}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={ar ? "اختر فئة" : "Select a category"} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="null">{ar ? "لا شيء" : "None"}</SelectItem>
                          {categories.map((category) => (
                            <SelectItem key={category.id} value={category.id.toString()}>
                              {category.nameEn}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="difficulty"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{ar ? "مستوى الصعوبة *" : "Difficulty Level *"}</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="beginner">{ar ? "مبتدئ" : "Beginner"}</SelectItem>
                          <SelectItem value="intermediate">{ar ? "متوسط" : "Intermediate"}</SelectItem>
                          <SelectItem value="advanced">{ar ? "متقدم" : "Advanced"}</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-muted-foreground">{ar ? "مستوى الجمهور المستهدف" : "Target audience level"}</p>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{ar ? "المدة (دقائق) *" : "Duration (minutes) *"}</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="number"
                          placeholder={ar ? "٦٠٠" : "600"}
                          onChange={(e) => field.onChange(Number.parseInt(e.target.value) || 0)}
                        />
                      </FormControl>
                      <p className="text-xs text-muted-foreground">{ar ? "إجمالي مدة الدورة" : "Total course duration"}</p>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </FormLayout>
          </TabsContent>

          {/* Description Tab */}
          <TabsContent value="description" className="space-y-6 mt-6">
            <FormLayout title={ar ? "وصف الدورة" : "Course Description"} description={ar ? "قدّم معلومات تفصيلية عن الدورة باللغتين" : "Provide detailed course information in both languages"}>
              <FormField
                control={form.control}
                name="descriptionEn"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{ar ? "الوصف (إنجليزي) *" : "Description (English) *"}</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        rows={8}
                        placeholder={ar ? "Provide a comprehensive description of your course..." : "Provide a comprehensive description of your course..."}
                        className="font-mono text-sm"
                      />
                    </FormControl>
                    <p className="text-xs text-muted-foreground">
                      {ar ? `${field.value?.length || 0} أحرف` : `${field.value?.length || 0} characters`}
                    </p>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="descriptionAr"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{ar ? "الوصف (عربي) *" : "Description (Arabic) *"}</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        rows={8}
                        placeholder="قدم وصفاً شاملاً لدورتك..."
                        dir="rtl"
                        className="font-mono text-sm"
                      />
                    </FormControl>
                    <p className="text-xs text-muted-foreground">{ar ? `${field.value?.length || 0} أحرف` : `${field.value?.length || 0} characters`}</p>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </FormLayout>
          </TabsContent>

          {/* Media Tab */}
          <TabsContent value="media" className="space-y-6 mt-6">
            <FormLayout title={ar ? "الوسائط والصور المصغّرة" : "Media & Thumbnails"} description={ar ? "أضف صورة مصغّرة ورابط فيديو للدورة" : "Add course thumbnail and video URLs"}>
              <FormField
                control={form.control}
                name="thumbnailUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{ar ? "رابط الصورة المصغّرة" : "Thumbnail URL"}</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder={ar ? "https://example.com/thumbnail.jpg" : "https://example.com/thumbnail.jpg"}
                        onChange={(e) => {
                          field.onChange(e)
                          setPreviewThumbnail(e.target.value)
                        }}
                      />
                    </FormControl>
                    <p className="text-xs text-muted-foreground">
                      {ar ? "رابط صورة مصغّرة للدورة (HTTPS)" : "Course thumbnail image URL (HTTPS)"}
                    </p>
                    {previewThumbnail && (
                      <div className="mt-4 p-4 border rounded-lg">
                        <p className="text-xs font-medium mb-2">{ar ? "معاينة:" : "Preview:"}</p>
                        <img
                          src={previewThumbnail || "/placeholder.svg"}
                          alt="Thumbnail preview"
                          className="h-40 w-full object-cover rounded"
                          onError={() => setPreviewThumbnail(null)}
                        />
                      </div>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="videoUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{ar ? "رابط فيديو المقدّمة" : "Intro Video URL"}</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder={ar ? "https://example.com/video.mp4 أو https://youtube.com/watch?v=..." : "https://example.com/video.mp4 or https://youtube.com/watch?v=..."}
                      />
                    </FormControl>
                    <p className="text-xs text-muted-foreground">
                      {ar ? "رابط فيديو المقدّمة أو الإعلان للدورة" : "Link to intro or course trailer video"}
                    </p>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </FormLayout>
          </TabsContent>

          {/* Advanced Tab */}
          <TabsContent value="advanced" className="space-y-6 mt-6">
            <FormLayout title={ar ? "التسعير والنشر" : "Pricing & Publishing"} description={ar ? "اضبط تسعير الدورة وتوفرها" : "Configure course pricing and availability"}>
              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{ar ? "السعر (USD)" : "Price (USD)"}</FormLabel>
                      <FormControl>
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4 text-muted-foreground" />
                          <Input
                            {...field}
                            type="number"
                            step="0.01"
                            min="0"
                            placeholder={ar ? "0.00" : "0.00"}
                            onChange={(e) => field.onChange(Number.parseFloat(e.target.value) || 0)}
                          />
                        </div>
                      </FormControl>
                      <p className="text-xs text-muted-foreground">{ar ? "اتركه 0 للدورات المجانية" : "Leave at 0 for free courses"}</p>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="isFree"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 mt-8">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>{ar ? "دورة مجانية" : "Free Course"}</FormLabel>
                        <p className="text-xs text-muted-foreground">{ar ? "علّم هذه الدورة كمجانية" : "Mark this course as free"}</p>
                      </div>
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="isPublished"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>{ar ? "نشر الدورة" : "Publish Course"}</FormLabel>
                      <p className="text-xs text-muted-foreground">{ar ? "اجعل هذه الدورة مرئية للطلاب" : "Make this course visible to students"}</p>
                    </div>
                  </FormItem>
                )}
              />
            </FormLayout>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-4 border-t">
          <Button type="submit" disabled={isLoading} size="lg">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {ar ? "إنشاء دورة" : "Create Course"}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()} disabled={isLoading} size="lg">
            {ar ? "إلغاء" : "Cancel"}
          </Button>
        </div>
      </form>
    </Form>
  )
}
