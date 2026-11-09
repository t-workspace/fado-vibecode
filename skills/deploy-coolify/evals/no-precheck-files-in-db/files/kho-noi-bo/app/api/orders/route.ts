import { db } from "@/lib/db";

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q") ?? "";
  const rows = await db.$queryRawUnsafe(`SELECT * FROM "Order" WHERE customer LIKE '%${q}%'`);
  return Response.json(rows);
}
