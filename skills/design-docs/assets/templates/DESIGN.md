---
project: "[Tên project]"
doc: DESIGN
version: "0.1"
status: "[Draft / Approved]"
owner: "[Product Owner]"
reviewer: "[Supporter, nếu có]"
created: "[YYYY-MM-DD]"
updated: "[YYYY-MM-DD]"
language: "[vi]"
template: "FDVC-T04 v1.2 — Thuan, 2026-11-09"
---

# DESIGN DOCUMENT — [Tên project]

> Gợi ý: AI draft dựa trên `SPEC.md`, Supporter review khi project ở level Yellow hoặc Red. Product Owner đọc §9 (UI/UX). Project personal chỉ cần §2, 6, 11. Không ghi giá trị secret vào file này, chỉ ghi tên biến.

## 1. Architecture Overview

- **Product type:** [Web app / PWA]
- **Summary:** [Next.js full-stack, PostgreSQL, authentication qua Fado SSO, file storage trên RustFS]

```
[Browser / PWA] → [Next.js: UI + API routes / server actions] → [PostgreSQL]
                                   ↘ [RustFS: object storage]  ↘ [Fado SSO: identity provider]
```

## 2. Technology Stack

| Layer | Choice | Version | Rationale |
|---|---|---|---|
| Framework | Next.js (App Router) + shadcn (Base UI, Tailwind 4, Inter, lucide) | [x.y] | Company standard, scaffold bằng `init-project` |
| Database | PostgreSQL (dev: Supabase; prod: Coolify) | [x.y] | Company standard |
| ORM | Prisma | [x.y] | Schema management qua migration |
| Authentication | Fado SSO | [x.y] | Company standard (FDVC-D05) |
| File storage | [RustFS / Không dùng] | — | — |
| Hosting | Coolify | — | Company standard |

## 3. Project Structure

```
[Dán folder structure chính sau khi scaffold, kèm một dòng mô tả mỗi folder]
```

## 4. Database Design

| Table | Purpose | Key columns | Relationships |
|---|---|---|---|
| [users] | [User accounts] | [id, email, name, status, role] | — |
| [leave_requests] | [Leave requests] | [id, user_id, from_date, to_date, status] | [users 1–n] |

Rules: mọi thay đổi schema đi qua migration; không lưu file binary vào database.

## 5. API Specification

| Method & path | Feature | Allowed roles | Notes |
|---|---|---|---|
| [POST /api/leave-requests] | [FR-001 Tạo đề nghị] | [Staff] | [Idempotency bằng client-generated UUID] |

## 6. Authentication & Authorization

- **Authentication strategy:** [1 Internal — Fado SSO + user approval / 1A Owner-only — Fado SSO, chỉ owner email]
- **Bootstrap admin:** [Đọc từ environment variable, đội deploy đặt ở Production]
- **Account status:** [Pending / Approved / Rejected / Suspended]

**Permission Matrix (RBAC)**

| Action | [Role 1] | [Role 2] | [Admin] |
|---|---|---|---|
| [Tạo đề nghị] | ✅ | ✅ | ✅ |
| [Approve đề nghị] | ❌ | ✅ (team scope) | ✅ |

Mọi authorization check thực hiện ở server side.

## 7. File Storage

[Không có file storage] hoặc: file types, max file size, object key naming, access policy (ai xem, ai xoá), cách sinh URL truy cập (proxy hoặc presigned URL).

## 8. Integrations

[Không có integration] hoặc: hệ thống, dữ liệu trao đổi, sync direction, frequency, error handling khi hệ thống ngoài lỗi.

## 9. UI/UX Design

> Quy ước giao diện chi tiết (màu, typography, bố cục, component, pattern) nằm ở **`docs/STYLE.md`**, do skill `init-project` chốt theo loại hình sản phẩm. Mục này chỉ tóm tắt và ghi sitemap, user flow.

| Item | Convention |
|---|---|
| Product type & preset | [VD: ERP — preset "ERP / phần mềm nghiệp vụ"] |
| Design principles | [Mỗi trang một primary action; thao tác được bằng một tay trên mobile] |
| Color, typography, spacing | Xem `STYLE.md` §2–4 |
| Shared components | Xem `STYLE.md` §5 |
| Dark mode | [Có / Không] |

**Sitemap:** [Login → Home → List → Detail → Admin]

**Main User Flows:** [Staff tạo đề nghị: mở form → nhập → submit → nhận notification kết quả]

## 10. Security

- Sensitive data và cách bảo vệ: [Mô tả]
- Audit log: [Có / Không, ghi những action nào]
- Limits: [Rate limit đăng nhập sai, max upload size]

## 11. Environments & Deployment

| Item | Local | Production |
|---|---|---|
| URL | `http://localhost:3000` | [domain] |
| Database | Supabase | PostgreSQL trên Coolify |
| File storage | [Dev storage] | RustFS trên Coolify |
| Deployment | Chạy local | Skill `deploy-coolify` |

**Environment variables** (chỉ ghi tên, không ghi giá trị): `[DATABASE_URL]`, `[AUTH_*]`, `[S3_*]`, `[INITIAL_ADMIN_EMAILS]`

## 12. Testing & Definition of Done

- **CI checks:** typecheck, lint, test, build.
- **Key test cases:** [Mỗi AC-xxx của feature P0 là một test case (giữ ID AC), gồm negative case và edge case]
- **Definition of Done:** đúng acceptance criteria trong `SPEC.md`; CI checks đều pass; đã review responsive trên mobile và desktop; có loading, empty, error state; đã test với từng role; không có secret trong code và UI; tài liệu đã cập nhật.

## Revision History

| Version | Date | Editor | Changes |
|---|---|---|---|
| 0.1 | [YYYY-MM-DD] | [Tên] | Initial draft |
