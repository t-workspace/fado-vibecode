import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";

export async function GET() {
  const user = await requireUser();
  const rows = await db.leaveRequest.findMany({ where: user.role === "STAFF" ? { ownerId: user.id } : {} });
  return Response.json(rows);
}
