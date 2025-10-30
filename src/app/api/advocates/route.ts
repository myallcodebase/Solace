import db from "../../../db";
import { advocates } from "../../../db/schema";
import { advocateData } from "../../../db/seed/advocates";
import { sql, ilike, or } from "drizzle-orm";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = (url.searchParams.get("q") || "").trim();
  const page = Math.max(1, Number(url.searchParams.get("page") || 1));
  const pageSize = Math.min(
    100,
    Math.max(1, Number(url.searchParams.get("pageSize") || 10))
  );

  // If DB is configured, query it. Otherwise, fallback to in-memory filter of seed data.
  const hasDb = !!process.env.DATABASE_URL;

  if (hasDb) {
    const where = q
      ? or(
          ilike(advocates.firstName, `%${q}%`),
          ilike(advocates.lastName, `%${q}%`),
          ilike(advocates.city, `%${q}%`),
          ilike(advocates.degree, `%${q}%`),
          // specialties stored in jsonb "payload"
          sql`payload::text ILIKE ${`%${q}%`}`
        )
      : undefined;

    let count: number;
    if (where) {
      const res = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(advocates)
        .where(where);
      count = res[0]?.count ?? 0;
    } else {
      const res = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(advocates);
      count = res[0]?.count ?? 0;
    }

    let rows;
    if (where) {
      rows = await db
        .select()
        .from(advocates)
        .where(where)
        .limit(pageSize)
        .offset((page - 1) * pageSize);
    } else {
      rows = await db
        .select()
        .from(advocates)
        .limit(pageSize)
        .offset((page - 1) * pageSize);
    }

    return Response.json({ data: rows, total: count, page, pageSize });
  }

  // Fallback: filter seed data in-memory
  const list = advocateData.map((a) => ({
    ...a,
    phoneNumber: String(a.phoneNumber ?? ""),
  }));
  const filtered = q
    ? list.filter((a) => {
        const fields = [
          a.firstName,
          a.lastName,
          a.city,
          a.degree,
          String(a.yearsOfExperience),
          String(a.phoneNumber),
          ...a.specialties,
        ].map((s) => String(s).toLowerCase());
        return fields.some((s) => s.includes(q.toLowerCase()));
      })
    : list;
  const total = filtered.length;
  const start = (page - 1) * pageSize;
  const data = filtered.slice(start, start + pageSize);
  return Response.json({ data, total, page, pageSize });
}
