import { drizzle } from "drizzle-orm/neon-http"
import { neon } from "@neondatabase/serverless"
import * as schema from "./schema"

const databaseUrl = process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL

const sql = databaseUrl ? neon(databaseUrl) : null
export const db = sql ? drizzle(sql, { schema }) : (null as any)
