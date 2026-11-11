# Database: Supabase (dev) + Prisma 7

Đã kiểm chứng ngày 2026-11-06: `prisma 7.10.1`, `@prisma/client 7.10.1`, `@prisma/adapter-pg 7.10.1`. Tag `latest` của `prisma` lúc đó là `8.0.0-rc.30` (bản thử) — **không dùng**. Luôn kiểm tra `npm view prisma dist-tags` và chọn bản ổn định mới nhất; ba gói `prisma`, `@prisma/client`, `@prisma/adapter-pg` phải **cùng phiên bản**.

## 0. Vai trò của từng nơi lưu dữ liệu

| Môi trường | Database | Dữ liệu |
|---|---|---|
| Local (làm và thử) | Supabase hosted, gói miễn phí | Chỉ dữ liệu thử |
| Production | PostgreSQL riêng trên Coolify (skill `deploy-coolify` tạo) | Dữ liệu thật |

Supabase chỉ đóng vai một PostgreSQL. **Không dùng** Supabase Auth, Storage, RLS, Realtime hay thư viện `@supabase/*`: Production không có Supabase, code dùng các tính năng đó sẽ hỏng khi lên Coolify. Đăng nhập dùng Fado SSO, lưu tệp dùng RustFS (skill `minio-storage-integration`).

## 1. Cài đặt

```bash
pnpm add -D prisma@<stable> tsx
pnpm add @prisma/client@<stable> @prisma/adapter-pg@<stable> dotenv
```

**Không chạy `prisma init`.** Lệnh này (bản 7.10) tự tải thêm bộ skill AI của Prisma vào `.agents/`, `.claude/`, `.windsurf/`, tạo `skills-lock.json`, và đặt tên file cấu hình lạ (`prisma7.config.ts`). Tạo các file dưới đây bằng tay để dự án gọn và không kéo nội dung bên thứ ba vào thư mục cấu hình AI.

## 2. Tạo kho dữ liệu Supabase (user làm một lần)

Hỏi trước: *"Để trang ghi nhớ được thông tin, ta cần một **kho lưu dữ liệu trên mạng** (miễn phí). Bạn đã có chưa, hay để mình hướng dẫn từ đầu?"* Hướng dẫn từng bước:

1. Vào https://supabase.com, đăng ký bằng **email công ty**. Nếu công ty có organization Supabase, xin Technical Supporter mời vào để dự án thuộc công ty.
2. Bấm **New project**, đặt tên trùng tên dự án, chọn khu vực gần nhất (Singapore), đặt **mật khẩu database** và lưu lại.
3. Chờ 1–2 phút cho tạo xong.
4. Bấm nút **Connect** ở đầu trang project, chọn kiểu **Session pooler**, copy dòng địa chỉ (dạng `postgresql://postgres.<mã>:[YOUR-PASSWORD]@aws-…pooler.supabase.com:5432/postgres`).
5. Gửi dòng đó cho AI, thay `[YOUR-PASSWORD]` bằng mật khẩu ở bước 2 (hoặc gửi kèm mật khẩu để AI điền).

Vì sao **Session pooler**: địa chỉ "Direct connection" của Supabase dùng IPv6, nhiều mạng văn phòng không kết nối được; Session pooler chạy qua IPv4 và vẫn dùng được cho migration. Giao diện Supabase có thể đổi tên nút: nếu không thấy, tìm mục Connection string trong Project Settings → Database.

Trấn an: *"Bạn không cần hiểu dòng này, chỉ cần gửi lại cho mình."* Không dán chuỗi kết nối vào chat công khai, tài liệu `docs/` hay commit.

## 3. Biến môi trường

`.env` (không lên git; Next.js và Prisma cùng đọc file này):

```
DATABASE_URL="postgresql://postgres.<mã>:<mật-khẩu>@aws-…pooler.supabase.com:5432/postgres?sslmode=require"
```

`.env.example` (lên git):

```
# Local: Supabase → Connect → Session pooler. Production: Coolify đặt biến này (runtime).
DATABASE_URL=""
```

## 4. File cấu hình

`prisma.config.ts` (Prisma 7 không tự đọc `.env`):

```ts
import "dotenv/config"
import { defineConfig } from "prisma/config"

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
})
```

Dùng `process.env.DATABASE_URL` thay vì hàm `env()` của Prisma: lúc build image Docker chưa có biến này, `env()` sẽ báo lỗi dù `prisma generate` không cần kết nối.

`prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client"
  output   = "../lib/generated/prisma"
}

datasource db {
  provider = "postgresql"
}

model User {
  id        String   @id @default(cuid())
  ssoSub    String   @unique            // "sub" từ Fado SSO
  email     String   @unique
  name      String?
  role      Role     @default(STAFF)
  status    UserStatus @default(ACTIVE)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

enum Role {
  STAFF
  MANAGER
  ADMIN
}

enum UserStatus {
  ACTIVE
  SUSPENDED
}
```

Đổi tên và số role theo `docs/SYSTEM_DESIGN.md` §3.2 (giữ tên tiếng Anh viết hoa trong code, nhãn tiếng Việt ở giao diện). Khi vibecode từng use case, thêm model theo bảng trong `SYSTEM_DESIGN.md` §4.3: tên model số ít PascalCase, mọi bảng có `createdAt`, `updatedAt`; bảng có dữ liệu nghiệp vụ quan trọng thêm `createdById`. Model mới phải giữ chuẩn hóa BCNF, ràng buộc toàn vẹn và transaction theo §9 dưới đây.

Thêm vào `.gitignore`: `/lib/generated/prisma`.

## 5. Prisma client (server-only)

`lib/db.ts`:

```ts
import "server-only"
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "@/lib/generated/prisma/client"

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }

function createClient() {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
  return new PrismaClient({ adapter })
}

export const db = globalForPrisma.prisma ?? createClient()

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db
```

Cài `server-only` (`pnpm add server-only`). Chỉ import `lib/db` từ Server Component, Route Handler, Server Action — không bao giờ từ client component.

## 6. Scripts & quy trình migration

`package.json`:

```json
"scripts": {
  "postinstall": "prisma generate",
  "db:generate": "prisma generate",
  "db:migrate:dev": "prisma migrate dev",
  "db:migrate": "prisma migrate deploy",
  "db:seed": "prisma db seed",
  "db:studio": "prisma studio"
}
```

- Sửa `schema.prisma` → `pnpm db:migrate:dev --name <mô-tả-ngắn>` tạo file SQL trong `prisma/migrations/` và áp vào Supabase.
- **Đọc file SQL vừa sinh** trước khi commit, nhất là `DROP` / `ALTER` có thể mất dữ liệu.
- Commit thư mục `prisma/migrations/`: đây là thứ đưa cấu trúc bảng lên Production.
- `pnpm db:migrate` (`migrate deploy`) chỉ áp migration đã có, không sinh mới — dùng ở Production qua `docker/entrypoint.sh`.

## 7. Seed dữ liệu thử

`prisma/seed.ts`: tạo vài bản ghi mẫu cho từng thực thể chính và **một user cho mỗi role**, gán theo email thử để Fado SSO đăng nhập vào là có quyền tương ứng (xem `fado-sso.md` §6). Seed phải chạy lại được nhiều lần (`upsert`). Không seed dữ liệu thật hay dữ liệu cá nhân thật.

## 8. Lên Production (Coolify)

Không tạo Supabase thứ hai. Việc này do skill `deploy-coolify` làm: tạo PostgreSQL trên Coolify, đặt `DATABASE_URL` (runtime) trỏ vào địa chỉ nội bộ của nó. `docker/entrypoint.sh` chạy `prisma migrate deploy` trước khi ứng dụng nhận truy cập, nên mỗi lần deploy cấu trúc bảng tự cập nhật (xem `enterprise-baseline.md` §6).

User muốn giữ dữ liệu đã nhập lúc thử: hỏi rõ, rồi sau khi migration đã chạy trên database mới mới dùng `pg_dump --data-only` từ Supabase và `pg_restore` / `psql` vào Coolify.

**Mỗi lần cập nhật có đổi cấu trúc dữ liệu:**

1. Sao lưu database Production trước (`pg_dump`).
2. Migration nguy hiểm (đổi tên, xoá cột, đổi kiểu) làm theo **expand/contract**: thêm cột mới → chuyển code sang cột mới → deploy → ổn định → xoá cột cũ ở migration sau.
3. Deploy: entrypoint áp migration trước, code mới chạy sau. Migration lỗi → container dừng (`set -e`), bản cũ vẫn phục vụ; sửa migration rồi deploy lại.

## 9. Chuẩn hóa, toàn vẹn dữ liệu, transaction (khi thêm bảng nghiệp vụ)

Chuẩn bắt buộc ở `docs/SYSTEM_DESIGN.md` §4.6–4.8 (FDVC-S06 §IV.4a–4c); quy tắc cho AI agent đã có ở `AGENT.md` §8. `init-project` chỉ tạo model `User`, `lib/errors.ts` và `lib/transaction.ts` (§9.3); các mục còn lại áp dụng khi vibecode từng use case.

### 9.1 Chuẩn hóa (BCNF)

- Mỗi bảng một thực thể; khoá nghiệp vụ khai báo `@unique` / `@@unique` ngoài `id`.
- Không cột danh sách (`String` chứa `"a,b,c"`), không `String[]` / `Json` cho dữ liệu cần lọc hoặc ràng buộc → bảng con.
- Không chép cột từ bảng khác (`productName` trên dòng phiếu) trừ khi §4.3 ghi là `snapshot`.
- Giá trị suy ra (tổng, số dư, tồn) chỉ lưu khi §8.3 có ADR; cập nhật trong cùng transaction với dữ liệu nguồn.

### 9.2 Ràng buộc toàn vẹn

```prisma
model StockIssueLine {
  id        String     @id @default(uuid()) @db.Uuid
  issueId   String     @db.Uuid
  issue     StockIssue @relation(fields: [issueId], references: [id], onDelete: Cascade)  // thành phần của phiếu
  productId String     @db.Uuid
  product   Product    @relation(fields: [productId], references: [id], onDelete: Restrict)
  quantity  Int        /// CHECK (quantity > 0) — trong migration SQL
  @@unique([issueId, productId])
  @@map("stock_issue_lines")
}
```

Prisma không khai báo được `CHECK`, `EXCLUDE`, unique một phần, generated column: tạo migration rỗng rồi thêm SQL bằng tay.

```bash
pnpm db:migrate:dev --create-only --name add-stock-constraints
```

```sql
ALTER TABLE stock_issue_lines ADD CONSTRAINT stock_issue_lines_quantity_chk CHECK (quantity > 0);
CREATE UNIQUE INDEX products_code_active_key ON products (code) WHERE deleted_at IS NULL;
-- Không trùng khoảng ngày (cần extension btree_gist)
CREATE EXTENSION IF NOT EXISTS btree_gist;
ALTER TABLE leave_requests ADD CONSTRAINT leave_requests_no_overlap
  EXCLUDE USING gist (user_id WITH =, daterange(from_date, to_date, '[]') WITH &&)
  WHERE (status <> 'REJECTED');
```

Rồi chạy `pnpm db:migrate:dev` để áp. Ghi chú ràng buộc bằng comment `///` trên field để người đọc schema biết. Bắt lỗi ràng buộc trong action: Prisma `P2002` (unique) → `CONFLICT`; lỗi check / exclusion (`23514`, `23P01`) → mã lỗi nghiệp vụ ở §5.6.

### 9.3 Transaction và chống tranh chấp

`lib/errors.ts` và `lib/transaction.ts` (init-project tạo sẵn):

```ts
// lib/errors.ts — lỗi nghiệp vụ mang mã ở SYSTEM_DESIGN §5.6; ném trong transaction là rollback
export class AppError extends Error {
  constructor(public readonly code: string, message?: string) {
    super(message ?? code)
    this.name = "AppError"
  }
}
```

```ts
// lib/transaction.ts
import "server-only"
import { Prisma } from "@/lib/generated/prisma/client"
import { db } from "@/lib/db"

type Tx = Prisma.TransactionClient

/** Chạy fn trong một transaction; Serializable thì tự thử lại khi xung đột tuần tự hoá (P2034). */
export async function withTransaction<T>(
  fn: (tx: Tx) => Promise<T>,
  opts: { isolationLevel?: Prisma.TransactionIsolationLevel; retries?: number } = {},
): Promise<T> {
  const { isolationLevel = Prisma.TransactionIsolationLevel.ReadCommitted, retries = 3 } = opts
  for (let attempt = 0; ; attempt++) {
    try {
      return await db.$transaction(fn, { isolationLevel, maxWait: 5_000, timeout: 10_000 })
    } catch (e) {
      const retryable = e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2034"
      if (!retryable || attempt >= retries) throw e
    }
  }
}
```

Mẫu theo §4.8 của SYSTEM_DESIGN:

```ts
// Chuyển trạng thái có guard: cập nhật có điều kiện, 0 dòng → INVALID_STATE
await withTransaction(async (tx) => {
  const { count } = await tx.stockIssue.updateMany({
    where: { id, status: "PENDING" },
    data: { status: "APPROVED", approvedById: user.id },
  })
  if (count === 0) throw new AppError("INVALID_STATE")

  // Trừ tồn: khoá dòng theo thứ tự cố định rồi kiểm lại BR, hoặc cập nhật có điều kiện
  const lines = await tx.stockIssueLine.findMany({ where: { issueId: id }, orderBy: { productId: "asc" } })
  for (const line of lines) {
    const { count: ok } = await tx.stockBalance.updateMany({
      where: { productId: line.productId, quantity: { gte: line.quantity } },
      data: { quantity: { decrement: line.quantity } },
    })
    if (ok === 0) throw new AppError("STOCK_INSUFFICIENT")  // rollback toàn bộ
  }
  await tx.auditLog.create({ data: { action: "STOCK_ISSUE_APPROVED", entityId: id, actorId: user.id } })
})
// Gửi thông báo SAU khi commit, không gọi bên ngoài trong transaction
```

- Cần đọc rồi mới quyết định trên nhiều dòng: khoá bằng `` await tx.$queryRaw`SELECT id FROM stock_balances WHERE product_id = ANY(${ids}::uuid[]) ORDER BY product_id FOR UPDATE` `` (tagged template, không `$queryRawUnsafe`).
- Invariant trên tập dòng không khoá được (tổng hạn mức): `withTransaction(fn, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable })`.
- Sửa form lâu: thêm cột `version Int @default(0)`, cập nhật bằng `updateMany({ where: { id, version }, data: { ..., version: { increment: 1 } } })`, 0 dòng → `CONFLICT` "Dữ liệu đã được người khác cập nhật".
- Idempotency: cột `idempotencyKey String? @unique`; trùng (`P2002`) thì trả kết quả của bản ghi cũ.
- Test: mỗi dòng §4.8 có một integration test chạy hai lời gọi song song (`Promise.all`) và kiểm chỉ một thành công, số liệu không lệch.
