import { NextResponse } from "next/server"
import { getAllStoreItems } from "@/lib/db/queries"

export async function GET() {
  try {
    const real = await getAllStoreItems()
    if (Array.isArray(real) && real.length > 0) {
      return NextResponse.json({ items: real })
    }

    const demo = [
      {
        id: 1,
        name_en: "Neon T-Shirt",
        name_ar: "قميص نيون",
        description_en: "Official Neon platform t-shirt",
        description_ar: "قميص منصة نيون الرسمي",
        price: 29.99,
        stock: 100,
        points_cost: null,
        image_url: null,
        category_name_en: "Merch",
        category_name_ar: "منتجات",
      },
      {
        id: 2,
        name_en: "Sticker Pack",
        name_ar: "حزمة ملصقات",
        description_en: "Cool coding stickers",
        description_ar: "ملصقات برمجة رائعة",
        price: 9.99,
        stock: 200,
        points_cost: 100,
        image_url: null,
        category_name_en: "Accessories",
        category_name_ar: "إكسسوارات",
      },
    ]
    return NextResponse.json({ items: demo })
  } catch (error) {
    console.error("[v0] Error in store API:", error)
    return NextResponse.json({ error: "Failed to fetch store items" }, { status: 500 })
  }
}
