---
title: Authentication & Data Strategy
doc_id: FDVC-D05
audience: Technical Supporter (internal, không gửi cho user)
author: Thuan
version: 2.2
created: 2026-11-05
updated: 2026-11-11
status: Released — §6 chờ xác nhận
language: vi
related: [FDVC-G01 mục 6, FDVC-R01 P-13 → P-15, FDVC-D06]
---

# AUTHENTICATION & DATA STRATEGY

> **Purpose:** chọn đúng authentication strategy, authorization model và data hosting theo target user. User chỉ cần đọc FDVC-G01 mục 6 và dùng P-13 → P-15; tài liệu này là phần technical phía sau.

## 1. Strategy Selection

FDVC chỉ phục vụ sản phẩm nội bộ Fado: mọi end user là nhân viên công ty, mọi sản phẩm đăng nhập bằng Fado SSO và chạy trên Coolify.

| Target user | Strategy | Authentication | Database (dev → prod) | Hosting |
|---|---|---|---|---|
| Nhân viên công ty (một bộ phận hoặc nhiều bộ phận) | **1. Internal** | Fado SSO + user approval | Supabase → PostgreSQL trên Coolify | Coolify |
| Chỉ người build dùng (công cụ cá nhân phục vụ công việc) | **1A. Owner-only** | Fado SSO, chỉ owner email | Supabase → PostgreSQL trên Coolify | Coolify |
| Khách hàng, đối tác, người ngoài công ty | **Out of scope** | — | — | — |

## 2. Core Principles

1. **Development phase:** dùng Supabase (managed), không self-host. Chỉ dùng seed data.
2. **Authorization nằm trong database của ứng dụng,** không phụ thuộc identity provider. Identity provider chỉ trả lời "bạn là ai".
3. **Không tự build authentication từ đầu.**
4. **Không hard-code secret vào source code.** Đặt trong environment variables.
5. **Server-side authorization** cho mọi page và mọi API: user chưa được phép không truy cập được dữ liệu kể cả khi biết URL trực tiếp.

## 3. Strategy 1 — Internal (Fado SSO)

Fado SSO chỉ làm authentication; quyền truy cập do ứng dụng tự quản bằng cơ chế user approval. Cách làm giống nhau dù có một hay nhiều người dùng.

### 3.1 Bootstrap Admin Problem

Người build cũng đăng nhập qua SSO như mọi người, nên lần đầu họ ở trạng thái `Pending` và không ai approve được họ. **Giải pháp:** người build khai báo app owner, đội quản lý Coolify/SSO xác nhận bootstrap admin lúc deploy. Người build không tự approve mình.

### 3.2 Development Phase (Supabase)

- Người build khai báo email của mình là **dev admin** trong environment config của môi trường dev.
- Nhờ đó tự test được toàn bộ flow: user mới `Pending`, approve, reject, suspend.
- Quyền này chỉ có hiệu lực trong database dev.

### 3.3 Production Deployment (Coolify)

1. Người build ghi vào handoff request: "App owner là email abc@congty.com".
2. Đội quản lý Coolify/SSO xác minh đúng người, rồi đặt email đó vào environment variable của Production (bootstrap admin list, ví dụ `INITIAL_ADMIN_EMAILS`).
3. Khi app owner đăng nhập SSO lần đầu, hệ thống đối chiếu verified email từ SSO với danh sách này và tự approve làm admin.
4. Từ đó admin approve user khác ngay trong ứng dụng. User mới đăng nhập ở trạng thái `Pending` và không thấy dữ liệu nào.

Không có đường privilege escalation cho người build: bootstrap admin list chỉ đội deploy sửa được, và ứng dụng không có chức năng tự cấp quyền admin ngoài danh sách đó.

### 3.4 Mandatory Rules

- Luôn có **ít nhất 2 admin**; không cho suspend hay gỡ admin cuối cùng.
- User record lưu: email, full name, SSO subject ID, status (`Pending` / `Approved` / `Rejected` / `Suspended`), role, approved_by, approved_at.
- Offboarding: suspend ở cả SSO và trong ứng dụng.
- User chưa được approve không truy cập được dữ liệu, kể cả khi biết URL trực tiếp.

### 3.5 Production Data Migration

- **Review bảng user và permission trước khi go-live.** Nếu dump mang theo các bảng này, quyền dev admin sẽ đi theo sang Production mà không qua xác nhận của đội deploy.
- Chỉ migrate business data; user account tạo lại trên Production theo §3.3.
- Đăng ký SSO callback URL cho domain thật.
- Quy trình data migration chung: FDVC-D06 §4.

## 4. Strategy 1A — Owner-only Tool

Công cụ chỉ người build dùng cho công việc của mình (tổng hợp báo cáo, theo dõi việc cá nhân). Dùng chung stack và quy trình deploy với Strategy 1 để không phát sinh tài khoản, dịch vụ ngoài công ty.

- **Authentication:** Fado SSO như Strategy 1.
- **Owner-only access:** ứng dụng chỉ chấp nhận email nằm trong owner list (environment variable, ví dụ `INITIAL_ADMIN_EMAILS`); mọi email khác bị từ chối, không có màn hình approve user.
- **Bootstrap:** owner list ở Production do đội deploy đặt như §3.3.
- Muốn mở cho đồng nghiệp: bật user approval, chuyển sang Strategy 1, không cần đổi authentication.
- Không dùng dịch vụ cá nhân bên ngoài (Clerk, Vercel, Neon…) cho dữ liệu công việc.

## 5. Out of Scope — Users Outside Fado

Sản phẩm có end user là khách hàng, đối tác hoặc người ngoài công ty **không nằm trong phạm vi FDVC**, vì cần quyết định mà người không chuyên không tự làm được: cách đăng ký và đăng nhập cho người ngoài, tách dữ liệu giữa các tổ chức (tenant isolation), tuân thủ Nghị định 13/2023/NĐ-CP về dữ liệu cá nhân, hosting và SLA.

Supporter làm:

1. Lập PROPOSAL (skill `handle-requirements`), rồi Charter và BRD (skill `generate-docs`) đầy đủ như bình thường và chấm % khả năng làm được (FDVC-D02 §5): phần cho người ngoài mức D, phần nội bộ đi kèm (quản trị, báo cáo cho nhân viên) chấm như bình thường.
2. Chuyển BRD cho [điền: đội phát triển phụ trách sản phẩm ra bên ngoài] để đánh giá và chọn giải pháp.
3. User vibecode có thể làm **prototype không có dữ liệu thật** để minh hoạ ý tưởng, không phát hành.

Trang giới thiệu tĩnh (không đăng nhập, không lưu dữ liệu) cho người ngoài xem: hỏi [điền: bộ phận Marketing / IT] trước khi làm, vì liên quan thương hiệu và tên miền công ty.

## 6. Pending Verification

| # | Item | Impact | Verified by |
|---|---|---|---|
| 1 | Fado SSO có trả về verified email và stable subject ID không | Cơ chế auto-approve theo bootstrap admin list ở §3.3 phụ thuộc vào điều này. Nếu SSO có sẵn group hoặc role claim, có thể dùng trực tiếp thay cho environment variable | [điền: đội quản lý SSO] |
| 2 | Đầu mối nhận BRD của sản phẩm cho người ngoài công ty (§5) | Không có đầu mối thì nhu cầu bị treo hoặc user tự làm ngoài quy trình | [điền: người phụ trách] |

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản phát hành đầu tiên, gộp từ tài liệu "Triển khai dữ liệu và đăng nhập" |
| 1.1 | 2026-11-05 | Thuan | Đổi tên file, heading tiếng Anh, chuẩn hoá thuật ngữ chuyên ngành |
| 2.0 | 2026-11-09 | Thuan | Chỉ phục vụ nội bộ Fado: bỏ Strategy 2A (Clerk/Neon/Vercel) và 2B (multi-tenant), thêm 1A Owner-only trên Fado SSO, §5 Out of Scope cho sản phẩm có user ngoài công ty |
| 2.1 | 2026-11-09 | Thuan | §5 bước 1: chấm % khả năng làm được (phần cho người ngoài mức D, phần nội bộ chấm bình thường) thay cho gắn cứng 🔴 |
| 2.2 | 2026-11-11 | Thuan | Sản phẩm có người dùng ngoài: lập PROPOSAL bằng `handle-requirements`, Charter và BRD bằng `generate-docs` |
