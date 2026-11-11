---
title: Templates
doc_id: FDVC-T00
audience: User vibecode, Technical Supporter, AI agent
author: Thuan
version: 2.3
created: 2026-11-05
updated: 2026-11-11
status: Released
language: vi
related: [FDVC-D04 Documentation Standard, FDVC-R01 P-04, FDVC-D03 Business Discovery Guide]
---

# TEMPLATES

| Template | Dùng khi | Ai dùng |
|---|---|---|
| [project-docs/docs/](project-docs/docs/) (FDVC-T01…T07) | Mở dự án mới: bộ hồ sơ `docs/` copy vào thư mục dự án | User, AI agent, Supporter |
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
| `SPEC.md` | FDVC-T03 | Lite (§1, 3, 4, 6) | Full | Full, trưởng bộ phận sign-off |
| `DESIGN.md` | FDVC-T04 | Lite (§2, 6, 11) | Full | Full, Supporter approve |
| `BACKLOG.md` | FDVC-T05 | Lite | Full | Full |
| `DECISIONS.md` | FDVC-T06 | Không cần | Khi có nhiều session | Required |
| `STYLE.md` | FDVC-T07 | Lite (§1–4) | Required | Required |

## 3. Multi-project, Multi-language, Multi-domain

- **Multi-project:** mỗi project có `docs/` riêng. Trường `template` trong frontmatter ghi version template đã dùng, để biết project nào cần nâng cấp khi template thay đổi.
- **Multi-language:** trường `language` quy định ngôn ngữ viết tài liệu và ngôn ngữ AI trao đổi với Product Owner; `ui_languages` trong `SPEC.md` quy định UI language (i18n). Heading viết bằng tiếng Anh nên team đa ngôn ngữ và AI dùng chung một cấu trúc; khi viết nội dung bằng ngôn ngữ khác, giữ nguyên số section và ID.
- **Multi-domain:** phần khác biệt theo ngành nằm gọn ở `SPEC.md` §7 (Business Rules) và §9 (Domain Glossary). Các section còn lại giữ nguyên cấu trúc.

## 4. Shared Identifiers

| ID | Meaning | Location |
|---|---|---|
| `BO-xx` | Business objective | `SPEC.md` §1, §11 |
| `UC-xxx` | Use case | `SPEC.md` §5 |
| `FR-xxx` | Feature (functional requirement) | `SPEC.md` §6 |
| `BR-xxx` | Business rule | `SPEC.md` §7 |
| `NFR-xxx` | Non-functional requirement | `SPEC.md` §10 |
| `AC-xxx` | Acceptance criterion | `SPEC.md` §6, `DESIGN.md` §12 |
| `Mx-yy` | Task `yy` thuộc milestone `Mx` | `BACKLOG.md` |
| `O-xx` | Item blocked by owner | `BACKLOG.md` §2 |
| `Q-xx` | Open question | `SPEC.md` §12, `BACKLOG.md` §9 |
| `D-xxx` | Decision (ADR) | `DECISIONS.md` |

Các ID `BO`, `UC`, `FR`, `BR`, `NFR`, `AC` sinh ra từ BRD (chuẩn FDVC-S04) và giữ nguyên khi sang `docs/`; BRD viết theo template cũ dùng `UC-xx`, `F-xx`, `BR-xx` thì giữ nguyên dạng đó. ID giúp traceability: task `M2-03` implement feature `FR-004`, tuân theo business rule `BR-002`, xong khi `AC-007` đạt, theo decision `D-007`.

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản phát hành đầu tiên |
| 1.1 | 2026-11-05 | Thuan | Heading tiếng Anh, chuẩn hoá thuật ngữ chuyên ngành |
| 2.0 | 2026-11-09 | Thuan | Thành README của `templates/` (FDVC): thêm bảng template gồm phiếu đề xuất FDVC-T08; bộ hồ sơ chuyển vào `project-docs/docs/`; cột requirement level theo quy mô S/M/L |
| 2.1 | 2026-11-09 | Thuan | Thêm FDVC-T09 `FOLDER_STRUCTURE.md`: mẫu cấu trúc dự án tham khảo |
| 2.2 | 2026-11-11 | Thuan | Shared identifiers theo chuẩn BRD FDVC-S03: `FR-xxx`, `UC-xxx`, `BR-xxx`, thêm `BO-xx`, `NFR-xxx`, `AC-xxx`; template SPEC, DESIGN, BACKLOG, GUIDE đổi ví dụ ID tương ứng |
| 2.3 | 2026-11-11 | Thuan | Dự án đã có BRD v1.0 dùng skill `design-docs`; template GUIDE, AGENT, BACKLOG v1.2 (đọc TRACEABILITY, vibecode bằng hội thoại theo use case, epic theo use case) |
