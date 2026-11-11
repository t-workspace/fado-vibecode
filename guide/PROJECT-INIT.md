---
title: Project Initialization — Next.js, shadcn/ui, Prisma, Supabase
doc_id: FDVC-G03
audience: User vibecode, Technical Supporter
author: Thuan
version: 1.2
created: 2026-11-09
updated: 2026-11-11
status: Draft
language: vi
verified-with: "create-next-app 16.4.5, shadcn latest (style base-nova), prisma 7.10.1, pnpm 10.22, Node 24 — 2026-11-09"
related: [FDVC-G02 SETUP-ENVIRONMENT, FDVC-G04 INTEGRATION-GUIDE, FDVC-D06 BUILD-AND-DEPLOYMENT]
---

# PROJECT INITIALIZATION

> **Làm xong tài liệu này, bạn sẽ có:** dự án web Next.js chạy được ở `http://localhost:3000`, giao diện shadcn/ui (font Inter, icon lucide), kết nối được kho dữ liệu Supabase qua Prisma, mã nguồn nằm **ngay trong thư mục dự án** cạnh `docs/BRD.md`.
>
> **Điều kiện:** đã làm xong [SETUP-ENVIRONMENT.md](SETUP-ENVIRONMENT.md), đã có thư mục dự án (ví dụ `D:\projects\fanaro-erp`) chứa `docs/`.

## 0. Hai cách làm

| Cách | Khi nào | Bạn làm gì |
|---|---|---|
| **A. Nhờ AI** (khuyến nghị) | Hầu hết dự án | Mở Claude Code tại thư mục dự án, gõ: *"Dùng skill init-project để khởi tạo dự án từ docs/BRD.md."* AI tự làm các bước bên dưới, chỉ hỏi bạn câu nghiệp vụ và chuỗi kết nối Supabase (mục 4.1) |
| **B. Tự làm theo từng bước** | Muốn hiểu dự án được dựng thế nào, hoặc kiểm tra lại việc AI đã làm | Làm lần lượt mục 1 → 7 |

Dù đi cách nào, kết quả cuối phải khớp **checklist ở mục 7**.

> Tất cả lệnh bên dưới chạy **bên trong thư mục dự án**. Ví dụ dùng tên `fanaro-erp`; thay bằng tên dự án của bạn.

---

## 1. Create Next.js App — dùng chính thư mục đã tạo

### 1.1 Lệnh đúng

```powershell
cd D:\projects\fanaro-erp
```

```bash
pnpm create next-app@latest . --yes
```

Dấu chấm `.` nghĩa là **"tạo ngay trong thư mục hiện tại"**. Tên dự án được lấy theo tên thư mục (`fanaro-erp`).

| ❌ Sai | Kết quả | ✅ Đúng |
|---|---|---|
| Đứng trong `fanaro-erp` và chạy `pnpm create next-app@latest fanaro-erp --yes` | Tạo thư mục lồng `fanaro-erp\fanaro-erp\`, mã nguồn tách khỏi `docs\` | Đứng trong `fanaro-erp`, chạy `pnpm create next-app@latest . --yes` |

`--yes` dùng cấu hình mặc định: TypeScript, Tailwind CSS, ESLint, App Router, Turbopack, alias `@/*`, không có thư mục `src/`.

### 1.2 Lệnh đã làm gì

- Giữ nguyên `docs/` (kể cả `BRD.md`).
- Tạo `app/`, `public/`, `package.json`, `AGENTS.md` (quy tắc Next.js dành cho AI), `.gitignore` (đã chặn mọi file `.env*`).
- Cài thư viện và tạo sẵn kho Git với commit đầu tiên — **commit này đã chứa `docs/BRD.md`**. Dự án sẽ bàn giao kho ra ngoài công ty (external): hỏi Technical Supporter trước khi đưa kho lên mạng, vì BRD có thông tin nội bộ.

> Lệnh báo thư mục **chứa file có thể bị ghi đè** (`contains files that could conflict`): trong thư mục đang có thứ khác ngoài `docs/`. Chuyển các file đó ra ngoài rồi chạy lại, không xoá `docs/`.

### 1.3 Kiểm tra

```bash
pnpm dev
```

Mở http://localhost:3000, thấy trang chào của Next.js là được. Bấm `Ctrl + C` trong cửa sổ lệnh để dừng.

---

## 2. shadcn/ui — font Inter, icon lucide

shadcn/ui là bộ thành phần giao diện (nút, bảng, biểu mẫu, hộp thoại…) chuẩn của công ty.

### 2.1 Xác nhận với User trước khi cài

Chuẩn mặc định của công ty là **font Inter** (hiển thị tiếng Việt có dấu đẹp) và **bộ icon lucide**. AI (hoặc Supporter) hỏi User một câu trước khi cài:

> *"Giao diện sẽ dùng phông chữ Inter và bộ biểu tượng lucide theo chuẩn công ty. Bạn giữ mặc định này, hay công ty / thương hiệu của bạn có phông chữ riêng?"*

Không có yêu cầu riêng → giữ mặc định. Có → ghi vào `docs/STYLE_DESIGN.md` và báo Technical Supporter.

### 2.2 Cài đặt

```bash
pnpm dlx shadcn@latest init -d
```

`-d` dùng cấu hình mặc định: style `base-nova`, icon `lucide`, màu nền `neutral`. Lệnh tạo `components.json`, `components/ui/button.tsx`, `lib/utils.ts` và cập nhật `app/globals.css`.

### 2.3 Đổi font sang Inter

Lệnh trên **chưa** đổi font (vẫn là Geist). Sửa `app/layout.tsx`, thay phần font và thẻ `<html>`:

```tsx
import { Inter, Geist_Mono } from "next/font/google";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"], // bắt buộc có "vietnamese"
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// trong RootLayout:
<html lang="vi" className={`${inter.variable} ${geistMono.variable} h-full antialiased`}>
```

Đổi luôn `metadata.title` và `description` sang tên sản phẩm bằng tiếng Việt. Nhờ AI: *"Đổi font sang Inter có bộ chữ tiếng Việt, đặt lang="vi"."*

### 2.4 Thêm thành phần khi cần

```bash
pnpm dlx shadcn@latest add card input table dialog sonner
```

Chỉ thêm thành phần thật sự dùng. Icon dùng `lucide-react` (đã có sẵn), không cài thêm bộ icon khác.

---

## 3. Next.js 16: `proxy.ts` thay cho `middleware.ts`

Từ Next.js 16, file **`middleware.ts` đã bị đổi tên thành `proxy.ts`** (tên cũ chỉ còn để tương thích và sẽ bị bỏ). Nhiều hướng dẫn trên mạng và AI vẫn viết theo kiểu cũ.

| | Cũ (Next.js 15 trở xuống) | Mới (Next.js 16) |
|---|---|---|
| Tên file (ở gốc dự án) | `middleware.ts` | **`proxy.ts`** |
| Tên hàm export | `middleware` | **`proxy`** |
| Dùng để | Chặn trang khi chưa đăng nhập, chuyển hướng | Như cũ |

```ts
// proxy.ts
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
```

- Thấy AI tạo `middleware.ts` → yêu cầu: *"Next.js 16 dùng proxy.ts, đổi lại giúp tôi."* Dự án cũ có thể đổi tự động: `npx @next/codemod@canary middleware-to-proxy .`
- `proxy.ts` chỉ dùng để **chuyển hướng nhanh**. Kiểm tra quyền thật sự luôn làm ở server (xem [INTEGRATION-GUIDE.md](INTEGRATION-GUIDE.md) mục 1).
- Nội dung đăng nhập cụ thể cho `proxy.ts` nằm ở phần tích hợp Fado SSO.

---

## 4. Database: Supabase + Prisma

Prisma là thư viện giúp mã nguồn đọc/ghi kho dữ liệu PostgreSQL. Ở giai đoạn làm và thử, kho dữ liệu là Supabase. Supabase **chỉ dùng như một PostgreSQL**: không dùng Supabase Auth, Storage, Realtime hay thư viện `@supabase/*`, vì bản thật không có Supabase.

### 4.1 Tạo project Supabase và lấy `DATABASE_URL`

1. Đăng nhập https://supabase.com → **New project**.
2. Đặt tên **trùng tên dự án** (`fanaro-erp`), chọn khu vực **Singapore**, đặt **Database password** → lưu mật khẩu vào nơi an toàn.
3. Chờ 1–2 phút cho tạo xong.
4. Bấm nút **Connect** ở đầu trang → chọn **Session pooler** → copy chuỗi kết nối, dạng:

   ```
   postgresql://postgres.<mã-project>:[YOUR-PASSWORD]@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres
   ```

5. Thay `[YOUR-PASSWORD]` bằng mật khẩu ở bước 2 (bỏ cả dấu `[ ]`).

**Vì sao chọn Session pooler:** kiểu "Direct connection" dùng IPv6, nhiều mạng văn phòng không kết nối được. Session pooler chạy qua IPv4, cổng `5432`, dùng được cho cả ứng dụng lẫn tạo bảng (migration). Không thấy nút Connect: tìm **Connection string** trong *Project Settings → Database*.

> Mật khẩu có ký tự đặc biệt phải đổi sang dạng mã hoá trong chuỗi kết nối: `@` → `%40`, `#` → `%23`, `/` → `%2F`, `:` → `%3A`. Đơn giản nhất: đặt mật khẩu chỉ gồm chữ và số, đủ dài (≥ 16 ký tự).

### 4.2 Tạo file `.env`

Tạo file `.env` ở **gốc thư mục dự án** (cùng cấp `package.json`):

```env
DATABASE_URL="postgresql://postgres.<mã-project>:<mật-khẩu>@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres?sslmode=require"
```

Tạo thêm `.env.example` (được đưa lên git, **không có giá trị thật**) để người sau biết cần biến nào:

```env
# Local: Supabase → Connect → Session pooler. Production: Coolify tự đặt biến này.
DATABASE_URL=""
```

> 🔒 `.env` chứa mật khẩu. Không gửi vào nhóm chat, không dán vào `docs/`, không commit. `.gitignore` của Next.js đã chặn `.env*`; `.env.example` cần được cho phép riêng (mục 6).

### 4.3 Cài Prisma (bản ổn định mới nhất)

Kiểm tra phiên bản:

```bash
npm view prisma dist-tags
```

- `latest` là số thường (ví dụ `7.10.1`) → dùng số đó.
- `latest` có chữ `rc`, `beta`, `dev` (bản thử) → dùng bản ổn định gần nhất, thường ở dòng `prev`. Ngày 2026-11-09: `latest` = `8.0.0-rc.33` (bản thử) → dùng **`7.10.1`**.

Ba gói `prisma`, `@prisma/client`, `@prisma/adapter-pg` phải **cùng phiên bản**:

```bash
pnpm add -D prisma@7.10.1 tsx
```

```bash
pnpm add @prisma/client@7.10.1 @prisma/adapter-pg@7.10.1 dotenv server-only
```

pnpm có thể hiện khung cảnh báo `Ignored build scripts: @prisma/engines, esbuild, prisma` → **bỏ qua được**, Prisma vẫn chạy bình thường.

> **Không chạy `prisma init`.** Lệnh này tự tải thêm bộ hướng dẫn AI của bên thứ ba vào thư mục cấu hình AI của dự án và đặt tên file cấu hình lạ. Tạo 3 file dưới đây bằng tay (hoặc nhờ AI).

### 4.4 Ba file cấu hình

**`prisma.config.ts`** (gốc dự án):

```ts
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
```

**`prisma/schema.prisma`** (bảng `User` tối thiểu; AI thêm bảng theo `docs/SYSTEM_DESIGN.md` §4 khi làm từng use case):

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
  email     String   @unique
  name      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

**`lib/db.ts`** (chỉ dùng ở phía server):

```ts
import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/lib/generated/prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
  return new PrismaClient({ adapter });
}

export const db = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
```

### 4.5 Tạo bảng và kiểm tra

Thêm vào `package.json` → `"scripts"`:

```json
"postinstall": "prisma generate",
"db:migrate:dev": "prisma migrate dev",
"db:migrate": "prisma migrate deploy",
"db:studio": "prisma studio"
```

Tạo bảng lần đầu:

```bash
pnpm db:migrate:dev --name init
```

Thấy `Your database is now in sync with your schema` là **kết nối Supabase thành công**. Mở trình xem dữ liệu:

```bash
pnpm db:studio
```

**Quy tắc khi đổi cấu trúc dữ liệu:** sửa `schema.prisma` → chạy `pnpm db:migrate:dev --name <mô-tả-ngắn>` → đọc file SQL vừa sinh trong `prisma/migrations/` (cẩn thận với `DROP`, `ALTER`) → commit cả thư mục `prisma/migrations/`. Không sửa bảng trực tiếp trên giao diện Supabase.

---

## 5. CLAUDE.md — quy tắc dự án cho AI

Tạo `CLAUDE.md` ở gốc dự án:

```markdown
@AGENTS.md

# Project rules
- Đọc `docs/GUIDE.md` trước khi làm bất cứ việc gì; giao diện theo `docs/STYLE_DESIGN.md`.
- Next.js 16: dùng `proxy.ts`, không tạo `middleware.ts`.
- Không ghi secret (mật khẩu, token, connection string) vào code hay `docs/`; dùng `.env`.
- Chỉ dùng Supabase như PostgreSQL; không dùng Supabase Auth/Storage/Realtime.
- Mọi thay đổi cấu trúc dữ liệu đi qua Prisma migration.
```

Dòng `@AGENTS.md` giúp AI đọc luôn quy tắc Next.js tự sinh. Chưa có bộ hồ sơ `docs/` đầy đủ: nhờ hỗ trợ kỹ thuật dùng skill `design-docs` để sinh từ BRD đã ký.

---

## 6. Gitignore & First Commit

Thêm vào cuối `.gitignore`:

```gitignore
!.env.example
/lib/generated/prisma
```

Lưu mốc:

```bash
git add .
```

```bash
git status
```

**Kiểm tra danh sách:** không được có `.env`. Có `.env` → dừng lại, báo AI hoặc Supporter. Không có → commit:

```bash
git commit -m "chore: init nextjs, shadcn, prisma"
```

Đưa lên GitLab: nhờ AI *"Dùng skill publish-to-git đưa dự án lên GitLab công ty."*

---

## 7. Checklist hoàn thành

- [ ] Mã nguồn nằm **cùng cấp** với `docs/`, không có thư mục lồng `fanaro-erp/fanaro-erp/`.
- [ ] `pnpm dev` chạy, mở được http://localhost:3000.
- [ ] `components.json` có `"iconLibrary": "lucide"`; `app/layout.tsx` dùng `Inter` có `"vietnamese"`, `lang="vi"`.
- [ ] Có `proxy.ts` (nếu cần chặn trang), **không** có `middleware.ts`.
- [ ] `prisma`, `@prisma/client`, `@prisma/adapter-pg` cùng một phiên bản ổn định.
- [ ] `pnpm db:migrate:dev` chạy thành công với `DATABASE_URL` Session pooler.
- [ ] `.env` không xuất hiện trong `git status`; `.env.example` có đủ tên biến, không có giá trị thật.
- [ ] `pnpm build` chạy không lỗi.

---

## 8. Troubleshooting

| Triệu chứng | Nguyên nhân | Cách xử lý |
|---|---|---|
| Xuất hiện `fanaro-erp\fanaro-erp\` | Chạy `create-next-app <tên>` khi đã đứng trong thư mục dự án | Xoá thư mục con vừa tạo, chạy lại với dấu `.` |
| `contains files that could conflict` | Thư mục có file khác ngoài `docs/` | Chuyển file đó ra ngoài, chạy lại |
| `P1001: Can't reach database server` | Dùng nhầm Direct connection, sai địa chỉ, hoặc mạng chặn | Lấy lại chuỗi **Session pooler**; thử mạng khác |
| `P1000: Authentication failed` | Sai mật khẩu, hoặc mật khẩu có ký tự đặc biệt chưa mã hoá | Kiểm tra lại mục 4.1; đổi mật khẩu Supabase chỉ gồm chữ và số |
| `Environment variable not found: DATABASE_URL` | File `.env` đặt sai chỗ hoặc sai tên biến | `.env` phải ở gốc dự án, cùng cấp `package.json` |
| `Cannot find module '@/lib/generated/prisma/client'` | Chưa sinh Prisma Client | Chạy `pnpm prisma generate` |
| Supabase báo project **Paused** | Gói miễn phí tạm dừng sau thời gian không dùng | Vào Supabase bấm **Restore project** |
| Chữ tiếng Việt hiển thị lệch font | Thiếu `"vietnamese"` trong `subsets` của Inter | Sửa lại theo mục 2.3 |

---

**Tài liệu liên quan:** [Cài đặt môi trường](SETUP-ENVIRONMENT.md) · [Tích hợp hệ thống](INTEGRATION-GUIDE.md) · [Hướng dẫn Vibecoding](HUONG-DAN-VIBECODING.md) · [Build & Deployment (Supporter)](../documents/BUILD-AND-DEPLOYMENT.md)

| Phiên bản | Ngày | Tác giả | Thay đổi |
|---|---|---|---|
| 1.0 | 2026-11-09 | Thuan | Bản đầu tiên, các lệnh đã chạy thử với create-next-app 16.4.5, prisma 7.10.1 |
| 1.1 | 2026-11-11 | Thuan | Trỏ sang skill `design-docs` (thay `brd-to-docs`) |
| 1.2 | 2026-11-11 | Thuan | Phong cách theo `STYLE_DESIGN.md`, bảng dữ liệu theo `SYSTEM_DESIGN.md` §4 |
