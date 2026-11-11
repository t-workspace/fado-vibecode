---
project: "[Tên project]"
doc: SPEC
version: "0.1"
status: "[Draft / In Review / Approved]"
owner: "[Product Owner — email]"
author: "[Người soạn hoặc AI]"
created: "[YYYY-MM-DD]"
updated: "[YYYY-MM-DD]"
language: "[vi]"
ui_languages: "[vi / en / vi, en]"
domain: "[Ngành, ví dụ retail, HR, logistics, education]"
users_scope: "[Internal / Personal / External]"
template: "FDVC-T03 v1.2 — Thuan, 2026-11-09"
---

# PRODUCT SPECIFICATION — [Tên project]

> Gợi ý: tài liệu viết cho Product Owner và AI cùng đọc. Nội dung dùng ngôn ngữ nghiệp vụ. Product Owner là người approve cuối cùng. Project personal chỉ cần §1, 3, 4, 6.

## 1. Project Summary

- **Goal statement:** [Ví dụ: Trang để nhân viên đăng ký nghỉ phép và quản lý duyệt.]
- **Product type:** [Web app / PWA / Tool / Skill]
- **Business value:** [Tiết kiệm gì, giảm sai sót gì, ai được lợi]

## 2. Business Context & Problem Statement

- **As-is process:** [Ai làm bước nào, dùng công cụ gì]
- **Pain points:** [Mất bao lâu, sai ở đâu, ảnh hưởng gì. Kèm số liệu nếu có]
- **Business driver:** [Vì sao làm bây giờ, deadline]

## 3. User Roles

| Role | Headcount | Key tasks | Data visibility | Primary device |
|---|---|---|---|---|
| [Staff] | [20] | [Gửi đề nghị, xem trạng thái] | [Own records] | [Mobile] |
| [Manager] | [3] | [Duyệt, từ chối, xem báo cáo] | [Team records] | [Desktop] |

## 4. Product Classification & Scope

- **Product category:** [Ví dụ: Approval workflow. Có thể kết hợp nhiều category]
- **In-scope Phase 1** (tối đa 5 feature P0): [FR-001, FR-002, …]
- **Future phases:** [Feature P1, P2]
- **Out-of-scope:** [Những gì sẽ không làm]
- **Known limitations Phase 1:** [Ví dụ: không hỗ trợ offline mode, không two-way sync với hệ thống X]

## 5. Use Cases

| ID | Actor | Action | Outcome |
|---|---|---|---|
| UC-001 | [Staff] | [Tạo đề nghị nghỉ phép, chọn ngày, ghi lý do, submit] | [Đề nghị ở trạng thái Pending, manager nhận notification] |
| UC-002 | [Manager] | [Mở đề nghị, approve hoặc reject kèm lý do] | [Staff thấy kết quả và lý do] |

## 6. Functional Requirements

| ID | Feature | Role | Description | Priority | Acceptance criteria |
|---|---|---|---|---|---|
| FR-001 | [Tạo đề nghị] | [Staff] | [Nhập ngày, loại nghỉ, lý do] | P0 | [AC-001: submit đủ thông tin → trạng thái Pending; AC-002: thiếu ngày → không submit được] |
| FR-002 | [Duyệt đề nghị] | [Manager] | [Approve, reject kèm lý do] | P0 | [AC-003: manager trực tiếp approve được; AC-004: manager khác không thấy nút approve] |

> Gợi ý: P0 bắt buộc của phase, P1 nên có, P2 để sau được. Reporting, export, notification cũng ghi thành feature riêng.

## 7. Business Rules

**State Machine**

| Entity | States | Transition | Actor | Guard condition |
|---|---|---|---|---|
| [Leave request] | [Draft, Pending, Approved, Rejected] | [Pending → Approved] | [Manager] | [Còn đủ ngày phép] |

**Calculations & Constraints**

| ID | Rule | Worked example |
|---|---|---|
| BR-001 | [Đơn trên 10 triệu đồng phải có manager approve] | [Đơn 12.000.000đ → bắt buộc approve; đơn 9.500.000đ → auto-approve] |
| BR-002 | [Mỗi năm có 12 ngày phép, không chuyển sang năm sau] | [Đã nghỉ 10 ngày → chỉ đăng ký thêm tối đa 2 ngày] |

**Exceptions & Edge Cases:** [Ví dụ: manager vắng thì ai approve thay]

## 8. Data Requirements

| Entity | Fields | Required fields | Sample |
|---|---|---|---|
| [Leave request] | [Requester, from_date, to_date, leave_type, reason, status, approver] | [from_date, to_date, leave_type] | [Nguyễn A, 10/11 → 12/11, phép năm, việc gia đình] |

- **Legacy data migration:** [Không / Có: nguồn, data volume]
- **Sensitive data:** [Không / Có: loại dữ liệu, ai được xem]
- **File storage:** [Không lưu / Có: loại file, max file size, ai xem, ai xoá]

## 9. Domain Glossary

> Gợi ý: định nghĩa các thuật ngữ có nghĩa riêng trong ngành hoặc trong công ty, để AI hiểu đúng.

| Term | Definition in this project |
|---|---|
| [Khách VIP] | [Khách mua trên 50 triệu đồng trong một năm] |

## 10. Non-functional Requirements & Constraints

| Item | Requirement |
|---|---|
| Devices | [Mobile và desktop] |
| UI languages | [Tiếng Việt] |
| Authentication | [Fado SSO — Internal / Fado SSO — Owner-only / Không cần] |
| Concurrent users | [Dưới 50] |
| Integrations | [Không / Tên hệ thống, dữ liệu trao đổi, one-way hay two-way sync] |
| Notifications | [Không / Email / Telegram / In-app] |
| Reporting & export | [Không / Excel / PDF] |
| Target date | [YYYY-MM-DD] |
| Compliance | [Ví dụ: Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân] |

## 11. Success Metrics

- [Ví dụ: Thời gian approve một đề nghị giảm từ 2 ngày xuống dưới 4 giờ.]
- [Ví dụ: Không còn nhập lại dữ liệu vào Excel.]

## 12. Open Questions & Assumptions

| ID | Item | Type | Owner | Default assumption |
|---|---|---|---|---|
| Q-01 | [Manager vắng thì ai approve thay?] | Question | [Product Owner] | [Trưởng bộ phận approve thay] |

## Revision History

| Version | Date | Editor | Changes |
|---|---|---|---|
| 0.1 | [YYYY-MM-DD] | [Tên] | Initial draft |
