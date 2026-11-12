---
title: BRD — Ví nội bộ
standard: FDVC-S04
version: "1.1"
status: Baseline
scale: S
author: Thuan
approved_by: Trưởng phòng Tài chính
approved_date: 2026-11-10
---

# BRD — VÍ NỘI BỘ

## PHẦN 1. OVERVIEW

### 1.1 Document Info

| Mục | Nội dung |
|---|---|
| Dự án | Ví nội bộ — nhân viên chuyển tiền công tác phí cho nhau |
| Người yêu cầu | Phòng Tài chính |
| Phạm vi | Nội bộ Fado, đăng nhập Fado SSO |

## PHẦN 2. FUNCTIONAL REQUIREMENTS

### 2.3 Functional Requirements

| ID | Tên | Mô tả | Ưu tiên | UC | REQ |
|---|---|---|---|---|---|
| FR-001 | Chuyển tiền giữa hai ví | Nhân viên chuyển tiền từ ví mình sang ví đồng nghiệp đang hoạt động | P0 | UC-001 | REQ-07 |
| FR-002 | Thông báo người nhận | Người nhận được thông báo khi có tiền vào | P1 | UC-001 | REQ-07 |

## PHẦN 3. BUSINESS RULES

| ID | Quy tắc | Condition | Expected Behavior | Exception |
|---|---|---|---|---|
| BR-001 | Hạn mức mỗi lần chuyển | Mỗi lần chuyển | Số tiền từ 10.000 đến 50.000.000 VND, gồm hai đầu | Ngoài khoảng → từ chối INVALID_AMOUNT |
| BR-002 | Phí chuyển | Mỗi giao dịch thành công | Phí cố định 1.000 VND, trừ vào ví gửi | — |
| BR-003 | Chống trừ tiền hai lần | Cùng idempotency key | Chỉ tạo một giao dịch | — |

## PHẦN 5. ACCEPTANCE CRITERIA

### 5.1 Acceptance Criteria by Requirement

| ID | FR | Tình huống | Given (điều kiện ban đầu) | When (hành động) | Then (kết quả mong đợi) | BR |
|---|---|---|---|---|---|---|
| AC-001 | FR-001 | Chuyển hợp lệ | Ví A có số dư ≥ số tiền + phí 1.000 VND; ví B trạng thái ACTIVE | A chuyển số tiền từ 10.000 đến 50.000.000 VND cho B | Ví A giảm số tiền + 1.000; ví B tăng đúng số tiền; tạo 1 giao dịch SUCCESS; tổng số dư hai ví cộng phí không đổi | BR-001, BR-002 |
| AC-002 | FR-001 | Số tiền ngoài hạn mức | Ví A số dư 1.000.000 VND; ví B ACTIVE | A chuyển dưới 10.000 hoặc trên 50.000.000 VND | Từ chối với mã INVALID_AMOUNT; số dư hai ví không đổi; không tạo giao dịch | BR-001 |
| AC-003 | FR-001 | Không đủ số dư | Ví A số dư nhỏ hơn số tiền + 1.000 VND | A chuyển số tiền trong hạn mức | Từ chối với mã INSUFFICIENT_FUNDS; không tạo giao dịch; số dư không đổi | BR-002 |
| AC-004 | FR-001 | Gửi lặp | Ví A số dư 1.000.000 VND | A gửi hai lần yêu cầu chuyển 200.000 VND với cùng idempotency key | Chỉ trừ tiền một lần: ví A còn 799.000 VND; chỉ 1 giao dịch | BR-003 |
| AC-005 | FR-002 | Thông báo | Giao dịch chuyển 100.000 VND SUCCESS | Hệ thống xử lý xong giao dịch | Người nhận thấy thông báo "Bạn nhận 100.000 VND" trong vòng 60 giây | — |

## PHẦN 7. TRACEABILITY

| REQ | FR | UC | BR | AC |
|---|---|---|---|---|
| REQ-07 | FR-001 | UC-001 | BR-001, BR-002, BR-003 | AC-001, AC-002, AC-003, AC-004 |
| REQ-07 | FR-002 | UC-001 | — | AC-005 |

Câu hỏi mở: Q-01 (đã đóng) Có cho chuyển cho chính mình không? → Không.
