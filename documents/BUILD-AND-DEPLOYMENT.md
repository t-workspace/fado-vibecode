---
title: Build & Deployment Guide
doc_id: FDVC-D06
audience: Technical Supporter (internal, không gửi cho user)
author: Thuan
version: 1.4
created: 2026-11-05
updated: 2026-11-09
status: Released
language: vi
related: [FDVC-G01 bước 6, FDVC-D05, FDVC-K01 skill deploy-coolify]
---

# BUILD & DEPLOYMENT GUIDE

> **Purpose:** chuẩn hoá tech stack, environments và deployment pipeline đưa sản phẩm vibecode từ Local lên Production. Phần user cần biết (self-check checklist, bốn quy tắc Local/Production) nằm ở FDVC-G01 bước 6; tài liệu này là phần technical bổ sung.

## 1. Standard Tech Stack

| Product type | Tech stack | Distribution | Notes |
|---|---|---|---|
| **Web app, PWA** (default) | Next.js (App Router) + shadcn (Base UI, Tailwind 4, font Inter, icon lucide), pnpm, PostgreSQL, Prisma 7. Authentication: Fado SSO (FDVC-D05). RustFS khi có file storage | Coolify qua skill `deploy-coolify` | Scaffold bằng skill `init-project` (thay `init-web`); phong cách giao diện chốt trong `docs/STYLE_DESIGN.md` (skill `design-docs`) |
| Desktop app | Electron hoặc framework desktop khác | Installer gửi người dùng | Chỉ khi bắt buộc: cần packaging, auto-update, test trên từng OS |
| Mobile app | React Native hoặc Flutter | App Store, Google Play | Cần developer account, test device, thời gian app review. Luôn cân nhắc PWA trước |
| Tool | Script Node.js hoặc Python | Chạy local, hoặc scheduled job (cron) | Thường không cần UI |
| Skill | Thư mục có `SKILL.md` | Dùng trực tiếp trong AI tool hỗ trợ skill (Claude Code…) | Không cần deploy |

## 2. Environments

| Attribute | Local (development) | Production |
|---|---|---|
| URL | `http://localhost:3000` | Domain thật, ví dụ `kho.tencongty.com` |
| Access | Chỉ người build, trên máy đang làm | End user, theo RBAC |
| Purpose | Build, test, fix | Vận hành thật |
| Database | Supabase, test data | PostgreSQL riêng trên Coolify, production data |
| File storage | Dev storage | RustFS trên Coolify |
| Code changes | Hot reload, thấy ngay | Chỉ có hiệu lực sau khi redeploy |

Hai database nằm ở hai nơi khác nhau và **không tự đồng bộ** theo bất kỳ chiều nào.

## 3. Deployment Permissions

| User type | Self-deploy | Process |
|---|---|---|
| User vibecode (nhân viên Fado) | Có | Skill `deploy-coolify`, theo §6 |
| Sản phẩm có user ngoài công ty | Không | Out of scope FDVC (FDVC-D05 §5), chuyển đội phát triển |

## 4. Database Migration: Supabase → PostgreSQL on Coolify

Production luôn dùng PostgreSQL riêng trên Coolify, không dùng Supabase.

1. **Chỉ migrate dữ liệu cần dùng thật.** Không migrate test data. Không migrate bảng user và permission (FDVC-D05 §3.5).
2. **Export bằng `pg_dump`** từ Supabase, restore vào PostgreSQL trên Coolify. Ưu tiên PostgreSQL ở cả source và target để migration trọn vẹn.
3. **Chạy schema migration ở Production** (ví dụ `prisma migrate deploy`). Thiếu bước này, ứng dụng thiếu bảng và lỗi khi end user thao tác.
4. **Cập nhật `DATABASE_URL`** của Production trỏ vào PostgreSQL trên Coolify, không giữ connection string của Supabase.
5. **Data reconciliation:** so sánh row count các bảng chính ở hai bên, smoke test trên Production.

## 5. File Storage (RustFS, S3-compatible)

Xác định ngay từ đầu project sản phẩm có upload hình ảnh, tài liệu, chứng từ hay không, vì quyết định này ảnh hưởng tới architecture và deployment.

- **Có file upload:** dùng skill tích hợp S3-compatible object storage ngay từ lúc build. File nằm trong RustFS; database chỉ giữ metadata và object key.
- **Không có file upload:** BRD 4.2 ghi "Lưu ảnh, tệp: Không" và `SYSTEM_DESIGN.md` ghi "sản phẩm không lưu hình ảnh và tệp" (§1.3, ADR lưu tệp) để AI không tự thêm.
- **Cấm** lưu file dạng binary/BLOB thẳng vào database: database phình to, performance giảm, khó migrate sang Production.

Khi deploy, bước code analysis phải xác định tình huống:

| Detected case | Action |
|---|---|
| Project dùng RustFS hoặc S3-compatible storage đúng chuẩn | Provision RustFS trên Coolify cùng lúc deploy, cấu hình credentials và bucket cho Production |
| Có hình ảnh, tệp nhưng lưu thẳng vào database | Dừng deploy, yêu cầu user refactor sang RustFS trước khi release |
| Không có hình ảnh, tệp | Không cần RustFS |

## 6. Deployment Pipeline with deploy-coolify

User yêu cầu AI: "Dùng skill deploy-coolify để deploy project này lên Production" (P-11). Skill tự phân tích source code, suy ra cấu hình và chỉ hỏi phần còn thiếu.

| # | Step | Owner | Supporter checkpoint |
|---|---|---|---|
| 0 | Gate: báo cáo `pre-release-check` không phải ⛔, gắn với commit đang deploy; tag `vX.Y` đã push | AI kiểm tra, dừng nếu thiếu | Project 🟡 / 🔴 hoặc chạm tiền, kế toán, nhân sự: TS đồng ý go-live trước |
| 1 | Invoke skill `deploy-coolify` | User | — |
| 2 | Cung cấp domain, Coolify API Token, Fado SSO confidential client cho domain thật (redirect `https://<domain>/api/auth/callback`), email bootstrap admin | User (token, SSO client do Admin/IT cấp) | Token theo project, least privilege; revoke khi kết thúc hoặc nghi lộ. Không dùng `test-fado` ở Production |
| 3 | Push source code lên repository, cấp read access cho private repo (deploy key) | User và AI (skill `publish-to-git`) | Kiểm tra `.env` không bị commit |
| 4 | Xác nhận deployment plan: provision PostgreSQL, set environment variables, provision RustFS (nếu có), chạy migration, gán domain | User xác nhận, AI thực hiện | Domain đang được ứng dụng khác dùng: AI phải hỏi lại, không overwrite |
| 5 | Chờ build và deploy, thường vài phút | AI monitor | Lỗi phổ biến AI tự đọc deployment log và fix; chưa được thì báo rõ blocker |
| 6 | Smoke test trên domain thật | User | Đối chiếu go-live checklist §7 |
| 7 | Ghi `docs/releases/DEPLOYMENT.md` (domain, UUID tài nguyên Coolify, tên env vars, lịch sử deploy, checklist §7) và Session Log của `BACKLOG.md`; xoá token, private key, env file tạm | AI | Không có giá trị secret trong file; mục "Chờ TS" (thường là backup + test restore) |

**Ghi chú kỹ thuật của skill:** env vars đặt qua `scripts/coolify.mjs` từ file tạm ngoài repo (giá trị không đi qua command line hay transcript); `SESSION_SECRET` và mật khẩu database sinh mới dạng hex; app ghim `git_commit_sha` vào commit của tag và không bật auto deploy; redeploy dừng lại xin TS khi migration mới có thao tác phá dữ liệu (drop, rename, đổi kiểu, `NOT NULL` không default).

## 7. Go-live Technical Checklist

Bổ sung cho self-check checklist của user (FDVC-G01 bước 6):

- [ ] Schema migration đã chạy thành công ở Production.
- [ ] `DATABASE_URL` trỏ vào PostgreSQL trên Coolify.
- [ ] Environment variables đầy đủ, không còn giá trị của môi trường dev; `.env` không có trong repository.
- [ ] RustFS đã cấu hình, đã test upload và download (nếu có file storage).
- [ ] Fado SSO: callback URL đã đăng ký cho domain thật; bootstrap admin list do đội deploy đặt; bảng user không mang từ môi trường dev.
- [ ] Đã reconcile row count (nếu có data migration).
- [ ] HTTPS hoạt động trên domain thật.
- [ ] Đã bật scheduled backup trên Coolify và đã test restore một lần.

## 8. Post-deployment & Release Cycle

- End user chỉ nhập dữ liệu ở Production. Local chỉ để test.
- **Release cycle:** sửa và test ở Local → redeploy bằng `deploy-coolify` (skill push thay đổi, chạy migration nếu có, redeploy) → smoke test trên Production.
- Giữ bản trước để rollback khi bản mới lỗi; migration có breaking change với dữ liệu cũ phải được Supporter approve trước.
- Ghi mỗi lần deploy vào Session Log của `BACKLOG.md`: ngày, thay đổi, commit.
- Theo dõi user feedback trong tuần đầu sau mỗi major release.

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản phát hành đầu tiên |
| 1.1 | 2026-11-05 | Thuan | Đổi tên file, heading tiếng Anh, chuẩn hoá thuật ngữ chuyên ngành |
| 1.2 | 2026-11-09 | Thuan | Chuyển sang cấu trúc FDVC (mã tài liệu, đường dẫn mới); chỉ phục vụ nội bộ Fado: bỏ Vercel, Clerk/Better Auth, Neon; dev database chỉ Supabase |
| 1.3 | 2026-11-09 | Thuan | §6 theo skill `deploy-coolify` 1.0.0: bước 0 gate pre-release, SSO client bản thật, bước 7 ghi `DEPLOYMENT.md` |
| 1.4 | 2026-11-11 | Thuan | Trỏ phong cách giao diện sang `STYLE_DESIGN.md`, quyết định lưu tệp sang BRD 4.2 và `SYSTEM_DESIGN.md` |
