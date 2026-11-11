---
project: "[Tên project]"
doc: GUIDE
version: "1.0"
owner: "[Product Owner]"
created: "[YYYY-MM-DD]"
updated: "[YYYY-MM-DD]"
language: "[vi]"
template: "FDVC-T02 v1.2 — Thuan, 2026-11-11"
---

# READING GUIDE

## 1. Session Reading Order (AI agent)

1. `docs/AGENT.md`: agent rules.
2. `docs/BACKLOG.md` §1–2: hiện trạng, các item Blocked by Owner.
3. `docs/TRACEABILITY.md` mục 4: coverage — use case, AC nào chưa đạt.
4. `docs/SPEC.md`: business requirements, scope, use case.
5. `docs/DESIGN.md`: technical design và UI/UX.
6. `docs/STYLE.md`: quy ước giao diện — **bắt buộc đọc trước mọi thay đổi UI**.
7. `docs/DECISIONS.md` phần Index: các decision đã chốt (nếu có file này).

`PROPOSAL.md`, `PROJECT_CHARTER.md`, `BRD.md` là tài liệu đã thống nhất, chỉ đọc khi cần nguồn gốc của yêu cầu (thêm hoặc đổi yêu cầu, phân vân về phạm vi).

## 2. Reading by Task Type

| Task type | Đọc thêm |
|---|---|
| New feature | `SPEC.md` §4–8; `DESIGN.md` §4–6, 9; task trong `BACKLOG.md` |
| Bug fix | Section liên quan trong `DESIGN.md`; `DECISIONS.md`; Session Log trong `BACKLOG.md` |
| UI change | `STYLE.md` (toàn bộ); `DESIGN.md` §9 sitemap, user flow |
| Data model, authorization | `SPEC.md` §3, 7, 8; `DESIGN.md` §4, 6 |
| Integration | `DESIGN.md` §8; `INTEGRATIONS.md` nếu có |
| Testing, release | `DESIGN.md` §11–12; `BACKLOG.md` §2; `TRACEABILITY.md` |
| Thêm hoặc đổi yêu cầu | `TRACEABILITY.md` (tác động); `PROPOSAL.md` §3.3 (cách xử lý theo loại thay đổi); mục BRD liên quan |

## 3. For the Product Owner

| When | Read |
|---|---|
| Đầu mỗi session | `BACKLOG.md` §1 Resume Here và §2 Blocked by Owner |
| Approve requirements | Toàn bộ `SPEC.md` |
| AI xin quyết định | `DECISIONS.md`: các mục Proposed và Needs Owner Approval |
| Trước khi release | `DESIGN.md` §12 Definition of Done, `BACKLOG.md` |

## 4. Document Register

> Gợi ý: thêm dòng khi project có tài liệu bổ sung (`DATABASE.md`, `API.md`, `INTEGRATIONS.md`, `UAT.md`…).

| File | Purpose | Status | Version | Approver |
|---|---|---|---|---|
| `PROPOSAL.md` | Đề xuất: yêu cầu, phương án, khả thi, cách hợp tác | [Verified] | [1.0] | [Technical Supporter] |
| `PROJECT_CHARTER.md` | Tôn chỉ dự án | [Approved] | [1.0] | [Sponsor] |
| `BRD.md` | Business requirements (baseline, chỉ đọc) | [Baseline] | [1.0] | [Product Owner, Technical Supporter] |
| `TRACEABILITY.md` | Ma trận truy vết sống | Active | — | — |
| `SPEC.md` | Product specification | [Draft / In Review / Approved] | [0.1] | [Product Owner] |
| `DESIGN.md` | Technical & UI/UX design | [Draft / Approved] | [0.1] | [Supporter] |
| `STYLE.md` | Style guide (UI) | [Draft / Approved] | [0.1] | [Product Owner] |
| `BACKLOG.md` | Backlog & progress tracking | Active | — | — |
| `DECISIONS.md` | Decision log (ADR) | Active | — | [Product Owner] |

## 5. Conventions

- Labels: `[Giả định]` là assumption chưa xác nhận; `[Chưa xác nhận]` là thông tin còn thiếu.
- Identifiers (giữ nguyên từ BRD, chuẩn FDVC-S04): `BO-xx` business objective, `UC-xxx` use case, `FR-xxx` feature, `BR-xxx` business rule, `NFR-xxx` non-functional requirement, `AC-xxx` acceptance criterion; BRD cũ dùng `UC-xx`, `F-xx`, `BR-xx`. Ngoài ra `Mx-yy` task, `O-xx` blocked-by-owner item, `Q-xx` open question, `D-xxx` decision.
- Không ghi secret (password, key, token, connection string) vào bất kỳ file nào trong `docs/`.
