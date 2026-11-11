# Scaffold

Đã kiểm chứng ngày 2026-11-09 với `create-next-app 16.4.5` → `next 16.4.5`, `react 19.3`, `tailwindcss 4.3`, `@tailwindcss/turbopack`; `shadcn@latest init -d` (style `base-nova`, Base UI, `lucide-react`); pnpm 10.22, Node 24. Phiên bản mới hơn có thể đổi chi tiết: đọc output của lệnh và `AGENTS.md` do Next.js sinh trước khi sửa code.

## 1. Lệnh dựng — ngay trong thư mục dự án

Thư mục dự án (`<tên-dự-án>/`) đã được user tạo trước và thường đã có `docs/` (PROPOSAL, PROJECT_CHARTER, BRD, TRACEABILITY từ `handle-requirements` và `generate-docs`; SYSTEM_DESIGN, STYLE_DESIGN, BACKLOG từ `design-docs`). **Dựng code ngay trong thư mục đó**, cạnh `docs/`:

```bash
cd <tên-dự-án>
pnpm create next-app@latest . --yes
```

- Dấu `.` = dựng vào thư mục hiện tại; tên dự án lấy theo tên thư mục. **Không** chạy `create-next-app <tên-dự-án>` khi đã đứng trong thư mục đó: sẽ ra cấu trúc lồng `<tên-dự-án>/<tên-dự-án>/`.
- `--yes` = cấu hình mặc định: TypeScript, Tailwind CSS 4, ESLint, App Router, Turbopack, alias `@/*`, không có `src/` (code ở `app/`, `components/`, `lib/`, `hooks/` ngay gốc).
- `create-next-app` chấp nhận thư mục đích đã có `docs/`, `.git`, `README.md`, `LICENSE`… Có file khác thì báo `contains files that could conflict`: **dừng và hỏi user**, không tự xoá hay di chuyển.
- Lệnh tự `git init` và tạo commit đầu tiên **có chứa `docs/BRD.md`**. Repo nội bộ (GitLab công ty, private) giữ BRD là đúng chuẩn. Nếu repo sẽ bàn giao ra ngoài công ty: hỏi Technical Supporter trước khi push.
- Lệnh sinh `AGENTS.md` (quy tắc Next.js cho AI) nhưng **không** sinh `CLAUDE.md`: tạo ở mục 4.

Kiểm tra nhanh: `pnpm dev` → `http://localhost:3000` hiện trang mặc định.

## 2. shadcn/ui

Trước khi cài, xác nhận với user bằng lời đời thường: *"Giao diện dùng phông chữ Inter và bộ biểu tượng lucide theo chuẩn công ty. Bạn giữ mặc định này, hay có phông chữ thương hiệu riêng?"* Có yêu cầu riêng thì ghi vào `docs/STYLE_DESIGN.md` §3.2 và báo Technical Supporter; không thì giữ mặc định.

```bash
pnpm dlx shadcn@latest init -d
```

`-d` = preset `base-nova` (Base UI), `iconLibrary: lucide`, `baseColor: neutral`, CSS variables. Lệnh tạo `components.json`, `components/ui/button.tsx`, `lib/utils.ts`, cập nhật `app/globals.css`. Lệnh **không** đổi font trong `app/layout.tsx` và không tạo `theme-provider`.

Muốn dùng Radix thay Base UI (`-b radix`) chỉ khi Technical Supporter yêu cầu; mặc định giữ Base UI để component thống nhất giữa các dự án.

**Chế độ tối** (nếu `STYLE_DESIGN.md` §3.1 chọn có): `pnpm add next-themes`, tạo `components/theme-provider.tsx` theo hướng dẫn dark mode cho Next.js của shadcn, bọc `children` trong `app/layout.tsx` và thêm `suppressHydrationWarning` vào `<html>`.

## 3. Font Inter, icon lucide, tiếng Việt

Template sinh font Geist, còn `globals.css` (sau `shadcn init`) dùng biến `--font-sans` và `--font-geist-mono`. Đổi `app/layout.tsx`:

```tsx
import { Inter, Geist_Mono } from "next/font/google"

const fontSans = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  display: "swap",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

// <html lang="vi" className={`${fontSans.variable} ${fontMono.variable} h-full antialiased`}>
```

- Đã thêm ThemeProvider (mục 2) thì giữ `suppressHydrationWarning` trên `<html>`.
- Kiểm tra `app/globals.css` có `--font-sans: var(--font-sans)` trong `@theme inline` và `body` dùng `font-sans`; thiếu thì thêm.
- Bộ `vietnamese` là bắt buộc: thiếu nó, chữ có dấu hiển thị bằng font dự phòng, nhìn lệch.
- Icon: dùng `lucide-react` (`import { Package } from "lucide-react"`). `components.json` đã có `"iconLibrary": "lucide"` nên component shadcn thêm sau cũng dùng lucide. Không cài thêm thư viện icon khác.
- Đặt `metadata` trong `app/layout.tsx`: `title` theo tên sản phẩm (tiếng Việt), `description` một câu.

## 4. File bổ sung ở gốc dự án

**`CLAUDE.md`** — tạo mới, dòng đầu `@AGENTS.md` để AI đọc luôn quy tắc Next.js, sau đó là quy tắc dự án:

```markdown
@AGENTS.md

# Project rules
- Đọc `docs/GUIDE.md` trước khi làm bất cứ việc gì; giao diện theo `docs/STYLE_DESIGN.md`.
- Không ghi secret (mật khẩu, token, connection string) vào code hay `docs/`; dùng `.env`.
- Next.js 16: dùng `proxy.ts`, không tạo `middleware.ts`.
- Không xoá khối `nextjs-agent-rules` trong `AGENTS.md` (Next.js tự sinh lại).
- Mọi thay đổi cấu trúc dữ liệu đi qua Prisma migration.
```

**`docs/`** — nếu dự án chưa có bộ hồ sơ, copy từ `templates/project-docs/docs/` của Fado Vibecode Playbook (Technical Supporter cung cấp) hoặc tạo tối thiểu `GUIDE.md`, `AGENT.md`, `BACKLOG.md`, `STYLE_DESIGN.md`. Không ghi đè file đã có.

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

**`.env.example`** — chỉ tên biến, không có giá trị thật (các bước sau thêm biến vào đây). `.gitignore` của template đã chặn `.env*`; thêm dòng `!.env.example` để file mẫu vẫn lên git.

## 5. Component theo preset

Sau khi chốt phong cách (SKILL.md Bước 3), thêm các component ở `STYLE_DESIGN.md` §5 (hoặc preset liệt kê), ví dụ dự án quản lý:

```bash
pnpm dlx shadcn@latest add sidebar breadcrumb table card badge dialog sheet dropdown-menu form input select textarea sonner skeleton tabs
```

Không thêm component chưa dùng tới; thêm dần khi tính năng cần.

## 6. Cấu trúc thư mục mục tiêu

```
<tên-dự-án>/
├── CLAUDE.md  AGENTS.md  README.md
├── docs/                    BRD, SYSTEM_DESIGN, STYLE_DESIGN, BACKLOG, TRACEABILITY…
├── app/
│   ├── (auth)/              trang không cần đăng nhập (nếu có)
│   ├── (app)/               trang sau đăng nhập, dùng chung app shell
│   ├── api/auth/…           Fado SSO (internal)
│   ├── api/health/route.ts
│   ├── layout.tsx  globals.css  error.tsx  not-found.tsx  loading.tsx
├── components/ui/           component shadcn (không sửa tay trừ khi cần)
├── components/              component dùng chung của dự án (app-sidebar, page-header…)
├── features/<tính-năng>/    component + server action + validate theo từng tính năng
├── lib/                     utils, db, transaction, errors, auth, rbac, env
├── prisma/                  schema.prisma, migrations/, seed.ts
├── proxy.ts                 chặn trang khi chưa đăng nhập
├── prisma.config.ts
├── docker/entrypoint.sh  Dockerfile  .dockerignore  .gitattributes
└── .env (không lên git)  .env.example
```

Ghi cấu trúc thực tế vào `docs/SYSTEM_DESIGN.md` §1.5 sau khi dựng xong.
