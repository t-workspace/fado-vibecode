---
title: Vibecoding Documentation Set — Document Map
doc_id: VC-00
audience: All (User vibecode, Technical Supporter, AI agent)
author: Thuan
version: 1.4
created: 2026-11-05
updated: 2026-11-09
status: Released
language: vi
---

# VIBECODING DOCUMENTATION SET

Bộ tài liệu giúp business user tự xây dựng công cụ phần mềm bằng AI (ưu tiên **Web app** và **PWA**), có Technical Supporter đồng hành. Tài liệu viết theo lối hybrid: human-readable và AI-readable.

## 1. Audience Matrix

| Folder | Audience | Share with User? | Content |
|---|---|---|---|
| [01-user-guide](01-user-guide/) | User vibecode | **Có** | User guide, environment setup, project init, integration guide, prompt library, glossary |
| [02-technical-support](02-technical-support/) | Technical Supporter | Không | Requirements elicitation, documentation standard, authentication & data, build & deployment |
| [03-project-docs-template](03-project-docs-template/) | AI agent, User, Supporter | **Có** (copy vào từng project) | Template thư mục `docs/` cho mỗi project |
| [04-skills](04-skills/) | User, Supporter | **Có** | Skill catalog dùng trong workflow |
| [05-ba-assistant](05-ba-assistant/) | Supporter, AI system | Không | System prompt của AI Business Analyst (sinh BRD) |

## 2. Repository Structure

```
vibecode/
├── README.md                                 VC-00  Document map (file này)
├── 01-user-guide/
│   ├── HUONG-DAN-VIBECODING.md               VC-U01 User guide (tài liệu chính cho User)
│   ├── PROMPT-LIBRARY.md                     VC-U02 Prompt library P-00 → P-16
│   ├── GLOSSARY.md                           VC-U03 Glossary
│   ├── SETUP-ENVIRONMENT.md                  VC-U04 Project folder, cài đặt môi trường, tài khoản
│   ├── PROJECT-INIT.md                       VC-U05 Khởi tạo Next.js, shadcn/ui, Prisma, Supabase
│   └── INTEGRATION-GUIDE.md                  VC-U06 Tích hợp Fado SSO, RustFS, third-party
├── 02-technical-support/
│   ├── REQUIREMENTS-ELICITATION.md           VC-S01 Elicitation, product classification, feasibility assessment
│   ├── DOCUMENTATION-STANDARD.md             VC-S02 Project documentation standard, document groups A–G
│   ├── AUTH-AND-DATA.md                      VC-S03 Authentication, authorization, data strategy
│   ├── BUILD-AND-DEPLOYMENT.md               VC-S04 Tech stack, environments, deployment pipeline
│   └── DELIVERY-WORKFLOW.md                  VC-S05 End-to-end workflow theo vai trò, AS-BUILT (Draft)
├── 03-project-docs-template/
│   ├── README.md                             VC-T00 Template usage
│   └── docs/
│       ├── AGENT.md                          VC-T01 Agent rules
│       ├── GUIDE.md                          VC-T02 Reading guide
│       ├── SPEC.md                           VC-T03 Product specification
│       ├── DESIGN.md                         VC-T04 Technical & UI/UX design
│       ├── BACKLOG.md                        VC-T05 Backlog & progress tracking
│       ├── DECISIONS.md                      VC-T06 Decision log (ADR) — project cỡ vừa trở lên
│       └── STYLE.md                          VC-T07 Style guide: màu, typography, bố cục theo loại hình
├── 04-skills/
│   ├── SKILL-CATALOG.md                      VC-K01 Skill catalog, cách cài skill
│   ├── brd-analyst/                          Source skill brd-analyst (SKILL.md, references/, evals/)
│   ├── init-project/                         Source skill init-project (thay init-web)
│   └── dist/                                 Skill đã đóng gói (.skill, .zip): brd-analyst, init-project
└── 05-ba-assistant/
    ├── README.md                             VC-B01 BA assistant runbook
    └── BRD-PROMPT.md                         VC-B02 System prompt (giữ nguyên bản v2)
```

## 3. Reading Path

**User vibecode:** `SETUP-ENVIRONMENT.md` (làm một lần) → `HUONG-DAN-VIBECODING.md` → `PROJECT-INIT.md` khi dựng mã nguồn → `INTEGRATION-GUIDE.md` khi cần đăng nhập, lưu tệp, kết nối hệ thống khác → dùng `PROMPT-LIBRARY.md` khi làm → tra `GLOSSARY.md` khi gặp thuật ngữ lạ.

**Technical Supporter (onboarding project mới):**
0. `DELIVERY-WORKFLOW.md`: bức tranh toàn cảnh 6 phase, ai làm gì, gate giữa các phase (bản Draft).
1. `REQUIREMENTS-ELICITATION.md`: phân loại stakeholder, chọn phương pháp elicitation, feasibility assessment.
2. `DOCUMENTATION-STANDARD.md`: chọn documentation level theo project scale.
3. `AUTH-AND-DATA.md`: chọn authentication strategy.
4. `BUILD-AND-DEPLOYMENT.md`: chuẩn bị go-live lên Production.

**AI agent (trong một project):** đọc `docs/GUIDE.md` và làm theo reading order trong đó.

## 4. Conventions

| Convention | Ý nghĩa |
|---|---|
| Frontmatter metadata | `doc_id`, `author`, `version`, `created`, `updated`, `status`. Mọi tài liệu đều có |
| Versioning `X.Y` | Tăng `Y` khi bổ sung, chỉnh sửa; tăng `X` khi đổi cấu trúc hoặc workflow |
| `[điền: ...]` | Placeholder cần điền |
| `[Giả định]` | Assumption: nội dung AI hoặc Supporter tự suy ra, chưa được Product Owner xác nhận |
| `[Chưa xác nhận]` | Thông tin còn thiếu, cần làm rõ |
| `P-xx` | Prompt ID trong `PROMPT-LIBRARY.md` |
| `VC-xxx` | Document ID, dùng khi cross-reference |
| `§n` | Section số `n` của tài liệu được dẫn chiếu |

## 5. Open Placeholders Before Release

- [ ] Support contacts, working hours, response SLA (`HUONG-DAN-VIBECODING.md` mục 10).
- [ ] Deployment contact cho user external (`HUONG-DAN-VIBECODING.md` mục 4, `BUILD-AND-DEPLOYMENT.md` §3).
- [ ] Cách nhận từng skill (`SKILL-CATALOG.md`).
- [ ] Xác nhận Fado SSO trả về verified email và stable user ID (`AUTH-AND-DATA.md` §6).
- [ ] Free tier limits hiện hành của Clerk, Neon, Vercel (`AUTH-AND-DATA.md` §6).
- [ ] File `core.md` mà BA assistant tham chiếu (`05-ba-assistant/README.md` §2).
- [ ] Địa chỉ GitLab công ty, cách cấp tài khoản Claude (`SETUP-ENVIRONMENT.md` §2.4, §2.5).
- [ ] Bucket RustFS dùng thử cho Local (`INTEGRATION-GUIDE.md` §2.2).

## 6. Changelog

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Tái cấu trúc từ bản nháp tổng hợp: tách theo audience, gộp nội dung trùng lặp, chuẩn hoá project docs template, tách BA prompt, bổ sung skill catalog |
| 1.1 | 2026-11-05 | Thuan | Đổi tên folder, file và heading sang thuật ngữ tiếng Anh chuyên ngành; chuẩn hoá thuật ngữ kỹ thuật trong tài liệu Supporter và template (trừ `HUONG-DAN-VIBECODING.md`) |
| 1.2 | 2026-11-06 | Thuan | Thêm VC-S05 Delivery Workflow (Draft) vào document map và reading path; thêm skill `brd-analyst` (source + bản đóng gói) |
| 1.3 | 2026-11-06 | Thuan | Thêm skill `init-project` (thay `init-web`) và template `STYLE.md` (VC-T07) |
| 1.4 | 2026-11-09 | Thuan | Thêm VC-U04 Setup Environment, VC-U05 Project Init, VC-U06 Integration Guide vào `01-user-guide` |
