---
title: BRD — Nghỉ phép phòng Marketing
version: 1.0
status: Baseline
scale: S
feasibility: 95% · Xanh
requester: Nguyễn Thu Hà — ha.nt@fado.vn
source_proposal: "PROPOSAL.md v1.0 — Verified 11/11/2026 bởi Lê Minh Quân"
created: 2026-11-11
updated: 2026-11-13
standard: FDVC-S04
---

# BRD — Nghỉ phép phòng Marketing

## PHẦN 1. ĐẶC TẢ YÊU CẦU DỰ ÁN

### 1.1 Introduction — Giới thiệu tài liệu
- **Mục đích tài liệu:** đặc tả yêu cầu nghiệp vụ của ứng dụng nghỉ phép phòng Marketing, làm cơ sở cho SPEC, kiểm thử và nghiệm thu.
- **Phạm vi tài liệu:** quy trình gửi, duyệt đơn nghỉ và theo dõi ngày phép của phòng Marketing, Phase 1.

| Mục | Nội dung |
|---|---|
| Người yêu cầu | Nguyễn Thu Hà — ha.nt@fado.vn |
| Tài liệu nguồn | PROPOSAL v1.0 (Verified), PROJECT_CHARTER v1.0 |
| Người duyệt | Nguyễn Thu Hà (nghiệp vụ), Lê Minh Quân (kỹ thuật) |
| Quy mô | S — 4 chức năng, 2 vai trò, không tích hợp |
| Khả năng làm được bằng vibecode | 95% (Xanh) |

### 1.2 Business Background
Phòng Marketing 12 người xin nghỉ qua Zalo; trưởng phòng ghi Excel, cuối tháng gửi HR. Nội bộ · Web dùng trên điện thoại · Quy trình phê duyệt một cấp.

### 1.3 Business Objectives
| ID | Mục tiêu | MOV: hiện tại → mục tiêu | Đo khi nào | Giải quyết |
|---|---|---|---|---|
| BO-01 | Không còn đối chiếu tay đơn nghỉ | 3 giờ → dưới 15 phút mỗi tháng | 1 tháng sau khi dùng | PP-01 |
| BO-02 | Số ngày phép luôn đúng | 2–3 lần → 0 lần sai mỗi tháng | 1 tháng sau khi dùng | PP-02 |

### 1.4 Stakeholders & Actors
| Nhóm người dùng | Số lượng | Việc chính | Mức quen công nghệ |
|---|---|---|---|
| Nhân viên | 11 | Gửi đơn, xem ngày phép | Trung bình |
| Trưởng phòng | 1 | Duyệt đơn, xuất Excel | Trung bình |

### 1.5 Project Scope
| Trong phạm vi | Ngoài phạm vi |
|---|---|
| REQ-01 → REQ-05 | Duyệt nhiều cấp; tính lương; nghỉ nửa ngày |

### 1.6 AS-IS — 1. Nhân viên nhắn Zalo · 2. Trưởng phòng trả lời · 3. Trưởng phòng ghi Excel · 4. Cuối tháng gửi HR.
### 1.7 Pain Points
| ID | Vấn đề | Ở bước AS-IS | Ảnh hưởng |
|---|---|---|---|
| PP-01 | Đơn trôi, đối chiếu tay | 1–3 | 3 giờ mỗi tháng |
| PP-02 | Số ngày còn lại tính tay | 3 | 2–3 lần sai mỗi tháng |

### 1.8 TO-BE — 1. Nhân viên gửi đơn (UC-001) · 2. Trưởng phòng duyệt (UC-002) · 3. Hệ thống tự trừ ngày phép · 4. Trưởng phòng xuất Excel gửi HR (UC-003).
### 1.9 Gap Analysis
| # | AS-IS | TO-BE | Cách đóng gap | Giải quyết |
|---|---|---|---|---|
| G-01 | Zalo + Excel | Đơn trên hệ thống | Hệ thống: UC-001, UC-002 | PP-01, BO-01 |
| G-02 | Tính tay | Tự trừ khi duyệt | Hệ thống: FR-003, BR-001 | PP-02, BO-02 |

## PHẦN 2. BUSINESS REQUIREMENTS

### 2.1.1 Actors
| Tác nhân | Vai trò & trách nhiệm | Quyền hạn | Xem được dữ liệu của |
|---|---|---|---|
| Nhân viên | Gửi đơn, xem ngày phép | FR-001, FR-003 | Chỉ của mình |
| Trưởng phòng | Duyệt đơn, xuất báo cáo | FR-002, FR-004 | Toàn phòng |

### 2.1.2 External Systems — Không có.

### 2.2 Use Case
| ID | Tên | Actor | FR | Ưu tiên |
|---|---|---|---|---|
| UC-001 | Gửi đơn nghỉ | Nhân viên | FR-001, FR-003 | P0 |
| UC-002 | Duyệt đơn nghỉ | Trưởng phòng | FR-002 | P0 |
| UC-003 | Xuất danh sách tháng | Trưởng phòng | FR-004 | P1 |

**UC-001 — Gửi đơn nghỉ.** Tiền điều kiện: đã đăng nhập. Hậu điều kiện: đơn "Chờ duyệt", trưởng phòng nhận thông báo. Luồng chính: 1. Chọn ngày bắt đầu, ngày kết thúc, loại nghỉ, lý do · 2. Hệ thống kiểm tra BR-001, BR-002 · 3. Lưu đơn, gửi thông báo. Ngoại lệ: E1 vượt ngày phép → báo "Không đủ ngày phép (còn X ngày)", không tạo đơn; E2 trùng ngày → báo đơn trùng, không tạo đơn.

### 2.3.1 Functional List
| ID | Chức năng | Mô tả | REQ | UC | BO | Ưu tiên | Phase |
|---|---|---|---|---|---|---|---|
| FR-001 | Gửi đơn nghỉ | Nhân viên chọn ngày, loại nghỉ, lý do → "Chờ duyệt" | REQ-01 | UC-001 | BO-01 | P0 | 1 |
| FR-002 | Duyệt đơn | Trưởng phòng duyệt / từ chối kèm lý do | REQ-02 | UC-002 | BO-01 | P0 | 1 |
| FR-003 | Ngày phép còn lại | Hiển thị đã nghỉ, còn lại; tự trừ khi duyệt | REQ-03 | UC-001 | BO-02 | P0 | 1 |
| FR-004 | Xuất Excel tháng | Danh sách đơn đã duyệt theo tháng | REQ-04 | UC-003 | BO-01 | P1 | 1 |

### 2.3.2 Workflow — Đơn nghỉ: Chờ duyệt → Đã duyệt / Từ chối.
### 2.3.5 Authorization — theo 2.1.1.

## PHẦN 3. BUSINESS RULES
| ID | Rule Name | Description | Condition | Expected Behavior | Exception | Ví dụ | Áp dụng cho |
|---|---|---|---|---|---|---|---|
| BR-001 | Không vượt ngày phép | Đơn phép năm không vượt số ngày còn lại; số ngày đơn = số ngày làm việc từ ngày bắt đầu đến ngày kết thúc | Khi gửi đơn "Phép năm" | Chặn gửi, báo "Không đủ ngày phép (còn X ngày)" | Nghỉ không lương | Còn 2, xin 3 → chặn | FR-001, FR-003 |
| BR-002 | Không trùng ngày | Không gửi đơn trùng ngày với đơn đã duyệt hoặc đang chờ | Khi gửi đơn | Chặn gửi, chỉ ra đơn trùng | Không có | Có đơn 05/12 → xin 05/12 bị chặn | FR-001 |

## PHẦN 4. NON-FUNCTIONAL REQUIREMENTS
| ID | Nhóm | Yêu cầu | Điều kiện đo |
|---|---|---|---|
| NFR-001 | Performance | Danh sách đơn tải ≤ 2 giây | 12 người dùng |
| NFR-007 | Compatibility | Dùng tốt trên điện thoại từ 360px; đăng nhập Fado SSO | Chrome, Safari di động |

## PHẦN 5. ACCEPTANCE CRITERIA
| ID | FR | Tình huống | Given | When | Then | BR |
|---|---|---|---|---|---|---|
| AC-001 | FR-001 | Gửi hợp lệ | Còn 5 ngày phép | Gửi đơn phép năm 2 ngày | Đơn "Chờ duyệt"; trưởng phòng nhận thông báo | — |
| AC-002 | FR-001 | Vượt ngày phép | Còn 2 ngày phép | Gửi đơn phép năm 3 ngày | Báo "Không đủ ngày phép (còn 2 ngày)"; không tạo đơn | BR-001 |
| AC-003 | FR-001 | Trùng ngày | Có đơn đã duyệt 05/12 | Gửi đơn 05/12 | Báo trùng ngày; không tạo đơn | BR-002 |
| AC-004 | FR-002 | Từ chối thiếu lý do | Có đơn "Chờ duyệt" | Bấm Từ chối, bỏ trống lý do | Không cho lưu, yêu cầu nhập lý do | — |
| AC-005 | FR-003 | Tự trừ khi duyệt | Quỹ [Chưa xác nhận — Q-01] ngày, đã duyệt 4 ngày | Trưởng phòng duyệt thêm đơn 2 ngày | Còn lại giảm đúng 2 ngày | BR-001 |
| AC-006 | FR-004 | Xuất tháng | Tháng 12 có 6 đơn đã duyệt, 1 đơn từ chối | Xuất Excel tháng 12 | File có đúng 6 dòng | — |

## PHẦN 6. ASSUMPTIONS & CONSTRAINTS
| ID | Nội dung | Loại |
|---|---|---|
| A-01 | Mỗi nhân viên chỉ có một trưởng phòng duyệt | Giả định |
| C-01 | Stack và hạ tầng chuẩn công ty, Fado SSO | Ràng buộc |

**6.5 Feasibility:** Gate pháp lý Đạt; năm khía cạnh Đạt (PROPOSAL §1.4). **6.6 Estimation:** 7–10 phiên ≈ 2–3 tuần, 95%.

## PHẦN 7. APPENDIX
### 7.3 Open Questions
| ID | Câu hỏi | Liên quan | Ai trả lời | Chặn Phase 1? |
|---|---|---|---|---|
| Q-01 | Mỗi năm mỗi người có bao nhiêu ngày phép tiêu chuẩn? | FR-003 | Trưởng phòng / HR | Không |

### 7.4 Traceability Matrix
| REQ | FR | UC | BO | BR | AC | NFR |
|---|---|---|---|---|---|---|
| REQ-01 | FR-001 | UC-001 | BO-01 | BR-001, BR-002 | AC-001, AC-002, AC-003 | — |
| REQ-02 | FR-002 | UC-002 | BO-01 | — | AC-004 | — |
| REQ-03 | FR-003 | UC-001 | BO-02 | BR-001 | AC-005 | — |
| REQ-04 | FR-004 | UC-003 | BO-01 | — | AC-006 | — |
| REQ-05 | — | — | BO-01 | — | — | NFR-001, NFR-007 |

### 7.6 Revision History
| Version | Ngày | Người sửa | Thay đổi |
|---|---|---|---|
| 0.1 | 2026-11-11 | generate-docs | Bản Draft đầu tiên, sinh từ PROPOSAL v1.0 |
| 1.0 | 2026-11-13 | Nguyễn Thu Hà, Lê Minh Quân | Phê duyệt — Baseline |
