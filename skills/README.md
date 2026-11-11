---
title: Skill Catalog
doc_id: FDVC-K01
audience: User vibecode, Technical Supporter
author: Thuan
version: 2.0
created: 2026-11-05
updated: 2026-11-11
status: Released — cột "How to Get" chờ điền
language: vi
---

# SKILL CATALOG

**Skill** là bộ hướng dẫn đóng gói sẵn giúp AI agent làm đúng một loại việc theo chuẩn công ty. Skill dùng được trong các AI tool hỗ trợ skill như Claude Code. Technical Supporter sẽ cung cấp skill cho bạn; bảng dưới giúp bạn biết có những skill nào và dùng ở bước nào.

**How to invoke:** nêu tên skill trong prompt, ví dụ: *"Dùng skill deploy-coolify để deploy project này lên Production."*

## 1. Core Workflow Skills

| Skill | Workflow step | Capability | Users | How to Get |
|---|---|---|---|---|
| `init-project` | 3. Project Docs, 4. Prototype | Khởi tạo dự án ngay trong thư mục có sẵn `docs/`: `create-next-app .` + shadcn/ui (Inter, lucide, Tailwind 4, bản ổn định mới nhất), chốt phong cách theo loại hình sản phẩm thành `docs/STYLE.md`; dự án internal gắn sẵn Fado SSO, phân quyền theo SPEC, Supabase + Prisma 7, Dockerfile tự migrate cho `deploy-coolify`; sản phẩm có người dùng ngoài công ty thì dừng để Technical Supporter chuyển đội phát triển. **Thay thế `init-web`** | User, Supporter | [dist/init-project.skill](dist/init-project.skill) — xem §4 |
| `publish-to-git` | 5. Iterate, 6. Release | Commit và push source code lên GitLab hoặc GitHub an toàn: tạo repository, commit, push; chặn secret file như `.env` | User | [điền] |
| `minio-storage-integration` | 2. Scoping, 4. Prototype (khi có file upload) | Tích hợp S3-compatible object storage (MinIO, RustFS): upload, lưu metadata, resolve URL (proxy hoặc presigned URL), xoá file | User, Supporter | [điền] |
| `deploy-coolify` | 6. Release (Phase 5.2 Deploy) | Deploy lên Coolify (`deploy.fadoai.com`): chặn khi chưa có báo cáo `pre-release-check` hoặc tag `vX.Y`; đọc scaffold `init-project` (Dockerfile tự migrate, `/api/health`) để suy cấu hình; trình kế hoạch chờ user đồng ý; tạo deploy key cho repo GitLab riêng tư, PostgreSQL riêng (không Supabase), ứng dụng ghim đúng commit của tag; đặt env vars bản thật (SSO client bản thật, `SESSION_SECRET` mới, `ADMIN_EMAILS`, RustFS) qua script không lộ secret; theo dõi, smoke test trên domain thật, ghi `docs/releases/DEPLOYMENT.md`; triển khai lại và quay về bản trước. **Thay bản tổ chức dựa trên `init-web`** | **Chỉ user internal** | [dist/deploy-coolify.skill](dist/deploy-coolify.skill) — xem §4 |
| `skill-creator` | Khi sản phẩm là một Skill | Tạo mới, chỉnh sửa và evaluate skill | User build Skill | [điền] |
| `brd-analyst` | 2. Scoping | AI Business Analyst: phỏng vấn user bằng ngôn ngữ nghiệp vụ, tự co giãn theo quy mô Nhỏ / Vừa / Tiệm cận lớn (scope lớn vẫn phân tích đủ), kiểm tra pháp lý ngay từ đầu (chỉ ngưng khi vi phạm pháp luật), đánh giá giá trị dự án (MOV, SWOT, thu hồi vốn), chấm % khả năng làm được bằng vibecode (dự án hợp pháp không có kết luận "không làm được"), sinh `docs/BRD.md` bản Draft theo chuẩn 7 phần FDVC-S03: Use Case có ngoại lệ, Business Rules, acceptance criteria Given – When – Then, ma trận truy vết (`FR-xxx`, `BR-xxx`, `AC-xxx`), ước lượng | Supporter (cài vào AI của user) | [dist/brd-analyst.skill](dist/brd-analyst.skill) — xem §4 |
| `pre-release-check` | 6. Release (Phase 5.1 Pre-deploy) | Review code và check bảo mật trước khi phát hành: script kiểm tra tĩnh 15 mục (`.env` trong git, secret, `NEXT_PUBLIC_`, Supabase SDK, tệp trong database, migration, phân quyền ở server…), chạy lint/typecheck/test/build/audit, rà theo checklist công ty (Fado SSO, RustFS, Coolify), gọi `security-review` / `code-review` có sẵn khi có thay đổi đang chờ; kết luận Phát hành được / có điều kiện / chưa, ghi `docs/releases/PRE-RELEASE-*.md`. Chỉ đọc và báo cáo, không tự sửa hay deploy | User, Supporter | [dist/pre-release-check.skill](dist/pre-release-check.skill) — xem §4 |
| `brd-to-docs` | 3. Project Docs | Sinh `SPEC.md`, `DESIGN.md`, `BACKLOG.md`, `DECISIONS.md`, `GUIDE.md`, `AGENT.md` từ BRD v1.0 Baseline; giữ nguyên ID truy vết, co giãn theo quy mô, thêm bảng BRD Coverage trong SPEC; dừng hỏi lại nếu BRD còn Draft. Chạy **trước** `init-project` | User, Supporter | [dist/brd-to-docs.skill](dist/brd-to-docs.skill) — xem §4 |

```
① Discovery → ② Scoping → ③ Project Docs → ④ Prototype → ⑤ Iterate → ⑥ Release
              brd-analyst    brd-to-docs     init-project   publish-to-git  pre-release-check
              minio-storage- init-project    minio-storage-…                publish-to-git
                                                                            deploy-coolify
                             (STYLE.md)
              integration (nếu có file)
```

> Tổ chức cũng có một skill tên `deploy-coolify` (hiện trong Claude là `anthropic-skills:deploy-coolify`), viết cho dự án `init-web` (Drizzle, `npm run db:migrate`) và không kiểm tra cổng `pre-release-check`. Dự án vibecode dùng bản trong bộ tài liệu này; khi cài cả hai, gọi rõ *"skill deploy-coolify của Fado Vibecode"* hoặc gỡ bản tổ chức khỏi máy user.
>
> `init-web` (skill của tổ chức) vẫn tồn tại nhưng **không dùng cho dự án vibecode**: nó dùng npm, `src/`, Drizzle, `middleware.ts`, mẫu TailAdmin, trong khi chuẩn hiện tại là pnpm, shadcn, Prisma 7, `proxy.ts` (Next.js 16) và `STYLE.md`. Nếu user gọi `init-web`, AI nên đề xuất `init-project`.

## 2. Business Document Skills (Optional)

| Skill | Capability |
|---|---|
| `docx`, `xlsx`, `pptx`, `pdf` | Tạo hoặc đọc tài liệu Word, Excel, PowerPoint, PDF: export báo cáo, đọc biểu mẫu user gửi, chuyển BRD thành file gửi đối tác |

## 3. Proposed Skills (Not Yet Available)

| Proposed skill | Workflow step | Capability | Status |
|---|---|---|---|
| `review-docs` | 2. Scoping (Phase 2 Review & Baseline) | Rà BRD: nhất quán, mục trống, `[Giả định]` chưa xác nhận, feature thiếu acceptance criteria | Proposed |
| `as-built-report` | 6. Release (Phase 5.2) | Sinh ma trận truy vết BRD ↔ sản phẩm thật, đề xuất re-baseline | Proposed |

## 4. Installing a Packaged Skill

Skill do bộ tài liệu này đóng gói nằm ở [dist/](dist/), mã nguồn để chỉnh sửa nằm ở thư mục cùng tên (ví dụ [brd-analyst/](brd-analyst/)). File `.skill` và `.zip` có cùng nội dung, chọn file mà AI tool của bạn nhận.

| AI tool | Cách cài |
|---|---|
| Claude app (web, desktop) | Mở phần quản lý Skills trong Settings, tải lên file `.skill` hoặc `.zip` |
| Claude Code — cho mọi project trên máy | Giải nén `.zip` vào `~/.claude/skills/` (kết quả: `~/.claude/skills/<tên-skill>/SKILL.md`) |
| Claude Code — chỉ một project | Giải nén vào `<project>/.claude/skills/` |

| Skill | Version | File | Gọi bằng câu như |
|---|---|---|---|
| `brd-analyst` | 1.3.0 | `dist/brd-analyst.skill`, `.zip` | *"Dùng skill brd-analyst để lấy yêu cầu cho dự án quản lý nghỉ phép."* |
| `brd-to-docs` | 1.1.0 | `dist/brd-to-docs.skill`, `.zip` | *"BRD duyệt rồi, dùng skill brd-to-docs sinh tài liệu dự án trong fanaro-erp/docs/."* |
| `init-project` | 1.1.1 | `dist/init-project.skill`, `.zip` | *"Dùng skill init-project dựng dự án fanaro-erp theo BRD trong docs/."* |
| `pre-release-check` | 1.0.1 | `dist/pre-release-check.skill`, `.zip` | *"Dùng skill pre-release-check kiểm tra fanaro-erp trước khi phát hành."* |
| `deploy-coolify` | 1.0.0 | `dist/deploy-coolify.skill`, `.zip` | *"Dùng skill deploy-coolify đưa fanaro-erp bản v1.0 lên Production, tên miền fanaro.fadoai.com."* |

Skill cũng tự kích hoạt khi user mô tả đúng nhu cầu. **`init-project` cần điền trước khi phân phối nội bộ:** secret của Fado SSO test client trong `references/fado-sso.md` §2 (để trống trong repo vì repo tài liệu có thể được chia sẻ ra ngoài).

**Đóng gói lại sau khi sửa:** nén thư mục skill (bỏ thư mục `evals/`) thành `dist/<tên-skill>.zip`, đường dẫn bên trong dạng `<tên-skill>/SKILL.md`; copy thành `dist/<tên-skill>.skill`. Tăng `metadata.version` trong `SKILL.md` mỗi lần phát hành. `brd-to-docs/assets/templates/` là bản sao của `templates/project-docs/docs/` (trừ `STYLE.md`): khi sửa template, copy lại vào đó rồi đóng gói lại. Thư mục `evals/` chứa test case, chạy được bằng `claude plugin eval .` từ thư mục skill.

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản phát hành đầu tiên |
| 1.1 | 2026-11-05 | Thuan | Đổi tên file, heading tiếng Anh, chuẩn hoá thuật ngữ chuyên ngành |
| 1.2 | 2026-11-06 | Thuan | Phát hành skill `brd-analyst` 1.0.0 (đóng gói tại `dist/`); thêm §4 hướng dẫn cài skill |
| 1.3 | 2026-11-06 | Thuan | Phát hành `init-project` 1.0.0 thay `init-web` cho dự án vibecode; cập nhật workflow diagram |
| 1.4 | 2026-11-06 | Thuan | Phát hành `brd-to-docs` 1.0.0 (thay đề xuất `init-docs`); `brd-analyst` 1.0.1 trỏ bàn giao sang `brd-to-docs` |
| 1.5 | 2026-11-09 | Thuan | Chuyển sang `skills/` (FDVC), đổi tên thành README; `init-project` 1.1.0 dựng ngay trong thư mục dự án (`create-next-app .`, `.env`); `brd-analyst` 1.0.2, `brd-to-docs` 1.0.1 cập nhật mã tài liệu, đường dẫn; đóng gói lại `dist/` |
| 1.6 | 2026-11-09 | Thuan | Phát hành `pre-release-check` 1.0.0 (Phase 5.1 Pre-deploy: review code + check bảo mật); thêm `review-docs`, `as-built-report` vào danh sách đề xuất |
| 1.7 | 2026-11-09 | Thuan | Phát hành `deploy-coolify` 1.0.0 trong bộ tài liệu (thay bản tổ chức dựa trên `init-web`): cổng pre-release + tag, script `coolify.mjs` không lộ secret, `DEPLOYMENT.md`, triển khai lại / quay về bản trước |
| 1.8 | 2026-11-09 | Thuan | `brd-analyst` 1.1.0: chấm % khả năng làm được (mức A–E từng hạng mục, `references/feasibility.md`), scope lớn / có user ngoài công ty vẫn lập BRD đầy đủ, thêm eval `external-portal-still-analyzed`; `brd-to-docs` 1.0.2 và `pre-release-check` 1.0.1 đọc feasibility dạng %; đóng gói lại `dist/` |
| 1.9 | 2026-11-10 | Thuan | `brd-analyst` 1.2.0 theo FDVC-S01 §V: Gate pháp lý là lý do duy nhất để ngưng; BRD mục 7.0 ghi MOV, SWOT, mức hữu dụng, thu hồi vốn (không tự đặt đơn giá); thêm eval `illegal-purpose-hard-stop`, `lawful-project-noncompliant-feature`; đóng gói lại `dist/` |
| 2.0 | 2026-11-11 | Thuan | `brd-analyst` 1.3.0: BRD theo chuẩn 7 phần FDVC-S03 (AS-IS, TO-BE, Gap Analysis; Use Case có luồng thay thế và ngoại lệ kèm trạng thái dữ liệu; Business Rules có Condition / Expected Behavior / Exception; NFR 7 nhóm; Acceptance Criteria Given – When – Then; ma trận truy vết), ID `FR-xxx`, `UC-xxx`, `BR-xxx`, `AC-xxx`; thêm grader cho eval `small-leave-request`. `brd-to-docs` 1.1.0: mapping theo số mục mới, giữ ID `AC-xxx` sang SPEC §6 và DESIGN §12, vẫn nhận BRD bản cũ (mapping §5); template dự án đổi ví dụ ID. `init-project` 1.1.1 trỏ số mục BRD mới; đóng gói lại `dist/` |
