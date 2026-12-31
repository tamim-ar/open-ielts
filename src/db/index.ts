import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

/** Returns null when DATABASE_URL is not configured (CI / first deploy). */
export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  return drizzle(neon(url), { schema });
}
export type Db = NonNullable<ReturnType<typeof getDb>>;
