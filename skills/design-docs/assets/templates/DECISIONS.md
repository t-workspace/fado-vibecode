---
project: "[Tên project]"
doc: DECISIONS
owner: "[Product Owner]"
created: "[YYYY-MM-DD]"
updated: "[YYYY-MM-DD]"
language: "[vi]"
template: "FDVC-T06 v1.1 — Thuan, 2026-11-05"
---

# DECISION LOG (ADR) — [Tên project]

> Gợi ý: chỉ cần cho project cỡ vừa trở lên. Project nhỏ ghi vài dòng decision trong `DESIGN.md`.

**Rules**

- Quyết định nhỏ, reversible: AI tự chọn và ghi vào đây. Quyết định khó đảo ngược (data model, authentication, cost, security, dependency lớn): hỏi Product Owner trước, giữ status **Proposed** cho tới khi được approve.
- Luôn ghi rejected alternatives để không ai đề xuất lại.
- Decision lệch khỏi `SPEC.md` hoặc requirement ban đầu: ghi rationale và đánh dấu **Needs Owner Approval**.
- Bài học từ một bug: viết thành rule ngắn trong phần Consequences.
- Status: **Proposed (Đề xuất)** · **Accepted (Chấp nhận)** · **Superseded by D-xxx (Thay thế)**.

## Index

| ID | Decision | Status | Date | Needs Owner Approval (Cần chủ dự án xác nhận) |
|---|---|---|---|---|
| D-001 | Dependency list: dùng và không dùng | Proposed | [YYYY-MM-DD] | Yes |

## ADR Template

```markdown
## D-xxx. [Tên decision]
- Status: [Proposed / Accepted / Superseded by D-yyy]
- Context: [Vấn đề hoặc ràng buộc dẫn tới quyết định]
- Decision: [Đã chọn gì]
- Rationale: [Vì sao]
- Rejected alternatives: [Phương án đã cân nhắc và lý do loại]
- Consequences & verification: [Impact, đã verify thế nào]
- Revisit when: [Điều kiện cần xét lại, nếu có]
```

---

## D-001. Dependency List

- **Status:** Proposed
- **Context:** Cần kiểm soát dependency footprint để project dễ maintain và an toàn.
- **Decision:**

| Package | Version | Purpose | Rationale |
|---|---|---|---|
| [prisma] | [x.y, stable] | [ORM] | [Company standard] |

- **Will not add:** [Package và lý do, ví dụ UI library thứ hai trùng chức năng]
- **Rejected alternatives:** [Ví dụ: bản RC của package X, vì database chứa production data]
- **Revisit when:** [Ví dụ: package X ra bản stable]
