"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Checkbox } from "@/components/ui/checkbox"
import { FormLayout } from "@/components/admin/form-layout"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const storeItemSchema = z.object({
  nameEn: z.string().min(1, "English name is required"),
  nameAr: z.string().min(1, "Arabic name is required"),
  descriptionEn: z.string().min(10, "English description required"),
  descriptionAr: z.string().min(10, "Arabic description required"),
  price: z.number().min(0),
  pointsCost: z.number().int().min(0).optional().nullable(),
  stock: z.number().int().min(0),
  categoryId: z.number().int().positive().optional().nullable(),
  imageUrl: z.string().url().optional().or(z.literal("")).nullable(),
  isActive: z.boolean().default(true),
})

type StoreItemFormData = z.infer<typeof storeItemSchema>

interface StoreItemFormProps {
  categories: Array<{ id: number; nameEn: string; nameAr: string }>
}

export function StoreItemForm({ categories }: StoreItemFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const { language } = useLanguage()
  const ar = language === "ar"

  const form = useForm<StoreItemFormData>({
    resolver: zodResolver(storeItemSchema),
    defaultValues: {
      nameEn: "",
      nameAr: "",
      descriptionEn: "",
      descriptionAr: "",
      price: 0,
      pointsCost: null,
      stock: 0,
      isActive: true,
    },
  })

  async function onSubmit(data: StoreItemFormData) {
    setIsLoading(true)
    try {
      const response = await fetch("/api/admin/store", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!response.ok) throw new Error(ar ? "فشل إنشاء المنتج" : "Failed to create store item")

      toast.success(ar ? "تم إنشاء المنتج بنجاح" : "Store item created successfully")
      router.push("/admin/store")
      router.refresh()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : ar ? "فشل إنشاء المنتج" : "Failed to create store item")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormLayout title={ar ? "المعلومات الأساسية" : "Basic Information"} description={ar ? "أدخل تفاصيل المنتج" : "Enter store item details"}>
          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="nameEn"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{ar ? "الاسم (إنجليزي)" : "Name (English)"}</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder={ar ? "Programming T-Shirt" : "Programming T-Shirt"} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="nameAr"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{ar ? "الاسم (عربي)" : "Name (Arabic)"}</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder={ar ? "تيشيرت البرمجة" : "تيشيرت البرمجة"} dir="rtl" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{ar ? "السعر (USD)" : "Price (USD)"}</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="number"
                      step="0.01"
                      onChange={(e) => field.onChange(Number.parseFloat(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="pointsCost"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{ar ? "تكلفة النقاط (اختياري)" : "Points Cost (Optional)"}</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="number"
                      value={field.value || ""}
                      onChange={(e) => field.onChange(e.target.value ? Number.parseInt(e.target.value) : null)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="stock"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{ar ? "المخزون" : "Stock"}</FormLabel>
                  <FormControl>
                    <Input {...field} type="number" onChange={(e) => field.onChange(Number.parseInt(e.target.value))} />
                  </FormControl>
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
                    onValueChange={(value) => field.onChange(Number.parseInt(value))}
                    value={field.value?.toString() || ""}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={ar ? "اختر فئة" : "Select category"} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.id.toString()}>
                          {ar ? category.nameAr || category.nameEn : category.nameEn}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="isActive"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel>{ar ? "نشط" : "Active"}</FormLabel>
                </div>
              </FormItem>
            )}
          />
        </FormLayout>

        <FormLayout title={ar ? "الوصف" : "Description"} description={ar ? "أضف وصف المنتج باللغتين" : "Add item description in both languages"}>
          <FormField
            control={form.control}
            name="descriptionEn"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{ar ? "الوصف (إنجليزي)" : "Description (English)"}</FormLabel>
                <FormControl>
                  <Textarea {...field} rows={4} placeholder={ar ? "وصف المنتج..." : "Item description..."} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="descriptionAr"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{ar ? "الوصف (عربي)" : "Description (Arabic)"}</FormLabel>
                <FormControl>
                  <Textarea {...field} rows={4} placeholder="وصف المنتج..." dir="rtl" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </FormLayout>

        <div className="flex gap-4">
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {ar ? "إنشاء منتج" : "Create Store Item"}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()} disabled={isLoading}>
            {ar ? "إلغاء" : "Cancel"}
          </Button>
        </div>
      </form>
    </Form>
  )
}
