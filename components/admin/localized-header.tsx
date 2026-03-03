"use client"

import { useLanguage } from "@/lib/language-context"

export function LocalizedHeader({
  titleEn,
  titleAr,
  descEn,
  descAr,
}: {
  titleEn: string
  titleAr: string
  descEn?: string
  descAr?: string
}) {
  const { language } = useLanguage()
  const isRTL = language === "ar"
  return (
    <div>
      <h1 className="text-3xl font-bold">{isRTL ? titleAr : titleEn}</h1>
      {(descEn || descAr) && (
        <p className="text-muted-foreground">{isRTL ? descAr || "" : descEn || ""}</p>
      )}
    </div>
  )
}
