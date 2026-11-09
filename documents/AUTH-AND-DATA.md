---
title: Authentication & Data Strategy
doc_id: FDVC-D05
audience: Technical Supporter (internal, không gửi cho user)
author: Thuan
version: 1.1
created: 2026-11-05
updated: 2026-11-05
status: Released — §6 chờ xác nhận
language: vi
related: [FDVC-G01 mục 6, FDVC-R01 P-13 → P-15, FDVC-D06]
---

# AUTHENTICATION & DATA STRATEGY

> **Purpose:** chọn đúng authentication strategy, authorization model và data hosting theo target user. User chỉ cần đọc FDVC-G01 mục 6 và dùng P-13 → P-15; tài liệu này là phần technical phía sau.

## 1. Strategy Selection

| Target user | Strategy | Authentication | Database (dev → prod) | Hosting |
|---|---|---|---|---|
| Nhân viên công ty (một hay nhiều người) | **1. Internal** | Fado SSO | Supabase/Neon → PostgreSQL trên Coolify | Coolify |
| Chỉ một mình user | **2A. Personal** | Clerk | Neon | Vercel |
| Khách hàng hoặc doanh nghiệp bên ngoài | **2B. Multi-tenant** | Better Auth (default) | Supabase/Neon → PostgreSQL trên Coolify hoặc managed database | Coolify hoặc managed hosting |

## 2. Core Principles

1. **Development phase:** dùng Supabase hoặc Neon (managed), không self-host. Chỉ dùng seed data.
2. **Authorization nằm trong database của ứng dụng,** không phụ thuộc identity provider. Identity provider chỉ trả lời "bạn là ai".
3. **Không tự build authentication từ đầu.**
4. **Không hard-code secret vào source code.** Đặt trong environment variables.
5. **Server-side authorization** cho mọi page và mọi API: user chưa được phép không truy cập được dữ liệu kể cả khi biết URL trực tiếp.

## 3. Strategy 1 — Internal (Fado SSO)

Fado SSO chỉ làm authentication; quyền truy cập do ứng dụng tự quản bằng cơ chế user approval. Cách làm giống nhau dù có một hay nhiều người dùng.

### 3.1 Bootstrap Admin Problem

Người build cũng đăng nhập qua SSO như mọi người, nên lần đầu họ ở trạng thái `Pending` và không ai approve được họ. **Giải pháp:** người build khai báo app owner, đội quản lý Coolify/SSO xác nhận bootstrap admin lúc deploy. Người build không tự approve mình.

### 3.2 Development Phase (Supabase or Neon)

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

## 4. Strategy 2A — Personal (Single User)

Stack **Clerk + Neon + Vercel** thường chạy được trên free tier, không cần thuê server hay database riêng.

- **Authentication:** Clerk, ví dụ Google sign-in. Không build user management.
- **Owner-only access:** ứng dụng luôn kiểm tra email đăng nhập khớp với owner email (đặt trong environment variable) rồi mới trả dữ liệu. Nếu plan Clerk cho phép, tắt public sign-up để thêm một lớp bảo vệ.
- **Database:** Neon. **Hosting:** Vercel.
- Không có bootstrap admin problem.
- **Lưu ý:** Vercel free tier (Hobby) thường dành cho mục đích cá nhân, phi thương mại. Sản phẩm có thu tiền hoặc phục vụ khách thì phải xem lại plan. Mở cho nhiều người: chuyển sang Strategy 2B.

## 5. Strategy 2B — Multi-tenant

Khác hẳn các strategy trên ở hai điểm: self sign-up, và tenant isolation (mỗi tổ chức chỉ thấy dữ liệu của chính mình).

| Option | Use when | Trade-offs |
|---|---|---|
| **Better Auth** (default) | Auth library chạy trong database của ứng dụng, có khái niệm organization | Người đăng ký đầu tiên của mỗi organization là org admin và invite được member |
| Clerk | Cần time-to-market nhanh, dùng tính năng Organizations | Per-user pricing, vendor lock-in với dữ liệu account |
| WorkOS | Khách hàng yêu cầu enterprise SSO/SAML riêng | Chi phí và complexity cao hơn |

**Go-live checklist bắt buộc:**

- [ ] Email verification và password reset.
- [ ] Rate limiting cho login sai.
- [ ] MFA cho admin account.
- [ ] Terms of Service và Privacy Policy; đối chiếu Nghị định 13/2023/NĐ-CP với bộ phận pháp chế nếu xử lý dữ liệu cá nhân.
- [ ] Tenant isolation test bằng hai tenant thử: user của tenant này không thấy dữ liệu của tenant kia.
- [ ] Đã bật backup và đã test restore.

**Approval gate:** với khách hàng doanh nghiệp, AI tóm tắt requirement và đề nghị chuyên gia review security và data residency trước khi go-live (prompt P-15).

## 6. Pending Verification

| # | Item | Impact | Verified by |
|---|---|---|---|
| 1 | Fado SSO có trả về verified email và stable subject ID không | Cơ chế auto-approve theo bootstrap admin list ở §3.3 phụ thuộc vào điều này. Nếu SSO có sẵn group hoặc role claim, có thể dùng trực tiếp thay cho environment variable | [điền: đội quản lý SSO] |
| 2 | Free tier limits hiện hành của Clerk, Neon, Vercel | Các plan thay đổi thường xuyên, chưa được tra cứu. Chưa ghi số cụ thể vào tài liệu | [điền: người phụ trách] |

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản phát hành đầu tiên, gộp từ tài liệu "Triển khai dữ liệu và đăng nhập" |
| 1.1 | 2026-11-05 | Thuan | Đổi tên file, heading tiếng Anh, chuẩn hoá thuật ngữ chuyên ngành |
