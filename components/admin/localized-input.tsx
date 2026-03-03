"use client"

import { Input } from "@/components/ui/input"
import { useLanguage } from "@/lib/language-context"

type Props = React.ComponentProps<typeof Input> & {
  placeholderEn?: string
  placeholderAr?: string
}

export function LocalizedInput({ placeholderEn, placeholderAr, ...rest }: Props) {
  const { language } = useLanguage()
  const placeholder = language === "ar" ? placeholderAr ?? placeholderEn : placeholderEn ?? placeholderAr
  return <Input {...rest} placeholder={placeholder} />
}
