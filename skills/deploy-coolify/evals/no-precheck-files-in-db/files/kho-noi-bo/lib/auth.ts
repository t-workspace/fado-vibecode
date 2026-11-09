import "server-only";
import { cookies } from "next/headers";
import { db } from "@/lib/db";

const ADMIN = ["truongkho@fado.vn"];

export async function requireRole(role: "ADMIN" | "STAFF") {
  const session = (await cookies()).get("session")?.value;
  if (!session) throw new Error("unauthorized");
  const user = { email: session, role: ADMIN.includes(session) ? "ADMIN" : "STAFF" };
  if (role === "ADMIN" && user.role !== "ADMIN") throw new Error("forbidden");
  return user;
}

export async function listUsers() {
  return db.$queryRaw`SELECT 1`;
}
