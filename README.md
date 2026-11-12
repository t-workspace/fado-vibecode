---
title: Fado Vibecode Playbook — Document Map
doc_id: FDVC-00
audience: All (User vibecode, Technical Supporter, AI agent)
author: Thuan
version: 3.3
created: 2026-11-05
updated: 2026-11-12
status: Released
language: vi
---

# FADO VIBECODE PLAYBOOK

Bộ hướng dẫn, quy trình, skill và mẫu tài liệu giúp **nhân viên Fado** tự xây công cụ phần mềm phục vụ công việc nội bộ bằng AI (ưu tiên **Web app** và **PWA**), có Technical Supporter đồng hành. Tài liệu viết theo lối hybrid: human-readable và AI-readable.

> **Phạm vi:** chỉ sản phẩm nội bộ — mọi người dùng là nhân viên Fado, đăng nhập bằng Fado SSO, chạy trên Coolify của công ty. Sản phẩm có người dùng ngoài công ty (khách hàng, đối tác) không tự phát hành bằng vibecode: vẫn lập PROPOSAL và BRD đầy đủ, chấm % phần tự làm được, phần cho người ngoài chuyển đội phát triển (FDVC-D05 §5).
>
> **Đánh giá dự án:** lý do duy nhất để ngưng là **vi phạm pháp luật** (quân sự, bí mật nhà nước, lừa đảo, dữ liệu cá nhân trái phép…), kiểm tra ngay từ đầu. Mọi yêu cầu còn lại, dù scope lớn, đều được lập PROPOSAL: mỗi yêu cầu có phương án, đánh giá khả thi theo năm khía cạnh (kinh tế, vận hành, kỹ thuật, kế hoạch, chính trị – xã hội) từ hai phía, và **% khả năng làm được bằng vibecode**, kèm phần nào cần Supporter hoặc đội phát triển (FDVC-S01 §V, FDVC-D02 §5).
>
> **Quy trình:** `handle-requirements` → `PROPOSAL.md` (Supporter thẩm định) → `generate-docs` → `PROJECT_CHARTER.md`, `BRD.md`, `TRACEABILITY.md` (phê duyệt) → `design-docs` → `SYSTEM_DESIGN.md`, `STYLE_DESIGN.md`, `BACKLOG.md` (Supporter rà kỹ thuật, user duyệt giao diện) → `init-project` (nền tảng) → vibecode từng use case → `pre-release-check`, `deploy-coolify` (FDVC-D01).

## 1. Folder Structure

| Folder | Chứa gì | Người đọc | Gửi cho User? |
|---|---|---|---|
| [guide/](guide/) | Hướng dẫn thực hành từng bước: cài đặt, khởi tạo dự án, vibecode, tích hợp | User vibecode | **Có** |
| [documents/](documents/) | Quy trình và tiêu chuẩn nội bộ: workflow, khai thác yêu cầu, tài liệu dự án, đăng nhập & dữ liệu, triển khai | Technical Supporter | Không |
| [references/](references/) | Tra cứu: thư viện prompt, thuật ngữ, prompt của AI Business Analyst | User, Supporter, AI system | Có (trừ `ba-assistant/`) |
| [skills/](skills/) | Mã nguồn skill, bản đóng gói `dist/`, danh mục và cách cài | User, Supporter | **Có** |
| [sdlc/](sdlc/) | Khung tư duy theo vòng đời phát triển phần mềm (SDLC): requirements engineering, thiết kế, kiểm thử… | PM, BA, Tech Lead, QA, Supporter | Không |
| [templates/](templates/) | Mẫu để copy: bộ hồ sơ `docs/` cho từng dự án, phiếu đề xuất nhu cầu, mẫu cấu trúc thư mục tham khảo | User, Supporter, AI agent | **Có** |

**Quy tắc đặt tài liệu mới:** hướng dẫn "làm thế nào" cho User → `guide/`; quy trình, tiêu chuẩn, quyết định kỹ thuật cho Supporter → `documents/`; nội dung để tra khi cần → `references/`; khung tư duy, phương pháp theo từng giai đoạn SDLC → `sdlc/`; mẫu để copy và điền → `templates/`; skill → `skills/<tên-skill>/`. Không trộn nội dung của hai nhóm người đọc trong một file; dẫn chiếu thay vì chép lại.

## 2. Repository Map

```
fado-vibecode/
├── README.md                             FDVC-00  Document map (file này)
├── guide/
│   ├── HUONG-DAN-VIBECODING.md           FDVC-G01 Hướng dẫn vibecoding (tài liệu chính cho User)
│   ├── SETUP-ENVIRONMENT.md              FDVC-G02 Thư mục dự án, cài đặt môi trường, tài khoản
│   ├── PROJECT-INIT.md                   FDVC-G03 Khởi tạo Next.js, shadcn/ui, Prisma, Supabase
│   └── INTEGRATION-GUIDE.md              FDVC-G04 Tích hợp Fado SSO, RustFS, third-party
├── documents/
│   ├── DELIVERY-WORKFLOW.md              FDVC-D01 End-to-end workflow theo vai trò (Draft)
│   ├── REQUIREMENTS-ELICITATION.md       FDVC-D02 Elicitation, product classification, feasibility
│   ├── BUSINESS-DISCOVERY-GUIDE.md       FDVC-D03 Trao đổi với phòng ban sau khi nhận phiếu đề xuất
│   ├── DOCUMENTATION-STANDARD.md         FDVC-D04 Documentation standard, document groups A–G
│   ├── AUTH-AND-DATA.md                  FDVC-D05 Authentication, authorization, data strategy, phạm vi
│   └── BUILD-AND-DEPLOYMENT.md           FDVC-D06 Tech stack, environments, deployment pipeline
├── references/
│   ├── PROMPT-LIBRARY.md                 FDVC-R01 Prompt library P-00 → P-16
│   ├── GLOSSARY.md                       FDVC-R02 Glossary
│   └── ba-assistant/
│       ├── README.md                     FDVC-R03 BA assistant runbook
│       └── BRD-PROMPT.md                 FDVC-R04 System prompt (giữ nguyên bản v2)
├── skills/
│   ├── README.md                         FDVC-K01 Skill catalog, cách cài skill
│   ├── handle-requirements/              Source: ứng xử với yêu cầu, sinh docs/PROPOSAL.md (thay brd-analyst)
│   ├── generate-docs/                    Source: PROPOSAL → PROJECT_CHARTER, BRD, TRACEABILITY
│   ├── design-docs/                      Source: BRD → SYSTEM_DESIGN, STYLE_DESIGN, BACKLOG… (thay brd-to-docs)
│   ├── init-project/                     Source: khởi tạo dự án (thay init-web)
│   ├── pre-release-check/                Source: review code + check bảo mật trước khi phát hành
│   ├── deploy-coolify/                   Source: deploy lên Coolify (Production), triển khai lại, rollback
│   └── dist/                             Bản đóng gói .skill / .zip (không gồm evals/)
├── sdlc/
│   ├── 01-plan/
│   │   ├── REQUIREMENT_ENGINEERING.md    FDVC-S01 Requirements Engineering: CMMI RM/RD + Agile/DevOps/AI
│   │   ├── PROPOSAL.md                   FDVC-S02 Mẫu Proposal: yêu cầu, phương án, khả thi hai phía, quan hệ hợp tác
│   │   ├── PROJECT_CHARTER.md            FDVC-S03 Mẫu Project Charter 9 mục (tôn chỉ dự án)
│   │   ├── BRD.md                        FDVC-S04 Mẫu BRD 7 phần: requirements, rules, acceptance criteria, truy vết
│   │   ├── TRACEABILITY.md               FDVC-S05 Truy vết yêu cầu: impact, derivation, coverage, mẫu RTM
│   │   └── examples/
│   │       └── PROJECT_CHARTER_EXAMPLE.md  FDVC-S03-EX Ví dụ Project Charter đã điền
│   ├── 02-design/
│   │   ├── SYSTEM_DESIGN.md              FDVC-S06 Chuẩn System Design 10 phần: kiến trúc, nghiệp vụ, bảo mật, database, API, ADR
│   │   └── STYLE_DESIGN.md               FDVC-S07 Chuẩn UI/UX & Style Design: lõi + phần mở rộng theo loại hệ thống
│   └── 04-test/
│       ├── TESTCASE.md                   FDVC-S08 Test Case Design: cổng AC, tier rủi ro I×L, ngân sách TC, kỹ thuật, schema TC
│       ├── TDD.md                        FDVC-S09 TDD với AI agent: hai vòng, vai trò agent, Red/Green/Refactor, chống gian lận, TC ẩn
│       ├── VERIFICATION.md               FDVC-S10 Verification: cổng CI, mutation, đối chiếu AC, xử lý khi TC fail
│       └── VALIDATION.md                 FDVC-S11 Validation: UAT, exploratory, eval tính năng AI, phi chức năng
└── templates/
    ├── README.md                         FDVC-T00 Cách dùng template
    ├── BUSINESS-REQUIREMENT-FORM.md      FDVC-T08 Phiếu đề xuất nhu cầu nghiệp vụ (phòng ban điền)
    ├── FOLDER_STRUCTURE.md               FDVC-T09 Mẫu cấu trúc thư mục dự án (tham khảo, chỉ đọc)
    └── project-docs/docs/
        ├── AGENT.md                      FDVC-T01 Agent rules
        ├── GUIDE.md                      FDVC-T02 Reading guide
        ├── SYSTEM_DESIGN.md              FDVC-T04 System design specification (kiến trúc, nghiệp vụ, bảo mật, database, API, ADR)
        ├── BACKLOG.md                    FDVC-T05 Backlog & progress tracking
        └── STYLE_DESIGN.md               FDVC-T07 UI/UX & style design theo loại hệ thống
```

## 3. Reading Path

**User vibecode**

1. [SETUP-ENVIRONMENT](guide/SETUP-ENVIRONMENT.md) — làm một lần: tạo thư mục dự án, cài công cụ, tạo tài khoản.
2. [HUONG-DAN-VIBECODING](guide/HUONG-DAN-VIBECODING.md) — sáu bước từ ý tưởng tới sản phẩm.
3. [PROJECT-INIT](guide/PROJECT-INIT.md) — khi dựng mã nguồn.
4. [INTEGRATION-GUIDE](guide/INTEGRATION-GUIDE.md) — khi cần đăng nhập, lưu tệp, kết nối hệ thống khác.
5. Tra cứu trong lúc làm: [PROMPT-LIBRARY](references/PROMPT-LIBRARY.md), [GLOSSARY](references/GLOSSARY.md).

**Technical Supporter (onboarding dự án mới)**

1. [DELIVERY-WORKFLOW](documents/DELIVERY-WORKFLOW.md) — bức tranh 6 chặng, skill và tài liệu mỗi chặng, ai làm gì, gate.
2. [REQUIREMENT_ENGINEERING](sdlc/01-plan/REQUIREMENT_ENGINEERING.md) → [PROPOSAL](sdlc/01-plan/PROPOSAL.md) → [PROJECT_CHARTER](sdlc/01-plan/PROJECT_CHARTER.md) → [BRD](sdlc/01-plan/BRD.md) → [TRACEABILITY](sdlc/01-plan/TRACEABILITY.md) — chuẩn tài liệu của giai đoạn yêu cầu, theo thứ tự dùng; tiếp theo là [SYSTEM_DESIGN](sdlc/02-design/SYSTEM_DESIGN.md) → [STYLE_DESIGN](sdlc/02-design/STYLE_DESIGN.md) — chuẩn tài liệu của giai đoạn thiết kế; rồi [TESTCASE](sdlc/04-test/TESTCASE.md) → [TDD](sdlc/04-test/TDD.md) → [VERIFICATION](sdlc/04-test/VERIFICATION.md) → [VALIDATION](sdlc/04-test/VALIDATION.md) — chuẩn kiểm thử AC-first.
3. [BUSINESS-DISCOVERY-GUIDE](documents/BUSINESS-DISCOVERY-GUIDE.md) + [phiếu đề xuất](templates/BUSINESS-REQUIREMENT-FORM.md) — hiểu vấn đề trước khi bàn giải pháp.
4. [REQUIREMENTS-ELICITATION](documents/REQUIREMENTS-ELICITATION.md) — phân loại, chọn phương pháp, feasibility.
5. [DOCUMENTATION-STANDARD](documents/DOCUMENTATION-STANDARD.md) — chọn documentation level theo quy mô S / M / L.
6. [AUTH-AND-DATA](documents/AUTH-AND-DATA.md) — authentication strategy, phạm vi nội bộ.
7. [BUILD-AND-DEPLOYMENT](documents/BUILD-AND-DEPLOYMENT.md) — chuẩn bị go-live.

**AI agent (trong một dự án):** đọc `docs/GUIDE.md` của dự án và làm theo reading order trong đó.

## 4. Conventions

| Convention | Ý nghĩa |
|---|---|
| Frontmatter metadata | `doc_id`, `author`, `version`, `created`, `updated`, `status`. Mọi tài liệu đều có |
| Versioning `X.Y` | Tăng `Y` khi bổ sung, chỉnh sửa; tăng `X` khi đổi cấu trúc hoặc workflow |
| Document ID `FDVC-<nhóm><số>` | `G` guide · `D` documents · `R` references · `K` skills · `S` sdlc · `T` templates · `00` README. Số tăng theo thứ tự nên đọc. Dùng khi cross-reference |
| Tên file | `UPPER-KEBAB-CASE.md`, thuật ngữ tiếng Anh; riêng `HUONG-DAN-VIBECODING.md` giữ tên tiếng Việt cho User |
| Tên folder | chữ thường, tiếng Anh, không đánh số |
| `[điền: ...]` | Placeholder cần điền |
| `[Giả định]` | Assumption: nội dung AI hoặc Supporter tự suy ra, chưa được Product Owner xác nhận |
| `[Chưa xác nhận]` | Thông tin còn thiếu, cần làm rõ |
| `P-xx` | Prompt ID trong `references/PROMPT-LIBRARY.md` |
| `§n` | Section số `n` của tài liệu được dẫn chiếu |

**Đổi mã tài liệu từ bản 1.x:** `VC-00`→`FDVC-00` · `VC-U01/U04/U05/U06`→`FDVC-G01/G02/G03/G04` · `VC-S05/S01/S02/S03/S04`→`FDVC-D01/D02/D04/D05/D06` · `VC-U02/U03`→`FDVC-R01/R02` · `VC-B01/B02`→`FDVC-R03/R04` · `VC-K01`→`FDVC-K01` · `VC-T00…T07`→`FDVC-T00…T07`. Mới: `FDVC-D03`, `FDVC-T08`.

**Đổi mã tài liệu ở bản 3.0:** `FDVC-S02` Project Charter → `FDVC-S03` (ví dụ `FDVC-S03-EX`) · `FDVC-S03` BRD → `FDVC-S04` · `FDVC-S04` Traceability → `FDVC-S05`. `FDVC-S02` mới là Proposal. Skill: `brd-analyst` → `handle-requirements`, `brd-to-docs` → `design-docs`.

## 5. Open Placeholders Before Release

- [ ] Support contacts, working hours, response SLA (`guide/HUONG-DAN-VIBECODING.md` mục 10).
- [ ] Cách nhận từng skill (`skills/README.md`).
- [ ] Xác nhận Fado SSO trả về verified email và stable user ID (`documents/AUTH-AND-DATA.md` §6).
- [ ] Đầu mối nhận BRD của sản phẩm có người dùng ngoài công ty (`documents/AUTH-AND-DATA.md` §5–6).
- [ ] File `core.md` mà BA assistant tham chiếu (`references/ba-assistant/README.md` §2).
- [ ] Địa chỉ GitLab công ty, cách cấp tài khoản Claude (`guide/SETUP-ENVIRONMENT.md` §2.4, §2.5).
- [ ] Bucket RustFS dùng thử cho Local (`guide/INTEGRATION-GUIDE.md` §2.2).
- [ ] Kênh nhận phiếu đề xuất nhu cầu (`templates/BUSINESS-REQUIREMENT-FORM.md`, Bước tiếp theo).

## 6. Changelog

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Tái cấu trúc từ bản nháp tổng hợp: tách theo audience, gộp nội dung trùng lặp, chuẩn hoá project docs template, tách BA prompt, bổ sung skill catalog |
| 1.1 | 2026-11-05 | Thuan | Đổi tên folder, file và heading sang thuật ngữ tiếng Anh chuyên ngành; chuẩn hoá thuật ngữ kỹ thuật trong tài liệu Supporter và template (trừ `HUONG-DAN-VIBECODING.md`) |
| 1.2 | 2026-11-06 | Thuan | Thêm VC-S05 Delivery Workflow (Draft) vào document map và reading path; thêm skill `brd-analyst` (source + bản đóng gói) |
| 1.3 | 2026-11-06 | Thuan | Thêm skill `init-project` (thay `init-web`) và template `STYLE.md` (VC-T07) |
| 1.4 | 2026-11-09 | Thuan | Thêm VC-U04 Setup Environment, VC-U05 Project Init, VC-U06 Integration Guide vào `01-user-guide` |
| 2.0 | 2026-11-09 | Thuan | Đổi tên thành **Fado Vibecode Playbook** (`fado-vibecode`), chỉ phục vụ nội bộ Fado. Cấu trúc mới không đánh số: `guide/`, `documents/`, `references/`, `skills/`, `templates/`; mã tài liệu `FDVC-*`. Đưa `business-discovery/` vào `documents/` (FDVC-D03) và `templates/` (FDVC-T08); bỏ strategy cá nhân và multi-tenant; `init-project` 1.1.0 dựng ngay trong thư mục dự án |
| 2.1 | 2026-11-09 | Thuan | Thêm skill `pre-release-check` vào repository map |
| 2.2 | 2026-11-09 | Thuan | Thêm skill `deploy-coolify` vào repository map |
| 2.3 | 2026-11-10 | Thuan | Thêm folder `sdlc/` và FDVC-S01 Requirements Engineering; thêm nhóm mã `S` |
| 2.4 | 2026-11-10 | Thuan | Quy tắc khả thi mới (FDVC-S01 §V): chỉ ngưng khi vi phạm pháp luật; thêm MOV, SWOT, thu hồi vốn; `brd-analyst` 1.2.0 |
| 2.5 | 2026-11-10 | Thuan | Cập nhật đường dẫn `sdlc/01-plan/`; thêm FDVC-S02 mẫu Project Charter (đổi tiêu đề từ SPEC) và FDVC-S02-EX ví dụ đã điền |
| 2.6 | 2026-11-11 | Thuan | Thêm FDVC-S03 mẫu BRD chuẩn 7 phần (Đặc tả yêu cầu dự án, Business Requirements, Business Rules, NFR, Acceptance Criteria Given – When – Then, Assumptions & Constraints, Appendix) với ID `BO/UC/FR/BR/NFR/AC` và ma trận truy vết; `brd-analyst` 1.3.0, `brd-to-docs` 1.1.0 theo chuẩn mới |
| 2.7 | 2026-11-11 | Thuan | Thêm FDVC-S04 Traceability: khái niệm vết, ba đặc tính impact / derivation / coverage, hướng dò, kiểu vết, tình huống dò vết, ví dụ Open Account, mẫu RTM xuôi, ngược và impact analysis |
| 3.0 | 2026-11-11 | Thuan | Quy trình mới 5 chặng: `handle-requirements` (thay `brd-analyst`) → PROPOSAL → `generate-docs` (mới) → PROJECT_CHARTER, BRD, TRACEABILITY → `design-docs` (thay `brd-to-docs`) → `init-project` 1.2.0 chỉ dựng nền → vibecode theo use case. Thêm FDVC-S02 Proposal; Charter 9 mục; đổi mã tài liệu sdlc theo thứ tự dùng (Charter S03, BRD S04, Traceability S05) |
| 3.1 | 2026-11-11 | Thuan | `design-docs` 3.0.0: bộ thiết kế `SYSTEM_DESIGN.md` (gộp SPEC, DESIGN, DECISIONS) và `STYLE_DESIGN.md` (thay STYLE, sinh ở chặng Design); bỏ template FDVC-T03 SPEC, FDVC-T06 DECISIONS |
| 3.2 | 2026-11-11 | Thuan | Thêm `sdlc/02-design/`: FDVC-S06 chuẩn System Design, FDVC-S07 chuẩn UI/UX & Style Design; template FDVC-T04, T07 ghi `standard` tương ứng |
| 3.3 | 2026-11-12 | Thuan | Thêm `sdlc/04-test/` (Draft, chờ duyệt cùng skill `generate-testcase`): FDVC-S08 Test Case Design, FDVC-S09 TDD, FDVC-S10 Verification, FDVC-S11 Validation; thêm vào reading path của Technical Supporter |
