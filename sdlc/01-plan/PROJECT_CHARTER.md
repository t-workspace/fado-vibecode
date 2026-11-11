---
title: Project Charter — Tôn chỉ dự án (mẫu)
doc_id: FDVC-S02
audience: Product Manager, Business Analyst, Tech Lead, Sponsor, Technical Supporter
author: Thuan
version: 1.0
created: 2026-11-10
updated: 2026-11-10
status: Released
language: vi
related: [FDVC-S01 Requirements Engineering, FDVC-S03 BRD, FDVC-S02-EX Project Charter Example, FDVC-D01 Delivery Workflow, FDVC-D02 Requirements Elicitation]
---

<!--
CÁCH DÙNG MẪU NÀY

Vị trí: giai đoạn tiền dự án (pre-project), bước 3 Commitment của FDVC-S01 §IV.
Tiền dự án là tập hợp có hệ thống các việc cần làm để khẳng định những yêu cầu sẽ
được cam kết thực hiện giữa các bên. Ba đầu ra của giai đoạn này:
  1. Project Charter (file này): dự án tồn tại để làm gì, phạm vi, ai có quyền quyết định.
  2. Contract (CONTRACT.md): vai trò, trách nhiệm và tiêu chí nghiệm thu có giá trị ràng buộc.
  3. Baseline Project Plan (BPP): kế hoạch nền về công việc, người làm, thời gian, chi phí;
     §6 của charter là bản tóm tắt BPP.

Đầu vào: BRD (BRD.md, FDVC-S03: mục tiêu ở §1.3, phạm vi ở §1.5, FR ở §2.3.1, NFR ở Phần 4,
Acceptance Criteria ở Phần 5) và Feasibility Summary (FDVC-S01 §V.6, BRD §6.5).
Ví dụ đã điền đầy đủ: examples/PROJECT_CHARTER_EXAMPLE.md (FDVC-S02-EX).

Quy tắc điền:
- Copy file này vào docs/ của dự án, đổi tên dự án ở tiêu đề, xoá khối hướng dẫn này.
- Thay mọi [điền: ...]. Thông tin tự suy ra gắn [Giả định]; còn thiếu ghi [Chưa xác nhận].
- Con số (MOV, ngân sách, lợi ích) phải đến từ stakeholder hoặc dữ liệu thật, không tự đặt.
- Charter chỉ có hiệu lực khi §11 có đủ chữ ký của Sponsor và Trưởng dự án.
-->

# PROJECT CHARTER: [điền: Tên dự án]

> Phiên bản: 1.0 | Ngày: DD/MM/YYYY | Tác giả: [điền] | Trạng thái: Draft / Đã duyệt

## 1. Bối cảnh và hiện trạng

- **1.1 Tổng quan tổ chức / hệ thống hiện tại:** [điền: bộ phận nào, quy trình đang chạy ra sao, công cụ đang dùng]
- **1.2 Các vấn đề đang gặp phải:** [điền: vấn đề cụ thể, kèm số liệu nếu có]
- **1.3 Hậu quả nếu không giải quyết:** [điền: tốn giờ công, sai sót, mất doanh thu, rủi ro tuân thủ…]
- **1.4 Cơ hội cải tiến:** [điền: thay đổi nào sẽ giải quyết vấn đề]

## 2. Mục tiêu của dự án

- **2.1 Mục tiêu tổng quát:** [điền: một câu nêu giá trị dự án mang lại cho tổ chức]
- **2.2 Mục tiêu cụ thể (SMART, có chỉ số đo lường — MOV, xem FDVC-S01 §V.2):**

| # | Chỉ số (MOV) | Hiện tại | Mục tiêu | Thời điểm đo | Nguồn số liệu |
|---|---|---|---|---|---|
| M1 | [điền] | [điền] | [điền] | [điền] | [điền] |

- **2.3 Phạm vi:**

| Trong phạm vi (in scope) | Ngoài phạm vi (out of scope) |
|---|---|
| [điền] | [điền] |

## 3. Yêu cầu đối với dự án

Charter chỉ nêu yêu cầu ở mức tổng quát; chi tiết nằm trong BRD và SPEC.

- **3.1 Yêu cầu chức năng (FR):** [điền: các nhóm chức năng chính, mỗi nhóm một dòng]
- **3.2 Yêu cầu phi chức năng (NFR):** [điền: hiệu năng, bảo mật, khả dụng, thiết bị sử dụng… viết đo được]
- **3.3 Ràng buộc:** [điền: công nghệ, pháp lý, thời gian, ngân sách]

## 4. Giải pháp của dự án

- **4.1 Tổng quan giải pháp:** [điền]
- **4.2 Kiến trúc / công nghệ đề xuất:** [điền]
- **4.3 Các phương án đã cân nhắc và lý do chọn:**

| Phương án | Ưu điểm | Nhược điểm | Kết luận |
|---|---|---|---|
| [điền] | [điền] | [điền] | Chọn / Loại |

- **4.4 Phương pháp triển khai:** [điền: Agile / Waterfall / Iterative, độ dài vòng lặp, % làm được bằng vibecode nếu có]

## 5. Giả định và phụ thuộc

- **5.1 Giả định (assumptions):** [điền: điều được coi là đúng khi lập kế hoạch; sai thì kế hoạch phải xem lại]
- **5.2 Phụ thuộc (dependencies):** [điền: hệ thống, người, quyết định hay dữ liệu bên ngoài mà dự án cần]

## 6. Chuyển giao và mốc thời gian

Tóm tắt Baseline Project Plan (BPP); BPP đầy đủ đính kèm hoặc dẫn link.

- **6.1 Danh sách sản phẩm bàn giao (deliverables):**

| # | Deliverable | Mô tả | Người nhận |
|---|---|---|---|
| D1 | [điền] | [điền] | [điền] |

- **6.2 Các mốc quan trọng (milestones):**

| Mốc | Nội dung | Ngày dự kiến | Gate / điều kiện qua mốc |
|---|---|---|---|
| [điền] | [điền] | DD/MM/YYYY | [điền] |

- **6.3 Tiêu chí nghiệm thu (acceptance criteria):** [điền: điều kiện đo được để Sponsor ký nghiệm thu từng deliverable]

## 7. Lợi ích và kinh phí

- **7.1 Lợi ích:**
  - Định lượng: [điền: giờ công, chi phí sai sót, doanh thu…]
  - Định tính: [điền]
- **7.2 Dự toán kinh phí:**

| Hạng mục | Diễn giải | Chi phí (VNĐ) |
|---|---|---|
| Nhân sự | [điền] | [điền] |
| Hạ tầng | [điền] | [điền] |
| Bản quyền / dịch vụ | [điền] | [điền] |
| Dự phòng (10–20%) | [điền] | [điền] |
| **Tổng** | | [điền] |

- **7.3 Phân tích chi phí - lợi ích (ROI, thời gian thu hồi vốn — FDVC-S01 §V.4):** [điền: chi phí xây dựng, lợi ích ròng mỗi tháng, số tháng hoàn vốn, ROI năm đầu]

## 8. Nguồn cấp nguồn lực

- **8.1 Đơn vị / người tài trợ (sponsor):** [điền]
- **8.2 Ngân sách được duyệt:** [điền: số tiền, nguồn ngân sách, người duyệt]
- **8.3 Nhân sự, hạ tầng, công cụ được cấp:** [điền]

## 9. Vai trò và trách nhiệm của key-person

| Vai trò | Họ tên | Trách nhiệm | Quyền hạn |
|---|---|---|---|
| Sponsor | [điền] | [điền] | [điền] |
| Trưởng dự án | [điền] | [điền] | [điền] |
| Product Owner | [điền] | [điền] | [điền] |
| Tech Lead | [điền] | [điền] | [điền] |

## 10. Rủi ro và tiêu chí thành công

- **10.1 Rủi ro chính:**

| # | Rủi ro | Khả năng (C/TB/T) | Tác động (C/TB/T) | Biện pháp giảm thiểu | Người theo dõi |
|---|---|---|---|---|---|
| R1 | [điền] | [điền] | [điền] | [điền] | [điền] |

- **10.2 Tiêu chí thành công:** [điền: dự án được coi là thành công khi nào, gắn với MOV ở §2.2]

## 11. Phê duyệt

| Họ tên | Chức vụ | Chữ ký | Ngày |
|---|---|---|---|
| [điền] | Sponsor | | |
| [điền] | Trưởng dự án | | |

## Phụ lục

- **A. Thuật ngữ:** [điền]
- **B. Tài liệu tham khảo:** [điền: BRD, Feasibility Summary, biên bản họp…]
- **C. Lịch sử thay đổi:**

| Phiên bản | Ngày | Người sửa | Nội dung |
|---|---|---|---|
| 1.0 | DD/MM/YYYY | [điền] | Bản đầu tiên |
