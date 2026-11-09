"use server";

import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";

export async function deleteOrder(id: string) {
  await requireRole("ADMIN");
  await db.order.delete({ where: { id } });
}
