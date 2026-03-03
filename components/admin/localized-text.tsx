"use client"

import { useLanguage } from "@/lib/language-context"

export function LocalizedText({ en, ar }: { en: string; ar: string }) {
  const { language } = useLanguage()
  return <>{language === "ar" ? ar : en}</>
}
