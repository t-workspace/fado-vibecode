---
project: "[Tên project]"
doc: SYSTEM_DESIGN
version: "0.1"
status: "[Draft / In Review / Approved]"
scale: "[S / M / L]"
users_scope: "[Internal / External]"
doc_mode: "[single / split: DATABASE, API, SECURITY, ADR]"
owner: "[Technical Supporter — email]"
author: "[design-docs / người soạn]"
source_brd: "BRD.md v[1.0] — duyệt [YYYY-MM-DD] bởi [người duyệt]"
created: "[YYYY-MM-DD]"
updated: "[YYYY-MM-DD]"
language: "[vi]"
template: "FDVC-T04 v2.1 — Thuan, 2026-11-11"
standard: FDVC-S06
---

# SYSTEM DESIGN SPECIFICATION — [Tên project]

> Gợi ý: đặc tả kiến trúc và thiết kế hệ thống, làm cơ sở để AI agent và developer triển khai. Yêu cầu nghiệp vụ nằm ở `BRD.md` (baseline, chỉ đọc): tài liệu này **trích ID** (UC, FR, BR, NFR, AC) và chỉ ghi phần thiết kế, không chép lại văn bản BRD. Giữ đủ 10 phần ở mọi quy mô; dự án nhỏ rút ngắn nội dung (vài dòng, một bảng ngắn) trước khi nghĩ tới bỏ heading. Mục không áp dụng ghi `Không áp dụng — [lý do]`. Không ghi secret, chỉ ghi tên biến môi trường.

**Tài liệu liên quan:** `BRD.md` (yêu cầu) · `STYLE_DESIGN.md` (UI/UX và giao diện) · `BACKLOG.md` (kế hoạch thực hiện) · `TRACEABILITY.md` (truy vết sống)

---

## 1. SYSTEM ARCHITECTURE — KIẾN TRÚC HỆ THỐNG

### 1.1 System Overview

- **Purpose:** [Một câu: hệ thống giải quyết vấn đề nghiệp vụ nào cho ai — BRD 1.2, BO-01…]
- **System Context:** [Tác nhân và hệ thống bên ngoài trao đổi dữ liệu với hệ thống — sơ đồ bên dưới]
- **System Scope:** Phase 1 gồm [UC-001…UC-00n, MOD-01…]. Ngoài phạm vi (BRD 1.5): [liệt kê]. Phase sau: [liệt kê].

```mermaid
flowchart LR
  A1["[Tác nhân 1]"] --> SYS["[Tên hệ thống]"]
  A2["[Tác nhân 2]"] --> SYS
  SYS <--> IDP["[Fado SSO]"]
  SYS <--> EXT["[Hệ thống bên ngoài]"]
```

### 1.2 Architecture Design

| Item | Design |
|---|---|
| Architecture principles | [VD: kiểm tra quyền ở server; một nguồn dữ liệu duy nhất cho mỗi thực thể; giải pháp đơn giản nhất đạt AC] |
| Architectural style & patterns | [VD: modular monolith Next.js full-stack · BFF cho xác thực · Server Actions cho thao tác ghi · truy cập dữ liệu qua Prisma] |

**System Architecture Diagram**

```
[Browser / PWA] → [Next.js: UI (Server Components) + Server Actions / Route Handlers] → [PostgreSQL]
                              ↘ [RustFS: object storage]      ↘ [Fado SSO: identity provider]
```

**Component / Module Architecture**

| Component | Responsibility | Depends on |
|---|---|---|
| [`app/` — presentation] | [Route, layout, điều hướng; gọi vào `features/`] | [`features/*`] |
| [`features/<module>/`] | [Nghiệp vụ của module: action, query, validation, component riêng] | [`lib/db`, `lib/auth`] |
| [`lib/auth`, `lib/rbac`] | [Phiên đăng nhập, `requireRole()`, `scopeWhere()`] | [Fado SSO] |

### 1.3 Technology Stack

| Layer | Choice | Version | Rationale |
|---|---|---|---|
| Frontend | Next.js (App Router), React, shadcn/ui (Base UI, Tailwind CSS 4), font Inter, icon lucide | [Điền khi init-project] | Chuẩn công ty |
| Backend | Next.js Server Actions, Route Handlers (Node.js runtime) | [Điền khi init-project] | Một codebase full-stack |
| Database | PostgreSQL (dev: Supabase hosted; prod: Coolify), Prisma ORM | [Điền khi init-project] | Chuẩn công ty, migration có kiểm soát |
| Authentication | [Fado SSO (OIDC, BFF) / Không cần / Chờ Technical Supporter chốt (FDVC-D05)] | — | BRD 4.2 |
| File storage | [RustFS (S3-compatible) / Không dùng] | — | BRD 4.2 |
| Frameworks & libraries | [zod (validation), …] — danh sách đầy đủ ở ADR-001 | — | — |

**Version management:** dùng bản stable mới nhất tại thời điểm dựng; không dùng pre-release (RC, beta, canary); không tự nâng major version; khoá phiên bản bằng `pnpm-lock.yaml`.

### 1.4 Infrastructure Architecture

| Environment | Purpose | Hosting | Database | File storage | URL |
|---|---|---|---|---|---|
| Development | Phát triển, thử ở máy | Máy người làm (`pnpm dev`) | Supabase hosted | [Bucket dev / Không] | `http://localhost:3000` |
| Staging | [Không dùng — dự án nội bộ S, M / UAT trước Production] | [Coolify] | [PostgreSQL riêng] | [...] | [...] |
| Production | Người dùng thật | Coolify (skill `deploy-coolify`) | PostgreSQL trên Coolify | RustFS trên Coolify | [domain] |

- **Deployment architecture:** [Docker image build từ repo GitLab; `docker/entrypoint.sh` chạy migration trước khi khởi động; chỉ phát hành tag `vX.Y` sau khi `pre-release-check` đạt]
- **Environment variables** (chỉ ghi tên): `DATABASE_URL`, `SESSION_SECRET`, `[AUTH_*]`, `[S3_*]`, `ADMIN_EMAILS`

### 1.5 Source Code Organization

- **Repository structure:** [Một repo GitLab chứa code và `docs/` / monorepo]
- **Folder structure:** [Điền khi init-project — cây thư mục chính, mỗi thư mục một dòng mô tả]
- **Package layout per module:** [`features/<module>/`: `actions.ts`, `queries.ts`, `schema.ts` (zod), `components/`]

Quy tắc đặt tên ở §6.3.

---

## 2. DOMAIN & FUNCTIONAL DESIGN — THIẾT KẾ NGHIỆP VỤ VÀ CHỨC NĂNG

> Gợi ý: thiết kế từng phân hệ từ BRD Phần 2–3. Quy mô S thường chỉ một module, mỗi mục vài dòng. Quy mô L lặp 2.3–2.7 theo từng module.

### 2.1 Module Overview

| Module ID | Module name | Business purpose | Responsibilities | Boundaries (không làm) | Dependencies & integrations |
|---|---|---|---|---|---|
| MOD-01 | [Tên module] | [BO-01] | [UC-001, UC-002; FR-001…FR-003] | [Việc thuộc module khác hoặc ngoài phạm vi] | [MOD-00 Identity; Fado SSO] |

### 2.2 Actors & Use Cases

| Actor (BRD 2.1.1) | System role | Use cases | Data access scope (§3.4) |
|---|---|---|---|
| [Tên tác nhân đúng như BRD] | `[ROLE_CODE]` | UC-001, UC-003 | [Owner / Department / Global] |

```mermaid
flowchart LR
  A1(["[Tác nhân 1]"]) --- UC1(["UC-001 [Tên]"])
  A2(["[Tác nhân 2]"]) --- UC2(["UC-002 [Tên]"])
```

### 2.3 Functional Specifications

> Gợi ý: một thẻ cho mỗi FR Phase 1; FR phase sau chỉ cần dòng ở `BACKLOG.md` §4–5. Không chép mô tả BRD 2.3.1, chỉ ghi cách hệ thống thực hiện.

**FR-001 — [Tên chức năng]** · UC-001 · MOD-01 · P0

| Item | Design |
|---|---|
| Entry point | [SCR-002 → API-001 `submitLeave`] |
| Input | [Trường, ràng buộc — BRD 2.3.3; schema `[tênSchema]`] |
| Processing logic | [1. `requireRole(...)` · 2. validate · 3. mở transaction (§4.8): kiểm BR-001 · 4. ghi `[bảng]` trạng thái `[STATE]` · 5. commit · 6. phát `[DomainEvent]` sau commit] |
| Output | [Kết quả trên màn hình, thông báo, dữ liệu sau khi ghi] |
| Expected behavior | AC-001, AC-002 |

### 2.4 Business Workflow

> Gợi ý: luồng nghiệp vụ đã có ở BRD 2.2.2; mục này ghi hệ thống xử lý từng nhánh. S: một sơ đồ cho use case chính. M, L: mỗi use case có FR P0.

```mermaid
sequenceDiagram
  actor U as [Tác nhân]
  participant UI as SCR-002
  participant A as API-001
  participant DB as PostgreSQL
  U->>UI: Nhập và gửi
  UI->>A: payload + idempotencyKey
  A->>DB: kiểm BR-001; ghi bản ghi
  A-->>UI: kết quả
```

| Flow | BRD ref | System handling |
|---|---|---|
| Main flow | UC-001 bước 1–n | [Như sơ đồ] |
| Alternative flow | UC-001 A1 | [...] |
| Exception flow | UC-001 E1 | [Mã lỗi §5.6, dữ liệu sau lỗi, có rollback không] |

### 2.5 State Management

| Entity | States (giá trị lưu — nhãn BRD) | Initial / final |
|---|---|---|
| [`leave_requests`] | [`PENDING` Chờ duyệt · `APPROVED` Đã duyệt · `REJECTED` Từ chối] | [PENDING / APPROVED, REJECTED] |

```mermaid
stateDiagram-v2
  [*] --> PENDING: FR-001
  PENDING --> APPROVED: FR-002 (BR-002)
  PENDING --> REJECTED: FR-002, có lý do
```

| From → To | Trigger (actor, action) | Guard condition | Side effects |
|---|---|---|---|
| [PENDING → APPROVED] | [Tác nhân, API-002] | [BR-002; người duyệt khác người gửi] | [Cập nhật số dư; thông báo người gửi] |

### 2.6 Domain Model

| Entity / Value object | Type | Key attributes | Relationships | Module |
|---|---|---|---|---|
| [LeaveRequest] | Entity (aggregate root) | [period, type, status] | [n–1 User] | MOD-01 |
| [DateRange] | Value object | [from ≤ to] | — | MOD-01 |

**Domain events:** [`LeaveRequestSubmitted` → thông báo người duyệt (BRD 2.3.4)] hoặc `Không áp dụng — [lý do]`.

### 2.7 Business Invariants

| Rule | Type | Enforced at | Error / response |
|---|---|---|---|
| BR-001 [Tên quy tắc] | Business rule | [Server action API-001, trong transaction, khoá dòng số dư (§4.8)] | [`LEAVE_BALANCE_EXCEEDED` — "Không đủ ngày phép (còn X ngày)"] |
| [from_date ≤ to_date] | Validation rule | [Schema zod, client và server; `CHECK` ở database (§4.7)] | [Lỗi tại trường] |
| [Mỗi đơn thuộc đúng một user] | Data integrity | [FK `user_id` NOT NULL] | — |
| [Không sửa đơn đã duyệt] | Constraint | [Guard trạng thái ở action cập nhật] | [`INVALID_STATE`] |

### 2.8 Module Integration

| Integration | Type | Data exchanged | Direction · frequency | Failure handling |
|---|---|---|---|---|
| [MOD-01 → MOD-00 Identity] | Internal | [user, role] | [Đồng bộ, mỗi request] | — |
| [Tên hệ thống ngoài] | External ([REST / file / webhook]) | [...] | [Một chiều, hằng ngày] | [Retry, ghi log, báo admin; BRD 2.1.2] |

---

## 3. SECURITY & AUTHORIZATION DESIGN — THIẾT KẾ BẢO MẬT VÀ PHÂN QUYỀN

### 3.1 Authentication

- **Authentication method:** [Fado SSO — OIDC Authorization Code + PKCE, mô hình BFF / Chờ Technical Supporter chốt (FDVC-D05) / Không cần]
- **Session / token management:** [Token giữ ở server; trình duyệt chỉ có cookie phiên httpOnly, Secure, SameSite=Lax; hết hạn sau [8 giờ]; đăng xuất huỷ phiên]
- **Account lifecycle:** [Pending → Approved → Suspended; bootstrap admin từ `ADMIN_EMAILS`]

### 3.2 Authorization Model

- **Model:** [RBAC, bổ sung điều kiện theo thuộc tính (ABAC) cho phạm vi dữ liệu và trạng thái bản ghi]

| Role (code) | Actor (BRD) | Description |
|---|---|---|
| `[STAFF]` | [Tên tác nhân] | [...] |
| `ADMIN` | [Quản trị hệ thống] | [Quản lý người dùng, cấu hình] |

### 3.3 Permission Matrix

> Gợi ý: dựng từ BRD 2.3.5; mỗi dòng là một quyền có ID. Ô ✅ ghi kèm scope (§3.4) khi khác Global. Mọi kiểm tra quyền thực hiện ở server; ẩn nút trên giao diện chỉ là phụ.

| ID | Resource | Action | [Role 1] | [Role 2] | [Admin] |
|---|---|---|---|---|---|
| PER-001 | [`leave_requests`] | Create | ✅ (Owner) | ✅ | ✅ |
| PER-002 | [`leave_requests`] | Approve / Reject | ❌ | ✅ (Department) | ✅ |

### 3.4 Data Access Scope

| Scope | Meaning | Roles | Implementation |
|---|---|---|---|
| Global | Toàn bộ dữ liệu | [ADMIN, ...] | Không lọc |
| Organization | Trong một công ty / chi nhánh | [Không áp dụng — một tổ chức] | `where: { orgId }` |
| Department | Dữ liệu của phòng, team | [...] | `where: { departmentId }` |
| User / Owner | Dữ liệu của chính mình | [...] | `where: { ownerId }` |

Mọi truy vấn danh sách và chi tiết đi qua hàm dùng chung `scopeWhere(user)`.

### 3.5 Security Policies

| Policy | Design |
|---|---|
| Access restrictions | [Least privilege; mọi trang và action gọi `requireUser()` / `requireRole()`; giới hạn tần suất đăng nhập sai] |
| Data protection | [Dữ liệu nhạy cảm theo NFR Security: … ; HTTPS; không ghi dữ liệu cá nhân vào log; yêu cầu pháp lý nếu BRD nêu, VD Nghị định 13/2023/NĐ-CP] |
| Audit logging | [Bảng `audit_logs` cho duyệt, từ chối, xoá, đổi quyền: ai, lúc nào, giá trị trước và sau / Không áp dụng — lý do] |
| Secrets management | Chỉ trong biến môi trường; `.env.example` chỉ có tên biến |

---

## 4. DATABASE DESIGN — THIẾT KẾ CƠ SỞ DỮ LIỆU

> Gợi ý: bắt buộc chuẩn hóa BCNF (§4.6), toàn vẹn dữ liệu do database giữ (§4.7) và transaction ACID cho thao tác cần nó (§4.8), ở mọi quy mô. Chỉ tách sang `DATABASE_DESIGN.md` khi đạt ngưỡng tách của skill; khi tách, phần này giữ tóm tắt một đoạn và đường dẫn, file tách giữ nguyên số mục 4.x.

### 4.1 Database Architecture

[PostgreSQL, schema `public`; Prisma quản lý schema và migration; không lưu file binary trong database, chỉ lưu metadata và object key]

### 4.2 Entity Relationship Diagram (ERD)

```mermaid
erDiagram
  users ||--o{ leave_requests : submits
```

### 4.3 Database Schema

**`[leave_requests]`** — [Mục đích bảng] ([FR-001, FR-002])

| Column | Type | Null | Key / constraint | Description |
|---|---|---|---|---|
| id | uuid | No | PK | |
| [user_id] | uuid | No | FK → users.id | [Người tạo] |
| [status] | enum `[LeaveStatus]` | No | default `[PENDING]` | §2.5 |
| created_at, updated_at | timestamptz | No | | |

### 4.4 Data Dictionary

> Gợi ý: chỉ ghi ý nghĩa nghiệp vụ của giá trị mã hoá (enum, mã danh mục, đơn vị, định dạng); mô tả từng cột đã có ở 4.3.

| Element | Values / format | Business meaning |
|---|---|---|
| [`LeaveStatus`] | [PENDING, APPROVED, REJECTED] | [Nhãn hiển thị: Chờ duyệt, Đã duyệt, Từ chối] |

### 4.5 Indexing Strategy

| Table | Index | Serves |
|---|---|---|
| [`leave_requests`] | [(user_id, status)] | [Danh sách "đơn của tôi" — NFR-001] |

### 4.6 Normalization — chuẩn hóa (3NF, BCNF)

> Gợi ý: bắt buộc mọi bảng nghiệp vụ đạt **BCNF** (do đó đạt 3NF). Ghi khoá ứng viên nghiệp vụ (ngoài `id`) và phụ thuộc hàm chính; cột `id` không làm bảng tự đạt chuẩn. Giá trị lưu đúng như lúc giao dịch (giá bán, địa chỉ trên hoá đơn) ghi `snapshot`, không phải vi phạm. Giá trị suy ra được lưu lại (tổng, số dư, tồn) là phi chuẩn hóa có chủ đích: bắt buộc ADR ở §8.3.

Mọi bảng nghiệp vụ đạt BCNF; ngoại lệ liệt kê ở cột Note kèm ADR.

| Table | Candidate keys | Key functional dependencies | Normal form | Note |
|---|---|---|---|---|
| [`leave_requests`] | [`id`] | [`id → user_id, type, from_date, to_date, status`] | BCNF | |
| [`leave_balances`] | [`id`; `(user_id, year)`] | [`(user_id, year) → remaining_days`] | [BCNF] | [Giá trị suy ra, lưu để khoá khi trừ — ADR-005] |

### 4.7 Data Integrity — toàn vẹn dữ liệu

> Gợi ý: quy tắc nào database diễn đạt được thì khai báo thành ràng buộc database, không chỉ kiểm ở code. Chỉ ghi ràng buộc ngoài PK/FK `Restrict` mặc định.

| Type | Table | Constraint | Rule (BR / BRD) |
|---|---|---|---|
| Entity | [`leave_types`] | [`UNIQUE (code) WHERE deleted_at IS NULL`] | [Mã loại nghỉ duy nhất — BRD 2.3.3] |
| Referential | [`leave_requests.user_id`] | [FK → `users.id` `ON DELETE RESTRICT`] | [Không xoá người dùng còn đơn] |
| Domain | [`leave_requests`] | [`CHECK (from_date <= to_date)`] | [Validation 2.3.3] |
| Business | [`leave_requests`] | [`EXCLUDE USING gist (user_id WITH =, daterange(from_date, to_date, '[]') WITH &&) WHERE status <> 'REJECTED'`] | [BR-002 không trùng ngày] |

- **Delete policy:** [Mặc định `Restrict`; `Cascade` chỉ cho quan hệ thành phần: …; xoá mềm bằng `deleted_at` khi BRD 2.3.6 yêu cầu lưu lịch sử]

### 4.8 Transactions & Concurrency — giao dịch và ACID

> Gợi ý: mỗi thao tác ghi nhiều dòng / nhiều bảng, hoặc kiểm-rồi-ghi (kiểm số dư rồi trừ, kiểm trùng rồi tạo, kiểm trạng thái rồi chuyển) một dòng. Không gọi bên ngoài (email, HTTP, upload) trong transaction. Thao tác ghi một dòng mà ràng buộc §4.7 đã giữ đủ thì không cần liệt kê.

| Operation | API / FR | Tables written | Isolation & concurrency control | On conflict |
|---|---|---|---|---|
| [Duyệt đơn nghỉ] | [API-002 / FR-002] | [`leave_requests`, `leave_balances`, `audit_logs`] | [READ COMMITTED; cập nhật có điều kiện `status = 'PENDING'`; `SELECT … FOR UPDATE` dòng `leave_balances`; kiểm lại BR-001] | [`INVALID_STATE` / `LEAVE_BALANCE_EXCEEDED`, rollback toàn bộ] |

- **Durability:** chỉ báo thành công sau khi commit; giữ cấu hình ghi bền mặc định của PostgreSQL.
- **Idempotency:** [`idempotency_key` UNIQUE trên `[bảng]` cho API-001]

### 4.9 Migration & Data Lifecycle

- **Migration:** mọi thay đổi schema qua Prisma migration; ràng buộc Prisma không khai báo được (CHECK, EXCLUDE, unique một phần) viết SQL trong migration; mỗi use case thêm migration của nó; không sửa migration đã chạy trên Production.
- **Seed & legacy data:** seed một user thử cho mỗi role ở môi trường dev; dữ liệu cũ [BRD 4.3: không có / import từ …].
- **Backup & retention:** [Theo BRD 4.3 / sao lưu PostgreSQL hằng ngày trên Coolify]

---

## 5. API DESIGN — THIẾT KẾ API

> Gợi ý: chỉ tách sang `API_DESIGN.md` khi đạt ngưỡng tách; file tách giữ nguyên số mục 5.x.

### 5.1 API Architecture

[Server Actions cho thao tác ghi từ giao diện; Route Handlers (`app/api/...`) cho webhook, tích hợp, tải tệp và `api/health`; không có public API cho bên thứ ba ở Phase 1]

### 5.2 API Conventions

- **Naming:** action dạng `verbNoun` (`submitLeave`); route REST danh từ số nhiều, kebab-case (`/api/leave-requests`).
- **Response:** `{ ok: true, data }` hoặc `{ ok: false, error: { code, message, fields? } }`.
- **Idempotency:** thao tác ghi nhận `idempotencyKey` do client sinh, chống ghi trùng khi bấm nhiều lần.
- **Pagination, sorting, filtering:** [Phân trang 20 dòng; sắp xếp mặc định `created_at desc`; lọc theo …]

### 5.3 API Endpoint Specifications

| ID | Endpoint / action | Method | Description | Request | Response | Permission | FR |
|---|---|---|---|---|---|---|---|
| API-001 | [`submitLeave`] | Server Action | [Gửi đơn] | [`{ type, from, to, reason, idempotencyKey }`] | [`{ id, status }`] | PER-001 | FR-001 |
| API-00n | [`GET /api/health`] | GET | Healthcheck cho Coolify | — | `{ status }` | Public | — |

### 5.4 API Validation Rules

[Validate input bằng schema zod ở server (bắt buộc) và ở client (trải nghiệm); quy tắc lấy từ §2.7; bỏ qua hoặc từ chối trường không khai báo]

### 5.5 API Authorization

[Mỗi endpoint, action gọi `requireRole()` theo cột Permission ở 5.3 và áp `scopeWhere()` (§3.4) trước khi đọc hoặc ghi]

### 5.6 Error Handling

| Code | HTTP | Meaning | User message |
|---|---|---|---|
| `VALIDATION_ERROR` | 400 | Dữ liệu vào không hợp lệ | Lỗi tại từng trường |
| `UNAUTHENTICATED` | 401 | Chưa đăng nhập, phiên hết hạn | Chuyển tới trang đăng nhập |
| `FORBIDDEN` | 403 | Không đủ quyền | "Bạn không có quyền thực hiện thao tác này" |
| `NOT_FOUND` | 404 | Không có hoặc ngoài phạm vi dữ liệu | "Không tìm thấy" |
| `CONFLICT`, `INVALID_STATE` | 409 | Trùng dữ liệu (vi phạm `UNIQUE` / `EXCLUDE`), sai trạng thái, bản ghi đã bị người khác sửa (`version` lệch) | [Câu cụ thể theo quy tắc] |
| `INTERNAL_ERROR` | 500 | Lỗi không lường trước | "Có lỗi, vui lòng thử lại"; chi tiết chỉ ghi log |

### 5.7 API Versioning

[Không áp dụng cho Server Actions (triển khai cùng giao diện). Route Handler dành cho hệ thống ngoài: tiền tố `/api/v1/`, giữ tương thích ngược trong cùng major version]

---

## 6. ENGINEERING STANDARDS — QUY CHUẨN PHÁT TRIỂN

> Gợi ý: mặc định theo chuẩn công ty (`AGENT.md` §8, FDVC-T09 Folder Structure). Mỗi mục giữ dòng mặc định và chỉ thêm điểm riêng của dự án; không chép lại toàn bộ chuẩn.

### 6.1 Project Structure Rules

Theo mẫu A của FDVC-T09 (fullstack Next.js): không có `src/`; `app/` chỉ chứa route, layout và gọi vào `features/`; cấu hình môi trường ở `lib/env.ts`. [Điểm riêng]

### 6.2 Module & Package Layout Rules

Mỗi module là một thư mục `features/<module>/`; module khác chỉ dùng qua phần export công khai, không import file nội bộ của nhau; code dùng chung ở `lib/`, component dùng chung ở `components/`. [Điểm riêng]

### 6.3 Naming Conventions

| Item | Convention |
|---|---|
| Bảng, cột database | `snake_case`; bảng là danh từ số nhiều (`leave_requests`) |
| Prisma model | `PascalCase` số ít, map tên bảng bằng `@@map` |
| Component React | `PascalCase`; tên file `kebab-case.tsx` |
| Server action, hàm | `camelCase` dạng `verbNoun` |
| Role, enum | `UPPER_SNAKE_CASE` |
| Route | `kebab-case`, danh từ số nhiều |
| Commit | Conventional Commits `type(scope): description` |

### 6.4 Coding Standards

TypeScript strict, không dùng `any`; ESLint theo cấu hình Next.js; mặc định Server Component, chỉ thêm `"use client"` khi cần tương tác; không hard-code chuỗi hiển thị khi giao diện đa ngôn ngữ. [Điểm riêng]

### 6.5 Database Design Rules

- **Chuẩn hóa:** mọi bảng nghiệp vụ đạt BCNF (§4.6); không cột danh sách, cột lặp, JSON chứa dữ liệu cần lọc; không chép cột từ bảng khác trừ `snapshot`; lưu giá trị suy ra phải có ADR.
- **Toàn vẹn:** mọi quan hệ có FK (mặc định `Restrict`); mọi khoá nghiệp vụ có `UNIQUE`; quy tắc diễn đạt được bằng `CHECK` / `EXCLUDE` thì khai báo ở database, không chỉ kiểm ở code.
- **Transaction:** thao tác ghi nhiều bảng hoặc kiểm-rồi-ghi chạy trong một transaction có cách chống tranh chấp (§4.8); không gọi bên ngoài trong transaction; transaction ngắn, có timeout.
- Mọi bảng có `id` (uuid), `created_at`, `updated_at`; bảng nghiệp vụ quan trọng có `created_by_id`; tiền lưu số nguyên đơn vị đồng hoặc `numeric`, không dùng số thực; thời gian lưu `timestamptz` (UTC), hiển thị giờ Việt Nam; mọi thay đổi schema qua migration. [Điểm riêng]

### 6.6 API Design Rules

Theo §5.2; mọi thao tác ghi có idempotency; không trả dữ liệu ngoài phạm vi §3.4; không trả trường nhạy cảm không cần cho màn hình. [Điểm riêng]

### 6.7 Error Handling Standards

Mã lỗi theo §5.6; người dùng chỉ thấy câu dễ hiểu bằng ngôn ngữ giao diện, không thấy stack trace; lỗi không lường trước ghi log kèm request id; mọi màn hình có error state (`STYLE_DESIGN.md` §6).

### 6.8 Logging & Monitoring

Log có cấu trúc ở server; không ghi token, mật khẩu, dữ liệu cá nhân; `api/health` cho healthcheck của Coolify; [kênh cảnh báo khi lỗi / Không áp dụng — dự án S].

### 6.9 Testing Standards

- **Test strategy:** [unit test cho BR và công thức; integration test cho action + database; e2e cho luồng chính (M, L)]
- **Acceptance tests:** mỗi AC của FR P0 có ít nhất một test tự động, tên test chứa ID AC (`it("AC-002 vượt ngày phép bị chặn")`). Nội dung AC ở BRD Phần 5; kết quả ghi ở `TRACEABILITY.md`.
- **CI checks:** typecheck, lint, test, build.
- **Definition of Done:** đạt các AC của task; CI checks đều pass; đã review responsive trên mobile và desktop; có loading, empty, error state; đã test với từng role; không có secret trong code, log và giao diện; `BACKLOG.md`, `TRACEABILITY.md` và tài liệu liên quan đã cập nhật.

### 6.10 Dependency Management Rules

Thêm dependency phải có lý do và ghi vào ADR-001; ưu tiên thư viện đã có trong dự án; chỉ dùng bản stable; chạy `pnpm audit` trước khi phát hành. [Điểm riêng]

---

## 7. DESIGN TRACEABILITY — MA TRẬN TRUY VẾT THIẾT KẾ

> Gợi ý: theo dõi liên kết giữa yêu cầu nghiệp vụ và thành phần thiết kế, một dòng cho mỗi FR Phase 1. `TRACEABILITY.md` (mỗi AC một dòng) lấy cột Design từ bảng này.

### 7.1 Functional Traceability

| Use Case | Function | Business Rule | API | Database | Permission | Screen | Acceptance Criteria |
|---|---|---|---|---|---|---|---|
| UC-001 | FR-001 | BR-001 | API-001 | [`leave_requests`] | PER-001 | SCR-002 | AC-001, AC-002 |

### 7.2 BRD Coverage

| BRD | Items | Design section | Note |
|---|---|---|---|
| 1.5 | Phạm vi, ngoài phạm vi | §1.1 | |
| 2.1.1, 2.3.5 | Tác nhân, phân quyền | §2.2, §3 | |
| 2.1.2 | Hệ thống bên ngoài | §2.8 | [Không áp dụng: BRD ghi không tích hợp] |
| 2.3.2, 2.3.6 | Trạng thái, quy tắc dữ liệu | §2.5, §4.7, §4.9 | |
| Phần 4 | NFR-001… | [§4.5, §3.5, §6.8] | |
| 4.2 | Ba quyết định nền tảng | §8 ADR-002…ADR-004 | |

---

## 8. DESIGN DECISIONS — QUYẾT ĐỊNH THIẾT KẾ

> Gợi ý: ghi ADR rút gọn ngay trong file này; chỉ chuyển sang `decisions/ADR-xxx.md` khi tách file. Quyết định khó đảo ngược (data model, authentication, cost, security, dependency lớn) giữ **Proposed** cho tới khi được duyệt. Luôn ghi rejected alternatives để không ai đề xuất lại.

| ID | Decision | Category | Status | Needs approval by |
|---|---|---|---|---|
| ADR-001 | Dependency list | Technology | Proposed | Technical Supporter |

Mẫu một ADR:

```markdown
#### ADR-xxx — [Tên quyết định]
- **Status:** Proposed / Accepted / Superseded by ADR-yyy · **Date:** [YYYY-MM-DD]
- **Context:** [Vấn đề, ràng buộc; nguồn BRD]
- **Decision:** [Đã chọn gì]
- **Rationale:** [Vì sao]
- **Rejected alternatives:** [Phương án đã cân nhắc và lý do loại]
- **Consequences:** [Tác động, cách kiểm chứng; điều kiện cần xem lại]
```

### 8.1 Architecture Decisions

[ADR về kiến trúc, xác thực, lưu tệp]

### 8.2 Technology Decisions

#### ADR-001 — Dependency list

- **Status:** Proposed · **Date:** [YYYY-MM-DD]
- **Context:** Kiểm soát số lượng dependency để dự án dễ bảo trì và an toàn.
- **Decision:**

| Package | Version | Purpose | Rationale |
|---|---|---|---|
| [prisma] | [Điền khi init-project] | ORM | Chuẩn công ty |

- **Will not add:** [Package và lý do, VD thư viện UI thứ hai trùng chức năng shadcn/ui]
- **Rejected alternatives:** [VD bản RC của package X]
- **Consequences:** `init-project` điền phiên bản thật; thêm package mới phải cập nhật ADR này.

### 8.3 Database Decisions

[ADR về lưu dữ liệu, mô hình dữ liệu, xoá mềm; mỗi bảng không đạt BCNF hoặc mỗi giá trị suy ra được lưu lại (số dư, tồn, tổng) một ADR: nguồn sự thật, cập nhật trong cùng transaction, cách đối soát]

### 8.4 API Decisions

[ADR về Server Actions hay Route Handlers, định dạng phản hồi / Không áp dụng — theo chuẩn §5]

### 8.5 Business & Technical Trade-offs

[Đánh đổi giữa nghiệp vụ và kỹ thuật, VD xuất Excel thay cho tích hợp tự động ở Phase 1 / Không có]

---

## 9. CHANGE & PROJECT TRACKING — QUẢN LÝ THAY ĐỔI

### 9.1 Change Log

| Version | Date | Description | Author |
|---|---|---|---|
| 0.1 | [YYYY-MM-DD] | Bản đầu, sinh từ BRD v[1.0] | design-docs |

### 9.2 Open Issues & Pending Decisions

> Gợi ý: chỉ ghi điểm còn mở **ảnh hưởng thiết kế** (ADR Proposed, `[Giả định]` cần Technical Supporter xác nhận, mâu thuẫn trong BRD). Việc cần làm và câu hỏi nghiệp vụ theo dõi ở `BACKLOG.md` §2, §9.

| ID | Description | Affects | Owner | Status |
|---|---|---|---|---|
| [ADR-001] | [Chờ init-project điền phiên bản thật] | §1.3, §8.2 | [Technical Supporter] | Open |

---

## 10. REFERENCES — TÀI LIỆU THAM CHIẾU

- `PROJECT_CHARTER.md`, `BRD.md` v[1.0], `TRACEABILITY.md`
- `STYLE_DESIGN.md`, `BACKLOG.md`
- [Khi tách file: `DATABASE_DESIGN.md`, `API_DESIGN.md`, `SECURITY_DESIGN.md`, `decisions/ADR-xxx.md`]
- [FDVC-D05 Auth & Data, FDVC-T09 Folder Structure, tài liệu API của hệ thống tích hợp]
