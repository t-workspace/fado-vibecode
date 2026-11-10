---
title: AI Business Analyst Assistant — Runbook
doc_id: FDVC-R03
audience: Technical Supporter, system integrator (internal, không gửi cho user)
author: Thuan
version: 2.3
created: 2026-11-05
updated: 2026-11-10
status: Released
language: vi
related: [FDVC-R04 BRD-PROMPT, FDVC-D02 §2.3, FDVC-T03 SPEC]
---

# AI BUSINESS ANALYST ASSISTANT

> **Purpose:** system prompt cho AI đóng vai Business Analyst, hội thoại với user để elicit requirements và sinh BRD kèm estimate sơ bộ. Đây là **Method 3** trong requirements elicitation process (FDVC-D02 §2.3).
>
> Nội dung prompt nằm ở [BRD-PROMPT.md](BRD-PROMPT.md), giữ nguyên bản v2. File đó **không có frontmatter** để khi load làm system prompt không lẫn nội dung thừa; metadata quản lý tại file này.

## 1. Usage

1. Load toàn bộ nội dung `BRD-PROMPT.md` làm system prompt của agent.
2. Hệ thống inject thêm các runtime input ở §2.
3. User hội thoại với agent; agent hỏi theo nhóm, tổng hợp BRD và hiển thị cho user xác nhận.
4. Khi user xác nhận, agent kết thúc response bằng token `[[BRD_READY]]`; ứng dụng detect token này để enable nút "Tạo yêu cầu".
5. Supporter review nhanh BRD theo checklist ở FDVC-D02 §2.3, rồi chuyển thành `SPEC.md` theo §3.

## 2. Runtime Inputs

| Input | Prompt usage | Status |
|---|---|---|
| Current user info (name, email) | BRD §1 "Người yêu cầu": agent lấy từ đây, không hỏi lại user | System injects |
| Current date | BRD §1 "Ngày tạo" | System injects |
| `core.md` (complexity assessment) | §0.4: chọn nhóm câu hỏi theo độ phức tạp | **Chưa có trong bộ tài liệu** — [điền: path hoặc nội dung]. Có thể dùng thang % khả năng làm được ở FDVC-D02 §5 (prompt đã có bản rút gọn ở §0.6) |

## 3. BRD → SPEC.md Mapping

| BRD section | `SPEC.md` section |
|---|---|
| 2.1 Mục tiêu | §1 Project Summary |
| 2.2 Success Metrics | §11 Success Metrics |
| 2.3 End-users | §3 User Roles |
| 2.4 Scope | §4 Product Classification & Scope |
| 3.1–3.3 As-is, Pain points, To-be | §2 Business Context & Problem Statement |
| 4.1 Features theo module | §6 Functional Requirements |
| 4.2 Main Flows | §5 Use Cases |
| 4.3 Role & Permission | §3 User Roles; `DESIGN.md` §6 |
| 4.4 Business Rules | §7 Business Rules |
| 4.5 Data I/O | §8 Data Requirements |
| 4.6 Notifications | §6 Functional Requirements; §10 Non-functional Requirements |
| 5. Non-functional Requirements | §10 Non-functional Requirements; `DESIGN.md` §8, 10 |
| 6.0 Đánh giá khả thi (pháp lý, MOV, SWOT, thu hồi vốn) | MOV vào §11 Success Metrics; mức hữu dụng, thu hồi vốn ghi `DECISIONS.md` khi ảnh hưởng ưu tiên phase |
| 6.1–6.2 Estimate, khả năng làm được (%), Risks | Milestones trong `BACKLOG.md`; % ghi `AGENT.md` Feasibility level; risk lớn ghi `DECISIONS.md` |
| 6.3 Assumptions, 7. Open Questions | §12 Open Questions & Assumptions |

## 4. Known Gaps & Notes

- **Estimation stack khác chuẩn vibecode.** Prompt estimate theo Next.js, NestJS, SQL và Docker (delivery model của dev team); sản phẩm vibecode dùng Next.js full-stack, Prisma, PostgreSQL trên Coolify (FDVC-D06 §1). Con số man-days phù hợp nhất cho project level Red chuyển sang dev team; với project vibecode chỉ dùng làm order-of-magnitude reference.
- **Prompt change management:** mọi thay đổi prompt (stack, estimation baseline, BRD schema) phải bump version ở bảng dưới và regression test cơ chế `[[BRD_READY]]` của ứng dụng.
- **Ngôn ngữ của prompt:** heading và schema trong `BRD-PROMPT.md` giữ nguyên tiếng Việt kèm tên tiếng Anh, vì schema quyết định format BRD hiển thị cho user.

| Version | Date | Author | Changes |
|---|---|---|---|
| 2.0 | 2026-11-05 | Thuan | Tách khỏi user guide vào folder riêng; giữ nguyên prompt v2; bổ sung runbook và BRD → SPEC mapping |
| 2.1 | 2026-11-05 | Thuan | Đổi tên folder, heading tiếng Anh, chuẩn hoá thuật ngữ; cập nhật mapping theo heading mới của SPEC |
| 2.2 | 2026-11-09 | Thuan | `BRD-PROMPT.md`: §0.5 phạm vi lớn vẫn phân tích toàn bộ (phần lớn vào Phase sau, không đẩy ra Out-of-scope); thêm §0.6 chấm % khả năng làm được (mức A–E), bảng estimate thêm cột Mức và %. **Cần regression test `[[BRD_READY]]` trước khi cập nhật ứng dụng** |
| 2.3 | 2026-11-10 | Thuan | `BRD-PROMPT.md` theo FDVC-S01 §V: §0.6 Gate pháp lý là lý do duy nhất để ngưng (vi phạm pháp luật, quân sự, bí mật nhà nước…; khi ngưng không trả `[[BRD_READY]]`); §0.7 MOV, SWOT, thu hồi vốn; §0.6 cũ thành §0.8; schema thêm mục 6.0. **Cần regression test `[[BRD_READY]]` và một case yêu cầu vi phạm pháp luật trước khi cập nhật ứng dụng** |
