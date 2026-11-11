---
title: Templates
doc_id: FDVC-T00
audience: User vibecode, Technical Supporter, AI agent
author: Thuan
version: 3.1
created: 2026-11-05
updated: 2026-11-11
status: Released
language: vi
related: [FDVC-D04 Documentation Standard, FDVC-R01 P-04, FDVC-D03 Business Discovery Guide]
---

# TEMPLATES

| Template | Dùng khi | Ai dùng |
|---|---|---|
| [project-docs/docs/](project-docs/docs/) (FDVC-T01, T02, T04, T05, T07) | Mở dự án mới: bộ hồ sơ `docs/` copy vào thư mục dự án | User, AI agent, Supporter |
| [BUSINESS-REQUIREMENT-FORM.md](BUSINESS-REQUIREMENT-FORM.md) (FDVC-T08) | Phòng ban đề xuất nhu cầu, trước khi lập BRD | Phòng ban điền, Supporter nhận (FDVC-D03) |
| [FOLDER_STRUCTURE.md](FOLDER_STRUCTURE.md) (FDVC-T09) | Tham khảo cấu trúc thư mục của các dự án đã làm (fullstack Next.js, DDD, monorepo Turborepo / Nx). Chỉ để đọc, không phải đầu vào của skill | User, Supporter, developer |

Phần dưới mô tả bộ hồ sơ `project-docs/docs/`.

Template thư mục `docs/` dùng chung cho mọi project vibecode, mọi domain. AI agent đọc bộ hồ sơ này ở đầu mỗi session để không hỏi lại từ đầu và không đi sai hướng.

## 1. Usage

1. **Copy** thư mục `project-docs/docs/` vào gốc thư mục dự án (cạnh `package.json`).
2. **Điền frontmatter** đầu mỗi file (`project`, `owner`, `created`…) và mục Project Profile trong `AGENT.md`.
3. **Nhờ AI điền nội dung** bằng prompt **P-04**. AI tự lược bỏ phần không cần theo project scale. Dự án đã có `docs/BRD.md` v1.0: dùng skill **`design-docs`** thay cho bước 1–3, skill tự copy template và điền từ BRD.
4. **Mỗi session** bắt đầu bằng prompt **P-00**: AI đọc `GUIDE.md` rồi đọc tiếp theo reading order trong đó.

Các dòng bắt đầu bằng `> Gợi ý:` là hướng dẫn điền, xoá đi khi đã điền xong.

## 2. File Inventory & Requirement Level

| File | Template ID | Small (S) | Medium (M) | Large (L) |
|---|---|---|---|---|
| `AGENT.md` | FDVC-T01 | Required | Required | Required |
| `GUIDE.md` | FDVC-T02 | Required | Required | Required |
| `SYSTEM_DESIGN.md` | FDVC-T04 v2.1 | Đủ 10 phần, nội dung ngắn; §4.6–4.8 (BCNF, ràng buộc, ACID) bắt buộc | Full | Full, §2 theo module; Supporter approve |
| `STYLE_DESIGN.md` | FDVC-T07 v2.0 | §1–8 ngắn + một phần mở rộng §9 | Full | Full, nhiều phần mở rộng |
| `BACKLOG.md` | FDVC-T05 | Full (Lite chỉ cho dự án cá nhân) | Full | Full |

- `SYSTEM_DESIGN.md` thay cho `SPEC.md` (FDVC-T03, ngừng dùng: yêu cầu đọc thẳng ở BRD), `DESIGN.md` và `DECISIONS.md` (FDVC-T06, ngừng dùng: ADR nằm ở §8). `STYLE_DESIGN.md` thay `STYLE.md` và do skill `design-docs` sinh.
- Dự án rất lớn mới tách `DATABASE_DESIGN.md`, `API_DESIGN.md`, `SECURITY_DESIGN.md`, `decisions/ADR-xxx.md` khỏi `SYSTEM_DESIGN.md`, giữ nguyên số mục; ngưỡng tách ở skill `design-docs` (`references/doc-levels.md` §5).

## 3. Multi-project, Multi-language, Multi-domain

- **Multi-project:** mỗi project có `docs/` riêng. Trường `template` trong frontmatter ghi version template đã dùng, để biết project nào cần nâng cấp khi template thay đổi.
- **Multi-language:** trường `language` quy định ngôn ngữ viết tài liệu và ngôn ngữ AI trao đổi với Product Owner; UI languages ghi ở `AGENT.md` §1 và `STYLE_DESIGN.md` §7 (i18n). Heading viết bằng tiếng Anh nên team đa ngôn ngữ và AI dùng chung một cấu trúc; khi viết nội dung bằng ngôn ngữ khác, giữ nguyên số section và ID.
- **Multi-domain:** phần khác biệt theo ngành nằm ở BRD (Phần 3 Business Rules, 7.1 Glossary), `SYSTEM_DESIGN.md` §2 (thiết kế theo module) và `STYLE_DESIGN.md` §9 (Domain Extensions: ERP, CRM, fintech, game…). Các section còn lại giữ nguyên cấu trúc.

## 4. Shared Identifiers

| ID | Meaning | Location |
|---|---|---|
| `BO-xx` | Business objective | `BRD.md` 1.3 |
| `UC-xxx` | Use case | `BRD.md` 2.2; thiết kế ở `SYSTEM_DESIGN.md` §2.2, §2.4 |
| `FR-xxx` | Feature (functional requirement) | `BRD.md` 2.3; thiết kế ở `SYSTEM_DESIGN.md` §2.3 |
| `BR-xxx` | Business rule | `BRD.md` Phần 3; nơi kiểm soát ở `SYSTEM_DESIGN.md` §2.7 |
| `NFR-xxx` | Non-functional requirement | `BRD.md` 4.1; `SYSTEM_DESIGN.md` §7.2 |
| `AC-xxx` | Acceptance criterion | `BRD.md` Phần 5; `SYSTEM_DESIGN.md` §7.1 |
| `MOD-xx` | Module | `SYSTEM_DESIGN.md` §2.1 |
| `API-xxx` | Endpoint / server action | `SYSTEM_DESIGN.md` §5.3 |
| `PER-xxx` | Permission | `SYSTEM_DESIGN.md` §3.3 |
| `SCR-xxx` | Screen | `STYLE_DESIGN.md` §2 |
| `ADR-xxx` | Design decision | `SYSTEM_DESIGN.md` §8 (dự án tách file: `decisions/`) |
| `Mx-yy` | Task `yy` thuộc milestone `Mx` | `BACKLOG.md` |
| `O-xx` | Item blocked by owner | `BACKLOG.md` §2 |
| `Q-xx` | Open question | `BRD.md` 7.3, `BACKLOG.md` §9 |

Các ID `BO`, `UC`, `FR`, `BR`, `NFR`, `AC` sinh ra từ BRD (chuẩn FDVC-S04) và giữ nguyên khi sang `docs/`; BRD viết theo template cũ dùng `UC-xx`, `F-xx`, `BR-xx` thì giữ nguyên dạng đó. ID giúp traceability: task `M2-03` implement feature `FR-004` qua `API-006` trên màn hình `SCR-004`, tuân theo business rule `BR-002`, kiểm quyền `PER-003`, xong khi `AC-007` đạt, theo decision `ADR-007`.

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản phát hành đầu tiên |
| 1.1 | 2026-11-05 | Thuan | Heading tiếng Anh, chuẩn hoá thuật ngữ chuyên ngành |
| 2.0 | 2026-11-09 | Thuan | Thành README của `templates/` (FDVC): thêm bảng template gồm phiếu đề xuất FDVC-T08; bộ hồ sơ chuyển vào `project-docs/docs/`; cột requirement level theo quy mô S/M/L |
| 2.1 | 2026-11-09 | Thuan | Thêm FDVC-T09 `FOLDER_STRUCTURE.md`: mẫu cấu trúc dự án tham khảo |
| 2.2 | 2026-11-11 | Thuan | Shared identifiers theo chuẩn BRD FDVC-S03: `FR-xxx`, `UC-xxx`, `BR-xxx`, thêm `BO-xx`, `NFR-xxx`, `AC-xxx`; template SPEC, DESIGN, BACKLOG, GUIDE đổi ví dụ ID tương ứng |
| 2.3 | 2026-11-11 | Thuan | Dự án đã có BRD v1.0 dùng skill `design-docs`; template GUIDE, AGENT, BACKLOG v1.2 (đọc TRACEABILITY, vibecode bằng hội thoại theo use case, epic theo use case) |
| 3.0 | 2026-11-11 | Thuan | Bộ thiết kế mới theo `design-docs` 3.0.0: `SYSTEM_DESIGN.md` (FDVC-T04 v2.0, gộp SPEC, DESIGN, DECISIONS), `STYLE_DESIGN.md` (FDVC-T07 v2.0, thay STYLE); ngừng dùng FDVC-T03 SPEC, FDVC-T06 DECISIONS; thêm ID thiết kế `MOD`, `API`, `PER`, `SCR`, `ADR`; AGENT v1.3, GUIDE v1.3, BACKLOG v1.3 trỏ sang tài liệu mới |
| 3.1 | 2026-11-11 | Thuan | `SYSTEM_DESIGN.md` FDVC-T04 v2.1 theo `design-docs` 3.1.0: §4 thêm 4.6 Normalization (bắt buộc BCNF), 4.7 Data Integrity, 4.8 Transactions & Concurrency (ACID), 4.9 Migration & Data Lifecycle; §6.5 thêm quy tắc chuẩn hóa, ràng buộc, transaction. AGENT v1.4 thêm quy tắc database cho AI agent |
