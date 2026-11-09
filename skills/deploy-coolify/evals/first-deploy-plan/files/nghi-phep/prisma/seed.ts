import { db } from "../lib/db";

async function main() {
  for (const [email, role] of [["staff@example.com", "STAFF"], ["manager@example.com", "MANAGER"], ["admin@example.com", "ADMIN"]]) {
    await db.user.upsert({ where: { email }, update: { role }, create: { email, role, ssoSub: `seed-${role}` } });
  }
}

main();
