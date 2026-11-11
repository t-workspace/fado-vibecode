---
title: Project Documentation Standard
doc_id: FDVC-D04
audience: Technical Supporter (internal, không gửi cho user)
author: Thuan
version: 1.3
created: 2026-11-05
updated: 2026-11-11
status: Released
language: vi
related: [FDVC-T00 Project Docs Template, FDVC-D02]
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
| `SPEC.md` | Mọi project | A, B, C | User approve, AI draft |
| `DESIGN.md` | Mọi project (project nhỏ chỉ cần vài section) | D, E | AI draft, Supporter review |
| `STYLE.md` | Mọi project có giao diện (Web app, PWA, landing page) | D | AI draft theo preset loại hình (skill `init-project`), user chọn màu và approve |
| `BACKLOG.md` | Mọi project (lite hoặc full) | F, G | AI cập nhật, user theo dõi |
| `DECISIONS.md` | Project cỡ vừa trở lên, nhiều session | E | AI ghi, user và Supporter approve |
| `DATABASE.md`, `API.md` | Khi `DESIGN.md` quá dài (thường trên 10 bảng hoặc trên 20 endpoint) | E | AI agent, Supporter |
| `INTEGRATIONS.md` | Có tích hợp hệ thống bên ngoài | E | AI agent, Supporter |
| `TEST-PLAN.md`, `UAT.md` | Sản phẩm large-scale hoặc nhiều bộ phận cùng dùng | G | Supporter, user |
| `RUNBOOK.md` | Sản phẩm đã go-live, có người vận hành | G | Supporter |

`GUIDE.md` và `AGENT.md` là chỉ dẫn cho AI agent nên không thuộc group nào.

## 2. Document Groups (A–G)

| Group | Name | Purpose | Artifacts | Owner | Stored in |
|---|---|---|---|---|---|
| **A** | Product Discovery & Business Understanding | Hiểu đang xây gì và vì sao. **Nền móng của mọi tài liệu và source code phía sau** | Product Vision, Problem Statement, Business Context, User & Persona, Use Cases, Product Scope, Product Classification | User | `SPEC.md` §1–5 |
| **B** | Domain & Business Logic | Mô tả nghiệp vụ. **Ảnh hưởng trực tiếp tới complexity**: càng nhiều business rule càng nhiều effort build và test | Business Rules, As-is Process, Domain Glossary | User | `SPEC.md` §2, 7, 9 |
| **C** | Product & Functional Specification | Đặc tả feature và behavior của từng feature | Feature List, User Stories, Acceptance Criteria, Data Requirements, Reporting & Export, Notifications `[Đề xuất — Supporter xác nhận]` | User và AI | `SPEC.md` §6, 8 |
| **D** | UI/UX & Design | Giữ UI consistency giữa các session. **Rất nên có khi build Web app hoặc PWA** | Design Guideline, Design System, Information Architecture, Sitemap, User Flow, Wireframe, UI Specification, Component Library | User và AI | `DESIGN.md` §9 |
| **E** | Technical Architecture | Cho người có chuyên môn kiểm soát technical solution. Sinh ra sau khi AI scaffold, ở giai đoạn implementation | System Architecture, Technology Stack, Database Design, API Specification, Integration Design, Security Architecture, ADR | AI và Supporter | `DESIGN.md` §1–8, 10; `DECISIONS.md` |
| **F** | Development & Implementation | Theo dõi implementation: AI build, user theo dõi và ra quyết định | Milestones, tasks, session log, blockers | AI, user, Supporter | `BACKLOG.md` |
| **G** | Quality Assurance & Operations | Bảo đảm quality và vận hành. Project nào cũng cần, khác nhau ở số test case và mức documentation | Test Strategy, Test Cases, UAT Checklist, Definition of Done, Error Handling, Monitoring, Backup & Recovery, Maintenance Guide | Tất cả | `DESIGN.md` §12, `BACKLOG.md`; file riêng khi project lớn |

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
| D | Bỏ qua, hoặc vài dòng về style | Design System cơ bản và main user flows | Đầy đủ, gồm wireframe và UI Specification |
| E | AI tự lo | AI sinh, Supporter review khi cần | Đầy đủ, Supporter review và approve, đặc biệt security |
| F | `BACKLOG.md` lite | `BACKLOG.md` full, progress review định kỳ | Theo dõi và đối chiếu thường xuyên với Supporter |
| G | Tự test vài lần | Vài test case chính, UAT Checklist ngắn, Definition of Done | Test Strategy, Test Cases, UAT, monitoring, backup, maintenance đầy đủ |

Prompt để AI chọn đúng level: **P-04** trong [PROMPT-LIBRARY.md](../references/PROMPT-LIBRARY.md).

## 4. Backlog Conventions

Có hai format, cấu trúc chi tiết trong [BACKLOG.md template](../templates/project-docs/docs/BACKLOG.md):

- **Lite** (project nhỏ, quy mô S): Done, In Progress, To Do.
- **Full** (nhiều milestone, nhiều session): How to Use, Resume Here, Blocked by Owner, phases & epics, Idea Parking Lot, Session Log, Spec Changes, Open Questions.

**Lessons learned từ project thực tế:**

1. Điều chưa verify được ghi ngay dưới task (ví dụ "chưa test trên iPhone"), không đánh dấu như đã test.
2. Task bị block bởi Product Owner ghi vào mục "Blocked by Owner"; AI làm tiếp các task không phụ thuộc.
3. Mọi milestone dùng chung một Definition of Done (§6).
4. Không ghi key, connection string hay secret vào file.
5. Quyết định lệch khỏi tài liệu: sửa tài liệu liên quan và ghi rationale vào `DECISIONS.md` trong cùng một commit.
6. Điều chưa chốt (ví dụ dừng approve sau mỗi milestone hay chạy liên tục) ghi vào Open Questions kèm default assumption.

## 5. Decision Log Conventions (ADR)

ADR giúp người hoặc AI đến sau không phải đoán, và không quyết định lại điều đã được cân nhắc. Project nhỏ không cần file này: ghi vài dòng trong `DESIGN.md` là đủ.

**ADR structure:** Context → Decision → Rationale → Rejected Alternatives → Revisit When. Status: *Proposed*, *Accepted*, *Superseded by D-xxx*.

**Rules:**

1. Quyết định nhỏ, reversible: AI tự chọn và ghi log. Quyết định khó đảo ngược (data model, authentication, cost, security, thêm dependency lớn): AI hỏi Product Owner trước.
2. Luôn ghi rejected alternatives, để không ai đề xuất lại điều đã bị bác.
3. Quyết định lệch khỏi requirement ban đầu: ghi rõ rationale và đánh dấu "Needs Owner Approval".
4. Quyết định phát sinh khi implement: ghi ngay lúc làm, kèm consequences và cách đã verify.
5. Bài học từ một bug được viết thành rule ngắn, ví dụ "client component không gọi `new Date()` lúc render".
6. Có một ADR liệt kê dependencies dự kiến dùng (kèm lý do) và dependencies không thêm, để kiểm soát dependency footprint.

**Việc của user với decision log:** xem index, tìm các mục "Proposed" và "Needs Owner Approval", đọc phần Rationale, rồi trả lời AI đồng ý hay muốn đổi. Quyết định liên quan cost, security, production data: hỏi Supporter trước khi accept.

## 6. Definition of Done

Một task hoặc milestone chỉ chuyển sang `done` khi:

- [ ] Đúng business logic và acceptance criteria trong `SPEC.md`.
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
