---
title: Danh sách skill
doc_id: VC-K01
audience: User vibecode, Technical Supporter
author: Thuan
version: 1.0
created: 2026-11-05
updated: 2026-11-05
status: Ban hành — cột "Cách nhận" chờ điền
language: vi
---

# DANH SÁCH SKILL

**Skill** là bộ hướng dẫn đóng gói sẵn giúp AI làm đúng một loại việc theo chuẩn công ty. Skill dùng được trong các công cụ AI hỗ trợ skill như Claude Code. Đội hỗ trợ sẽ cung cấp skill cho bạn; bảng dưới giúp bạn biết có những skill nào và dùng ở bước nào.

**Cách gọi một skill:** nêu tên skill trong yêu cầu, ví dụ: *"Dùng skill deploy-coolify để đưa dự án này lên Production."*

## 1. Skill trong quy trình vibecode

| Skill | Dùng ở bước | Làm gì | Ai dùng | Cách nhận |
|---|---|---|---|---|
| `init-web` | 4. Bản chạy thử | Dựng website Next.js mới. Hỏi bằng ngôn ngữ nghiệp vụ, tự quyết mọi lựa chọn kỹ thuật, tự thiết lập nơi lưu dữ liệu (Supabase, không cần cài Docker) và đăng nhập Fado SSO khi cần | User | [điền] |
| `publish-to-git` | 5. Hoàn thiện, 6. Phát hành | Lưu mốc và đưa mã nguồn lên GitLab hoặc GitHub an toàn: tạo kho, commit, push; chặn tệp bí mật như `.env` | User | [điền] |
| `minio-storage-integration` | 2. Chốt yêu cầu, 4. Bản chạy thử (khi có lưu tệp) | Tích hợp kho lưu trữ tệp chuẩn S3 (MinIO, RustFS): tải lên, lưu thông tin tệp, tạo đường dẫn truy cập, xoá tệp | User, Supporter | [điền] |
| `deploy-coolify` | 6. Phát hành | Đưa sản phẩm lên Coolify: đọc mã nguồn để suy ra cấu hình, xin token, kho mã, tên miền; tạo deploy key cho kho riêng tư; tạo PostgreSQL riêng; đặt biến môi trường; chạy migration; theo dõi tới khi trang chạy | **Chỉ user internal** | [điền] |
| `skill-creator` | Khi sản phẩm là một Skill | Tạo mới, chỉnh sửa và đánh giá skill | User làm Skill | [điền] |

```
① Định hình → ② Chốt yêu cầu → ③ Hồ sơ → ④ Bản chạy thử → ⑤ Hoàn thiện → ⑥ Phát hành
               minio-storage-                init-web        publish-to-git   publish-to-git
               integration (nếu có tệp)      minio-storage-…                  deploy-coolify
```

## 2. Skill hỗ trợ tài liệu nghiệp vụ (tuỳ chọn)

| Skill | Làm gì |
|---|---|
| `docx`, `xlsx`, `pptx`, `pdf` | Tạo hoặc đọc tài liệu Word, Excel, PowerPoint, PDF: xuất báo cáo, đọc biểu mẫu user gửi, chuyển BRD thành file gửi đối tác |

## 3. Đề xuất bổ sung (chưa có)

| Skill đề xuất | Dùng ở bước | Làm gì | Trạng thái |
|---|---|---|---|
| `brd-analyst` | 2. Chốt yêu cầu | Đóng gói trợ lý BA (`05-tro-ly-ba`) thành skill để chạy trực tiếp trong công cụ AI | Đề xuất |
| `init-docs` | 3. Hồ sơ | Chép bộ mẫu `docs/` vào dự án và điền theo quy mô | Đề xuất |
| `pre-release-check` | 6. Phát hành | Chạy tự động checklist trước phát hành (P-10) và checklist go-live kỹ thuật | Đề xuất |

| Phiên bản | Ngày | Tác giả | Thay đổi |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản ban hành đầu tiên |
