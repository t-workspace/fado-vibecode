"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";

const approveInput = z.object({ id: z.string().cuid() });

export async function approveLeave(input: unknown) {
  await requireRole("MANAGER", "ADMIN");
  const { id } = approveInput.parse(input);
  await db.leaveRequest.update({ where: { id }, data: { status: "APPROVED" } });
}
