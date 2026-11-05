---
project: "[Tên dự án]"
doc: DESIGN
version: "0.1"
status: "[Nháp / Đã duyệt]"
owner: "[Chủ dự án]"
reviewer: "[Supporter, nếu có]"
created: "[YYYY-MM-DD]"
updated: "[YYYY-MM-DD]"
language: "[vi]"
template: "VC-T04 v1.0 — Thuan, 2026-11-05"
---

# DESIGN — [Tên dự án] (Design Document)

> Gợi ý: AI soạn dựa trên `SPEC.md`, Supporter rà soát khi dự án ở mức Vàng hoặc Đỏ. Chủ dự án đọc mục 9 (giao diện). Dự án cá nhân chỉ cần mục 2, 6, 11. Không ghi giá trị bí mật vào file này, chỉ ghi tên biến.

## 1. Tổng quan kiến trúc (Architecture Overview)

- **Loại hình:** [Web / PWA]
- **Mô tả ngắn:** [Ứng dụng Next.js, cơ sở dữ liệu PostgreSQL, đăng nhập qua Fado SSO, tệp lưu ở RustFS]

```
[Trình duyệt / PWA] → [Next.js: giao diện + API] → [PostgreSQL]
                                   ↘ [RustFS: tệp]   ↘ [Fado SSO: xác thực]
```

## 2. Công nghệ (Technology Stack)

| Thành phần | Lựa chọn | Phiên bản | Lý do |
|---|---|---|---|
| Khung ứng dụng | Next.js | [x.y] | Chuẩn công ty, dựng bằng `init-web` |
| Cơ sở dữ liệu | PostgreSQL (thử: Supabase/Neon; thật: Coolify) | [x.y] | Chuẩn công ty |
| Truy cập dữ liệu | Prisma | [x.y] | Quản lý cấu trúc bảng qua migration |
| Xác thực | [Fado SSO / Clerk / Better Auth] | [x.y] | Theo đối tượng người dùng |
| Lưu tệp | [RustFS / Không dùng] | — | — |
| Triển khai | [Coolify / Vercel] | — | — |

## 3. Cấu trúc thư mục (Folder Structure)

```
[Dán cấu trúc thư mục chính sau khi dựng dự án, kèm một dòng giải thích mỗi thư mục]
```

## 4. Cơ sở dữ liệu (Database Design)

| Bảng | Mục đích | Trường chính | Quan hệ |
|---|---|---|---|
| [users] | [Tài khoản] | [id, email, name, status, role] | — |
| [leave_requests] | [Đề nghị nghỉ phép] | [id, user_id, from_date, to_date, status] | [users 1–n] |

Quy tắc: mọi thay đổi cấu trúc đi qua migration; không lưu tệp vào cơ sở dữ liệu.

## 5. API và xử lý phía máy chủ (API Specification)

| Phương thức, đường dẫn | Chức năng | Vai trò được gọi | Ghi chú |
|---|---|---|---|
| [POST /api/leave-requests] | [F-01 Tạo đề nghị] | [Nhân viên] | [Chống ghi trùng bằng id do giao diện sinh] |

## 6. Xác thực và phân quyền (Authentication & Authorization)

- **Hướng xác thực:** [1 Nội bộ Fado SSO / 2A Cá nhân / 2B Nhiều tổ chức]
- **Quản trị viên đầu tiên:** [Đọc từ biến môi trường, đội triển khai đặt ở Production]
- **Trạng thái tài khoản:** [Chờ duyệt / Đã duyệt / Từ chối / Tạm khoá]

| Hành động | [Vai trò 1] | [Vai trò 2] | [Quản trị viên] |
|---|---|---|---|
| [Tạo đề nghị] | ✅ | ✅ | ✅ |
| [Duyệt đề nghị] | ❌ | ✅ (của đội mình) | ✅ |

Mọi kiểm tra quyền thực hiện ở phía máy chủ.

## 7. Lưu trữ tệp (File Storage)

[Không lưu tệp] hoặc: loại tệp, dung lượng tối đa, cách đặt tên, ai xem, ai xoá, cách tạo đường dẫn truy cập.

## 8. Tích hợp hệ thống ngoài (Integrations)

[Không có tích hợp] hoặc: hệ thống, dữ liệu trao đổi, chiều đồng bộ, tần suất, cách xử lý khi hệ thống ngoài lỗi.

## 9. Giao diện (UI/UX)

| Hạng mục | Quy ước |
|---|---|
| Nguyên tắc | [Mỗi trang một nút chính; thao tác được bằng một tay trên điện thoại] |
| Màu sắc | [Màu chủ đạo, màu nền, màu báo lỗi, màu thành công] |
| Chữ | [Phông hỗ trợ tiếng Việt có dấu; cỡ 16px cho nội dung] |
| Khoảng cách | [Bội số của 8px] |
| Thành phần dùng chung | [Nút, ô nhập, bảng, hộp thoại xác nhận, thông báo] |
| Chế độ tối | [Có / Không] |

**Sơ đồ trang (Sitemap):** [Đăng nhập → Trang chủ → Danh sách → Chi tiết → Quản trị]

**Luồng thao tác chính (User Flow):** [Nhân viên tạo đề nghị: mở biểu mẫu → nhập → gửi → nhận thông báo kết quả]

## 10. Bảo mật (Security)

- Dữ liệu nhạy cảm và cách bảo vệ: [Mô tả]
- Nhật ký thao tác (audit log): [Có / Không, ghi những hành động nào]
- Giới hạn: [Số lần đăng nhập sai, dung lượng tải lên]

## 11. Môi trường và triển khai (Environments & Deployment)

| Mục | Local | Production |
|---|---|---|
| Địa chỉ | `http://localhost:3000` | [tên miền] |
| Cơ sở dữ liệu | [Supabase / Neon] | PostgreSQL trên Coolify |
| Lưu tệp | [Kho phát triển] | RustFS trên Coolify |
| Cách triển khai | Chạy trên máy | Skill `deploy-coolify` |

**Biến môi trường** (chỉ ghi tên, không ghi giá trị): `[DATABASE_URL]`, `[AUTH_*]`, `[S3_*]`, `[INITIAL_ADMIN_EMAILS]`

## 12. Kiểm thử và Definition of Done (Testing & DoD)

- **Kiểm tra tự động:** typecheck, lint, test, build.
- **Test case chính:** [Liệt kê theo F-xx, gồm trường hợp lỗi và dữ liệu khó]
- **Definition of Done:** đúng tiêu chí nghiệm thu trong `SPEC.md`; kiểm tra tự động đều qua; đã xem trên điện thoại và máy tính; có trạng thái đang tải, rỗng, lỗi; đã thử với từng vai trò; không có bí mật trong mã và giao diện; tài liệu đã cập nhật.

## Lịch sử thay đổi

| Phiên bản | Ngày | Người sửa | Thay đổi |
|---|---|---|---|
| 0.1 | [YYYY-MM-DD] | [Tên] | Bản nháp đầu tiên |
