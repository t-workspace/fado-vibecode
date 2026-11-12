---
title: BRD — Quản lý nghỉ phép phòng Marketing
standard: FDVC-S04
version: "1.0"
status: Baseline
scale: S
author: Thuan
approved_by: Trưởng phòng Marketing
approved_date: 2026-11-08
---

# BRD — QUẢN LÝ NGHỈ PHÉP

## PHẦN 2. FUNCTIONAL REQUIREMENTS

| ID | Tên | Mô tả | Ưu tiên | UC |
|---|---|---|---|---|
| FR-001 | Gửi đơn nghỉ | Nhân viên gửi đơn nghỉ phép năm | P0 | UC-001 |
| FR-002 | Duyệt đơn | Quản lý trực tiếp duyệt hoặc từ chối đơn | P0 | UC-002 |
| FR-003 | Danh sách đơn | Xem danh sách đơn của mình | P1 | UC-003 |

## PHẦN 3. BUSINESS RULES

| ID | Quy tắc | Condition | Expected Behavior | Exception |
|---|---|---|---|---|
| BR-001 | Không vượt số ngày còn lại | Khi gửi đơn phép năm | Số ngày xin ≤ số ngày phép còn lại | Vượt → chặn, không tạo đơn |
| BR-002 | Chỉ quản lý trực tiếp được duyệt | Khi duyệt | Người duyệt là quản lý trực tiếp của người gửi | Người khác → không được duyệt |

## PHẦN 5. ACCEPTANCE CRITERIA

| ID | FR | Tình huống | Given (điều kiện ban đầu) | When (hành động) | Then (kết quả mong đợi) | BR |
|---|---|---|---|---|---|---|
| AC-001 | FR-001 | Gửi đơn hợp lệ | Nhân viên đã đăng nhập, còn 5 ngày phép | Gửi đơn phép năm 2 ngày | Đơn ở trạng thái "Chờ duyệt"; quản lý trực tiếp nhận email | — |
| AC-002 | FR-001 | Vượt số ngày còn lại | Nhân viên còn 2 ngày phép | Gửi đơn phép năm 3 ngày | Hệ thống chặn, báo "Không đủ ngày phép (còn 2 ngày)"; không tạo đơn | BR-001 |
| AC-003 | FR-002 | Duyệt đơn | Quản lý có đơn chờ duyệt | Quản lý duyệt đơn | Hệ thống xử lý nhanh chóng và hoạt động bình thường | BR-002 |
| AC-004 | FR-002 | Người khác duyệt | Đơn của nhân viên A đang chờ duyệt | Người dùng không phải quản lý trực tiếp của A duyệt đơn | Hệ thống từ chối hợp lý | BR-002 |
| AC-005 | FR-003 | Xem danh sách | Nhân viên có đơn | Mở trang danh sách đơn rồi xuất file Excel | Danh sách hiển thị thân thiện, dễ dùng; file Excel tải về | — |
