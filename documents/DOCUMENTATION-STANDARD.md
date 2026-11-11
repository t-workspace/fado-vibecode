---
title: Project Documentation Standard
doc_id: FDVC-D04
audience: Technical Supporter (internal, không gửi cho user)
author: Thuan
version: 1.4
created: 2026-11-05
updated: 2026-11-11
status: Released
language: vi
related: [FDVC-T00 Project Docs Template, FDVC-D02, FDVC-S06 System Design, FDVC-S07 Style Design]
---

# PROJECT DOCUMENTATION STANDARD

> **Purpose:** quy định project vibecode cần tài liệu nào, ở mức chi tiết nào, ai là owner. Template điền sẵn ở [templates/project-docs](../templates/README.md).
>
> **Principle:** trước khi tạo một tài liệu, hỏi "tài liệu này giúp ai ra quyết định hoặc kiểm soát rủi ro nào?". Không trả lời được thì bỏ. Project nhỏ mà sinh quá nhiều tài liệu là lãng phí effort.

## 1. Document Inventory

| File | Required when | Group (§2) | Owner |
|---|---|---|---|
| `PROPOSAL.md` | Mọi project (S: 1–2 trang) | A, B | User, AI draft (`handle-requirements`), Supporter thẩm định |
| `PROJECT_CHARTER.md` | Mọi project (S: khoảng 1 trang) | A | Sponsor, Trưởng dự án; AI draft (`generate-docs`) |
| `BRD.md` | Mọi project | A, B, C | User và Supporter phê duyệt; AI draft (`generate-docs`) |
| `TRACEABILITY.md` | Mọi project | C, G | AI cập nhật suốt dự án, Supporter rà |
| `GUIDE.md` | Mọi project | — | AI agent, user |
| `AGENT.md` | Mọi project | — | AI agent |
| `SYSTEM_DESIGN.md` | Mọi project (S: đủ 10 phần, viết ngắn) | B, C, E, G | AI draft (`design-docs`), Supporter review và approve |
| `STYLE_DESIGN.md` | Mọi project có giao diện (Web app, PWA, landing page, game) | D | AI draft theo loại hệ thống (`design-docs`), user chọn màu và approve; `init-project` áp dụng vào code |
| `BACKLOG.md` | Mọi project (full; lite chỉ cho dự án cá nhân) | F, G | AI cập nhật, user theo dõi |
| `DATABASE_DESIGN.md`, `API_DESIGN.md`, `SECURITY_DESIGN.md`, `decisions/ADR-xxx.md` | Chỉ khi dự án rất lớn và phần đó vượt ngưỡng (trên 30 bảng, trên 60 endpoint, trên 15 ADR, hoặc yêu cầu tuân thủ riêng); tách khỏi `SYSTEM_DESIGN.md`, giữ nguyên số mục | E | AI agent, Supporter |
| `INTEGRATIONS.md` | Tích hợp nhiều hệ thống, phiếu tích hợp quá dài để nằm ở `SYSTEM_DESIGN.md` §2.8 | E | AI agent, Supporter |
| `TEST-PLAN.md`, `UAT.md` | Sản phẩm large-scale hoặc nhiều bộ phận cùng dùng | G | Supporter, user |
| `RUNBOOK.md` | Sản phẩm đã go-live, có người vận hành | G | Supporter |

`GUIDE.md` và `AGENT.md` là chỉ dẫn cho AI agent nên không thuộc group nào.

## 2. Document Groups (A–G)

| Group | Name | Purpose | Artifacts | Owner | Stored in |
|---|---|---|---|---|---|
| **A** | Product Discovery & Business Understanding | Hiểu đang xây gì và vì sao. **Nền móng của mọi tài liệu và source code phía sau** | Product Vision, Problem Statement, Business Context, User & Persona, Use Cases, Product Scope, Product Classification | User | `BRD.md` Phần 1, 2.1–2.2 |
| **B** | Domain & Business Logic | Mô tả nghiệp vụ. **Ảnh hưởng trực tiếp tới complexity**: càng nhiều business rule càng nhiều effort build và test | Business Rules, As-is Process, Domain Glossary | User | `BRD.md` 1.6, Phần 3, 7.1; nơi kiểm soát quy tắc ở `SYSTEM_DESIGN.md` §2.7 |
| **C** | Product & Functional Specification | Đặc tả feature và behavior của từng feature | Feature List, User Stories, Acceptance Criteria, Data Requirements, Reporting & Export, Notifications `[Đề xuất — Supporter xác nhận]` | User và AI | `BRD.md` 2.3, Phần 5; thiết kế chức năng ở `SYSTEM_DESIGN.md` §2.3 |
| **D** | UI/UX & Design | Giữ UI consistency giữa các session. **Rất nên có khi build Web app hoặc PWA** | Design Guideline, Design System, Information Architecture, Sitemap, User Flow, Wireframe, UI Specification, Component Library | User và AI | `STYLE_DESIGN.md` |
| **E** | Technical Architecture | Cho người có chuyên môn kiểm soát technical solution. Sinh ở giai đoạn Design (`design-docs`); `init-project` bổ sung phiên bản và cấu trúc thực tế | System Architecture, Technology Stack, Database Design, API Specification, Integration Design, Security Architecture, ADR | AI và Supporter | `SYSTEM_DESIGN.md` §1–6, §8 (ADR) |
| **F** | Development & Implementation | Theo dõi implementation: AI build, user theo dõi và ra quyết định | Milestones, tasks, session log, blockers | AI, user, Supporter | `BACKLOG.md` |
| **G** | Quality Assurance & Operations | Bảo đảm quality và vận hành. Project nào cũng cần, khác nhau ở số test case và mức documentation | Test Strategy, Test Cases, UAT Checklist, Definition of Done, Error Handling, Monitoring, Backup & Recovery, Maintenance Guide | Tất cả | `SYSTEM_DESIGN.md` §6.9, `BACKLOG.md`, `TRACEABILITY.md`; file riêng khi project lớn |

**Group B examples:**
- Business rule: "Đơn hàng trên 10 triệu đồng phải có quản lý duyệt."
- As-is process: "Nhân viên gửi đề nghị qua email, quản lý trả lời qua Zalo, kế toán nhập lại vào Excel."
- Domain term: "Khách VIP là khách mua trên 50 triệu đồng trong một năm."

**Group F — RACI rút gọn:**

| Role | Responsibilities |
|---|---|
| AI agent | Viết code, fix bug, cập nhật tài liệu và `BACKLOG.md` |
| User (Product Owner) | Theo dõi tiến độ, review kết quả, ra quyết định khi AI hỏi hoặc có nhiều phương án |
| Supporter | Đối chiếu kết quả với design, can thiệp khi AI và user không tự giải quyết được |

## 3. Documentation Level by Project Scale

Mức chi tiết tuỳ quy mô (S / M / L theo BRD) và mức độ ảnh hưởng: sản phẩm nhiều bộ phận cùng dùng, hoặc chạm tới tiền, kế toán, dữ liệu nhân sự cần chú trọng hơn. Luôn cân scope, scale và cost trước khi quyết định.

| Group | Small (S) — một người hoặc một nhóm nhỏ | Medium (M) — một bộ phận | Large (L) — nhiều bộ phận, nghiệp vụ trọng yếu |
|---|---|---|---|
| A | Một đoạn goal, 1–3 use case | Đủ các mục, mỗi mục vài dòng | Đầy đủ, trưởng bộ phận sign-off |
| B | Gần như bỏ qua, chỉ vài use case | Các business rule chính | Đầy đủ, review cùng domain expert |
| C | Feature list | Feature list kèm behavior từng feature | Đặc tả chi tiết, có acceptance criteria |
| D | `STYLE_DESIGN.md` lõi viết ngắn, một phần mở rộng theo loại hệ thống | Đủ lõi: design tokens, danh sách màn hình, main user flows | Đầy đủ, nhiều phần mở rộng; wireframe khi cần |
| E | `SYSTEM_DESIGN.md` đủ 10 phần, viết ngắn; Supporter rà nhanh | Đủ, Supporter review | Đầy đủ, §2 theo module; Supporter review và approve, đặc biệt security; chỉ tách file khi vượt ngưỡng |
| F | `BACKLOG.md` full, ít epic (lite chỉ cho dự án cá nhân) | `BACKLOG.md` full, progress review định kỳ | Theo dõi và đối chiếu thường xuyên với Supporter |
| G | Tự test vài lần | Vài test case chính, UAT Checklist ngắn, Definition of Done | Test Strategy, Test Cases, UAT, monitoring, backup, maintenance đầy đủ |

Prompt để AI chọn đúng level: **P-04** trong [PROMPT-LIBRARY.md](../references/PROMPT-LIBRARY.md).

## 4. Backlog Conventions

Có hai format, cấu trúc chi tiết trong [BACKLOG.md template](../templates/project-docs/docs/BACKLOG.md):

- **Lite** (dự án cá nhân, một người dùng cho chính mình): Done, In Progress, To Do.
- **Full** (nhiều milestone, nhiều session): How to Use, Resume Here, Blocked by Owner, phases & epics, Idea Parking Lot, Session Log, Spec Changes, Open Questions.

**Lessons learned từ project thực tế:**

1. Điều chưa verify được ghi ngay dưới task (ví dụ "chưa test trên iPhone"), không đánh dấu như đã test.
2. Task bị block bởi Product Owner ghi vào mục "Blocked by Owner"; AI làm tiếp các task không phụ thuộc.
3. Mọi milestone dùng chung một Definition of Done (§6).
4. Không ghi key, connection string hay secret vào file.
5. Quyết định lệch khỏi tài liệu: sửa tài liệu liên quan và ghi rationale thành ADR ở `SYSTEM_DESIGN.md` §8 trong cùng một commit.
6. Điều chưa chốt (ví dụ dừng approve sau mỗi milestone hay chạy liên tục) ghi vào Open Questions kèm default assumption.

## 5. Decision Log Conventions (ADR)

ADR giúp người hoặc AI đến sau không phải đoán, và không quyết định lại điều đã được cân nhắc. ADR nằm ở `SYSTEM_DESIGN.md` §8, nhóm theo Architecture, Technology, Database, API, Trade-offs; dự án nhỏ viết dạng rút gọn, chỉ dự án rất lớn mới tách `decisions/ADR-xxx.md`.

**ADR structure:** Context → Decision → Rationale → Rejected Alternatives → Revisit When. Status: *Proposed*, *Accepted*, *Superseded by ADR-xxx*.

**Rules:**

1. Quyết định nhỏ, reversible: AI tự chọn và ghi log. Quyết định khó đảo ngược (data model, authentication, cost, security, thêm dependency lớn): AI hỏi Product Owner trước.
2. Luôn ghi rejected alternatives, để không ai đề xuất lại điều đã bị bác.
3. Quyết định lệch khỏi requirement ban đầu: ghi rõ rationale và đánh dấu "Needs Owner Approval".
4. Quyết định phát sinh khi implement: ghi ngay lúc làm, kèm consequences và cách đã verify.
5. Bài học từ một bug được viết thành rule ngắn, ví dụ "client component không gọi `new Date()` lúc render".
6. Có một ADR liệt kê dependencies dự kiến dùng (kèm lý do) và dependencies không thêm, để kiểm soát dependency footprint.

**Việc của user với decision log:** xem bảng index ở `SYSTEM_DESIGN.md` §8, tìm các mục "Proposed" và cột "Needs approval by", đọc phần Rationale, rồi trả lời AI đồng ý hay muốn đổi. Quyết định liên quan cost, security, production data: hỏi Supporter trước khi accept.

## 6. Definition of Done

Một task hoặc milestone chỉ chuyển sang `done` khi:

- [ ] Đúng business logic và acceptance criteria trong `BRD.md` (Phần 3, Phần 5), theo thiết kế ở `SYSTEM_DESIGN.md`.
- [ ] CI checks đều pass: typecheck, lint, test, build.
- [ ] Đã review responsive trên mobile và desktop.
- [ ] Có loading state, empty state và error state.
- [ ] Đã test edge case và test với từng role.
- [ ] Không có secret trong code, log hay UI.
- [ ] Tài liệu liên quan đã cập nhật, đã commit.
- [ ] Điều chưa verify được ghi rõ trong `BACKLOG.md`.

Project có dark mode hoặc i18n (đa ngôn ngữ giao diện): bổ sung tiêu chí kiểm tra tương ứng.

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản phát hành đầu tiên |
| 1.1 | 2026-11-05 | Thuan | Đổi tên file, heading tiếng Anh, chuẩn hoá thuật ngữ chuyên ngành |
| 1.2 | 2026-11-09 | Thuan | Chuyển sang cấu trúc FDVC (mã tài liệu, đường dẫn mới); chỉ phục vụ nội bộ Fado: cột documentation level theo quy mô S/M/L thay Personal/Internal/External |
| 1.3 | 2026-11-11 | Thuan | §1 thêm `PROPOSAL.md`, `PROJECT_CHARTER.md`, `BRD.md`, `TRACEABILITY.md` vào Document Inventory |
| 1.4 | 2026-11-11 | Thuan | Bộ thiết kế mới: `SYSTEM_DESIGN.md` thay SPEC, DESIGN, DECISIONS (ADR ở §8); `STYLE_DESIGN.md` thay STYLE, sinh ở giai đoạn Design; file DATABASE / API / SECURITY / ADR chỉ tách khi dự án rất lớn; §2 cột Stored in và §6 Definition of Done trỏ sang tài liệu mới |
