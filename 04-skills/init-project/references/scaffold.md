# Scaffold

Đã kiểm chứng ngày 2026-11-06 với `shadcn 4.23.0` → `next 16.4.3`, `react 19.3`, `tailwindcss 4`, `@base-ui/react`, `lucide-react 1.70`, pnpm 10, Node 24. Phiên bản mới hơn có thể đổi chi tiết: đọc output của lệnh và `AGENTS.md` do Next.js sinh trước khi sửa code.

## 1. Lệnh dựng

Chạy từ **thư mục cha** của dự án:

```bash
pnpm dlx shadcn@latest init -t next -n <tên-dự-án> --no-monorepo -d
```

| Cờ | Ý nghĩa |
|---|---|
| `-t next` | Template Next.js (App Router, TypeScript, Tailwind 4, ESLint, Prettier) |
| `-n <tên>` | Tên dự án = tên thư mục được tạo. Bắt buộc truyền, nếu không lệnh dừng lại hỏi tên |
| `--no-monorepo` | Một ứng dụng, không tách monorepo |
| `-d` | Cấu hình mặc định: preset `base-nova` (Base UI), `iconLibrary: lucide`, `baseColor: neutral`, CSS variables |

Lệnh tự `git init` và tạo commit đầu tiên, tự sinh `AGENTS.md` (quy tắc của Next.js cho AI) và `CLAUDE.md` chỉ có dòng `@AGENTS.md`, `components/ui/button.tsx`, `lib/utils.ts`, `components/theme-provider.tsx` (next-themes), `.prettierrc`. Không có thư mục `src/`: code nằm ở `app/`, `components/`, `lib/`, `hooks/` ngay gốc.

Muốn dùng Radix thay Base UI thì thêm `-b radix` — chỉ khi Technical Supporter yêu cầu; mặc định giữ Base UI cho mọi dự án để component thống nhất.

## 2. Thư mục dự án đã có sẵn `docs/`

Lệnh dựng **báo lỗi `dest already exists`** nếu thư mục đích đã tồn tại, kể cả khi chỉ có `docs/` (đã thử cả `-n .` bên trong thư mục và `-n <tên>` từ thư mục cha). Khi skill `brd-analyst` đã ghi `<tên-dự-án>/docs/BRD.md` từ trước, làm như sau.

Trước tiên kiểm tra thư mục chỉ chứa `docs/` (và có thể `CLAUDE.md` cũ). Có thứ khác (code, file lạ) thì **dừng và hỏi user**, đừng tự di chuyển.

Bash / Git Bash:

```bash
cd <thư-mục-cha>
mv <tên-dự-án>/docs ./.<tên-dự-án>-docs-tmp
[ -f <tên-dự-án>/CLAUDE.md ] && mv <tên-dự-án>/CLAUDE.md ./.<tên-dự-án>-CLAUDE-tmp.md
rmdir <tên-dự-án>
pnpm dlx shadcn@latest init -t next -n <tên-dự-án> --no-monorepo -d
mv ./.<tên-dự-án>-docs-tmp <tên-dự-án>/docs
```

PowerShell:

```powershell
Set-Location <thư-mục-cha>
Move-Item <tên-dự-án>\docs .\.<tên-dự-án>-docs-tmp
if (Test-Path <tên-dự-án>\CLAUDE.md) { Move-Item <tên-dự-án>\CLAUDE.md .\.<tên-dự-án>-CLAUDE-tmp.md }
Remove-Item <tên-dự-án>
pnpm dlx shadcn@latest init -t next -n <tên-dự-án> --no-monorepo -d
Move-Item .\.<tên-dự-án>-docs-tmp <tên-dự-án>\docs
```

Nếu lệnh dựng thất bại giữa chừng: đưa `docs/` về chỗ cũ trước khi thử lại, để không bao giờ mất BRD. Nếu có `CLAUDE.md` cũ, gộp nội dung của nó vào `CLAUDE.md` mới ở mục 4 rồi xoá file tạm.

Sau khi đưa `docs/` về: dự án **nội bộ** thì commit luôn (`git add docs && git commit -m "docs: add project documents"`). Dự án **external** hoặc sẽ bàn giao repo ra ngoài: hỏi Technical Supporter trước khi commit `BRD.md`, vì BRD chứa ước lượng và thông tin nội bộ.

## 3. Font Inter, icon lucide, tiếng Việt

Template sinh font Geist. Đổi `app/layout.tsx`:

```tsx
import { Inter, Geist_Mono } from "next/font/google"

const fontSans = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  display: "swap",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})
```

- `<html lang="vi" …>` và `className={cn("antialiased", "font-sans", fontSans.variable, fontMono.variable)}`. Giữ `suppressHydrationWarning` và `ThemeProvider` có sẵn.
- `app/globals.css` đã map `--font-sans` cho Tailwind; không cần sửa.
- Bộ `vietnamese` là bắt buộc: thiếu nó, chữ có dấu hiển thị bằng font dự phòng, nhìn lệch.
- Icon: dùng `lucide-react` (`import { Package } from "lucide-react"`). `components.json` đã có `"iconLibrary": "lucide"` nên component shadcn thêm sau cũng dùng lucide. Không cài thêm thư viện icon khác.
- Đặt `metadata` trong `app/layout.tsx`: `title` theo tên sản phẩm (tiếng Việt), `description` một câu.

## 4. File bổ sung ở gốc dự án

**`CLAUDE.md`** — giữ dòng đầu do Next.js sinh, thêm quy tắc dự án:

```markdown
@AGENTS.md

# Project rules
- Đọc `docs/GUIDE.md` trước khi làm bất cứ việc gì; giao diện theo `docs/STYLE.md`.
- Không ghi secret (mật khẩu, token, connection string) vào code hay `docs/`; dùng `.env.local`.
- Không xoá khối `nextjs-agent-rules` trong `AGENTS.md` (Next.js tự sinh lại).
- Mọi thay đổi cấu trúc dữ liệu đi qua Prisma migration.
```

**`docs/`** — nếu dự án chưa có bộ hồ sơ, copy từ `03-project-docs-template/docs/` của bộ tài liệu vibecode (Technical Supporter cung cấp) hoặc tạo tối thiểu `GUIDE.md`, `SPEC.md`, `DESIGN.md`, `BACKLOG.md`, `STYLE.md`. Không ghi đè file đã có.

**`.dockerignore`**:

```
node_modules
.next
.git
.env*
!.env.example
docs
*.md
!README.md
```

**`.gitattributes`** — máy Windows hay lưu file `.sh` với xuống dòng CRLF, làm `entrypoint.sh` chạy lỗi trong container Linux:

```
* text=auto
*.sh text eol=lf
```

**`.env.example`** — chỉ tên biến, không có giá trị thật (các bước sau thêm biến vào đây). Kiểm tra `.gitignore` đã chặn `.env*` (template có sẵn) và vẫn cho phép `.env.example`.

## 5. Component theo preset

Sau khi chốt phong cách (SKILL.md Bước 3), thêm component preset liệt kê, ví dụ dự án quản lý:

```bash
pnpm dlx shadcn@latest add sidebar breadcrumb table card badge dialog sheet dropdown-menu form input select textarea sonner skeleton tabs
```

Không thêm component chưa dùng tới; thêm dần khi tính năng cần.

## 6. Cấu trúc thư mục mục tiêu

```
<tên-dự-án>/
├── CLAUDE.md  AGENTS.md  README.md
├── docs/                    BRD, SPEC, DESIGN, STYLE, BACKLOG, DECISIONS…
├── app/
│   ├── (auth)/              trang không cần đăng nhập (nếu có)
│   ├── (app)/               trang sau đăng nhập, dùng chung app shell
│   ├── api/auth/…           Fado SSO (internal)
│   ├── api/health/route.ts
│   ├── layout.tsx  globals.css  error.tsx  not-found.tsx  loading.tsx
├── components/ui/           component shadcn (không sửa tay trừ khi cần)
├── components/              component dùng chung của dự án (app-sidebar, page-header…)
├── features/<tính-năng>/    component + server action + validate theo từng tính năng
├── lib/                     utils, db, auth, rbac, env
├── prisma/                  schema.prisma, migrations/, seed.ts
├── proxy.ts                 chặn trang khi chưa đăng nhập
├── prisma.config.ts
├── docker/entrypoint.sh  Dockerfile  .dockerignore  .gitattributes
└── .env.local (không lên git)  .env.example
```

Ghi cấu trúc thực tế vào `docs/DESIGN.md` §3 sau khi dựng xong.
