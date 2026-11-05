---
title: Skill Catalog
doc_id: VC-K01
audience: User vibecode, Technical Supporter
author: Thuan
version: 1.1
created: 2026-11-05
updated: 2026-11-05
status: Released — cột "How to Get" chờ điền
language: vi
---

# SKILL CATALOG

**Skill** là bộ hướng dẫn đóng gói sẵn giúp AI agent làm đúng một loại việc theo chuẩn công ty. Skill dùng được trong các AI tool hỗ trợ skill như Claude Code. Technical Supporter sẽ cung cấp skill cho bạn; bảng dưới giúp bạn biết có những skill nào và dùng ở bước nào.

**How to invoke:** nêu tên skill trong prompt, ví dụ: *"Dùng skill deploy-coolify để deploy project này lên Production."*

## 1. Core Workflow Skills

| Skill | Workflow step | Capability | Users | How to Get |
|---|---|---|---|---|
| `init-web` | 4. Prototype | Scaffold web app Next.js mới. Hỏi bằng ngôn ngữ nghiệp vụ, tự quyết mọi technical decision, tự setup database (Supabase hosted, không cần Docker) và Fado SSO khi cần | User | [điền] |
| `publish-to-git` | 5. Iterate, 6. Release | Commit và push source code lên GitLab hoặc GitHub an toàn: tạo repository, commit, push; chặn secret file như `.env` | User | [điền] |
| `minio-storage-integration` | 2. Scoping, 4. Prototype (khi có file upload) | Tích hợp S3-compatible object storage (MinIO, RustFS): upload, lưu metadata, resolve URL (proxy hoặc presigned URL), xoá file | User, Supporter | [điền] |
| `deploy-coolify` | 6. Release | Deploy lên Coolify: phân tích source code để suy ra cấu hình, xin API token, repository, domain; tạo deploy key cho private repo; provision PostgreSQL riêng; set environment variables; chạy migration; monitor tới khi ứng dụng chạy | **Chỉ user internal** | [điền] |
| `skill-creator` | Khi sản phẩm là một Skill | Tạo mới, chỉnh sửa và evaluate skill | User build Skill | [điền] |

```
① Discovery → ② Scoping → ③ Project Docs → ④ Prototype → ⑤ Iterate → ⑥ Release
              minio-storage-                 init-web       publish-to-git  publish-to-git
              integration (nếu có file)      minio-storage-…                deploy-coolify
```

## 2. Business Document Skills (Optional)

| Skill | Capability |
|---|---|
| `docx`, `xlsx`, `pptx`, `pdf` | Tạo hoặc đọc tài liệu Word, Excel, PowerPoint, PDF: export báo cáo, đọc biểu mẫu user gửi, chuyển BRD thành file gửi đối tác |

## 3. Proposed Skills (Not Yet Available)

| Proposed skill | Workflow step | Capability | Status |
|---|---|---|---|
| `brd-analyst` | 2. Scoping | Đóng gói BA assistant (`05-ba-assistant`) thành skill để chạy trực tiếp trong AI tool | Proposed |
| `init-docs` | 3. Project Docs | Copy template `docs/` vào project và điền theo project scale | Proposed |
| `pre-release-check` | 6. Release | Tự động chạy pre-release checklist (P-10) và go-live technical checklist | Proposed |

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản phát hành đầu tiên |
| 1.1 | 2026-11-05 | Thuan | Đổi tên file, heading tiếng Anh, chuẩn hoá thuật ngữ chuyên ngành |
