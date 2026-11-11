---
title: Project Charter — Tôn chỉ dự án (mẫu)
doc_id: FDVC-S03
audience: Sponsor, Trưởng dự án, Product Owner, Technical Supporter, Business Analyst
author: Thuan
version: 2.0
created: 2026-11-10
updated: 2026-11-11
status: Released
language: vi
related: [FDVC-S01 Requirements Engineering, FDVC-S02 Proposal, FDVC-S04 BRD, FDVC-S05 Traceability, FDVC-S03-EX Project Charter Example, FDVC-D01 Delivery Workflow]
---

<!--
CÁCH DÙNG MẪU NÀY

Project Charter (tôn chỉ dự án) xác định một cách cơ bản trách nhiệm và quyền hạn của dự án và các
bên liên quan. Charter do các key-person cùng lập, làm tiên đề cho mọi hành động phối hợp: mọi vấn
đề và giải pháp cụ thể về sau đều bắt nguồn từ đây. Charter thể hiện mối quan hệ giữa vấn đề → mục
tiêu → giải pháp → lợi ích → nguồn lực của dự án.

Vị trí: chặng 2 Agreement (FDVC-S01 §IV.1), sinh cùng BRD bằng skill generate-docs từ PROPOSAL.md
đã Verified (FDVC-S02). Charter giữ mức tổng quát; chi tiết yêu cầu nằm ở BRD, chi tiết kế hoạch
nằm ở BACKLOG. Charter tóm tắt kế hoạch cơ sở (Baseline Project Plan, BPP) ở §6 và §8.

Quy tắc điền:
- Copy vào docs/PROJECT_CHARTER.md của dự án, xoá khối hướng dẫn này.
- Thay mọi [điền: ...]. Tự suy ra gắn [Giả định]; còn thiếu ghi [Chưa xác nhận].
- Dùng lại đúng ID của PROPOSAL: PP-xx (vấn đề), BO-xx (mục tiêu), REQ-xx (yêu cầu).
- Con số (MOV, chi phí, lợi ích) phải đến từ stakeholder hoặc dữ liệu thật, không tự đặt.
- Dự án nhỏ: mỗi mục 1–3 dòng, cả charter khoảng 1–2 trang. Dự án lớn: đủ bảng, theo từng phase.
- Charter có hiệu lực khi phần Phê duyệt có đủ chữ ký Sponsor và Trưởng dự án. Thay đổi về sau đi
  qua cách thay đổi yêu cầu ở PROPOSAL §3.3 và tăng phiên bản charter.
-->

# PROJECT CHARTER: [điền: Tên dự án]

> Phiên bản: 1.0 | Ngày: DD/MM/YYYY | Trưởng dự án: [điền] | Trạng thái: Draft / Approved | Nguồn: PROPOSAL v[điền], BRD v[điền]

## 1. Vấn đề, hậu quả và cơ hội khắc phục của tổ chức thụ hưởng

- **Tổ chức thụ hưởng:** [điền: bộ phận, số người, quy trình và công cụ hiện tại — một câu]

| ID | Vấn đề | Hậu quả (định lượng) | Cơ hội khắc phục |
|---|---|---|---|
| PP-01 | [điền] | [điền: 24 giờ công mỗi tháng; 8 lỗi mỗi tháng] | [điền: số hoá quy trình, tự tổng hợp] |

## 2. Mục tiêu của dự án

<!-- Hướng dẫn: mỗi mục tiêu SMART, đo bằng MOV (Measurable Organizational Value) và chỉ ra vấn đề nó
giải quyết. Đây cũng là tiêu chí thành công của dự án. -->

| ID | Mục tiêu | MOV: hiện tại → mục tiêu | Thời điểm đo | Nguồn số liệu | Giải quyết |
|---|---|---|---|---|---|
| BO-01 | [điền] | [điền] | [điền] | [điền] | PP-01 |

## 3. Yêu cầu đối với sản phẩm của dự án

| Trong phạm vi (in scope) | Ngoài phạm vi (out of scope) |
|---|---|
| [điền: REQ-01, REQ-02 — mô tả ngắn] | [điền] |

- **Yêu cầu chức năng chính:** [điền: các nhóm chức năng, mỗi nhóm một dòng kèm REQ-xx; chi tiết ở BRD §2.3]
- **Yêu cầu chất lượng:** [điền: thiết bị, số người dùng đồng thời, dữ liệu nhạy cảm, thời gian phản hồi — viết đo được; chi tiết ở BRD Phần 4]
- **Ràng buộc:** [điền: công nghệ và hạ tầng chuẩn công ty, pháp lý, thời hạn, ngân sách]

## 4. Phương pháp giải quyết yêu cầu

- **Giải pháp:** [điền: sản phẩm là gì, ai dùng ở đâu, tích hợp với gì — 2–3 câu]
- **Công nghệ:** theo chuẩn công ty (Next.js, PostgreSQL, Fado SSO, Coolify) [điền: điểm khác nếu có]
- **Phương án đã cân nhắc:**

| Yêu cầu | Phương án | Lý do chọn / loại |
|---|---|---|
| [REQ-03] | [A — xuất Excel định kỳ] | [Chọn: đủ cho Phase 1, không phụ thuộc API bên ngoài] |
| [REQ-03] | [B — tích hợp tự động] | [Dời Phase 2: chờ tài liệu API] |

- **Phương pháp triển khai:** [điền: phát triển lặp theo phase; mỗi chức năng làm theo use case và nghiệm thu theo acceptance criteria; NN% làm được bằng vibecode, phần còn lại do …]
- **Đánh giá khả thi** (FDVC-S01 §V, chi tiết ở PROPOSAL §1.4):

| Khía cạnh | Phía tổ chức thụ hưởng | Phía dự án | Đánh giá |
|---|---|---|---|
| Kinh tế | [điền] | [điền] | [Đạt / Có điều kiện / Chưa đạt] |
| Vận hành | [điền] | [điền] | |
| Kỹ thuật | [điền] | [điền: NN% vibecode] | |
| Kế hoạch | [điền] | [điền] | |
| Chính trị – xã hội (gồm pháp lý) | [điền] | [điền] | |
| **Kết luận** | | | **Triển khai được** — điều kiện: [điền] |

## 5. Giả định và phụ thuộc của phương pháp

<!-- Hướng dẫn: điều được coi là đúng khi chọn phương pháp, và điều dự án cần từ bên ngoài. Mỗi dòng
ghi rủi ro nếu giả định sai hoặc phụ thuộc không đến đúng hạn, kèm biện pháp. Đây là danh mục rủi
ro chính của dự án. -->

| ID | Giả định / phụ thuộc | Loại | Rủi ro nếu sai hoặc trễ | Biện pháp | Người theo dõi |
|---|---|---|---|---|---|
| A-01 | [điền] | Giả định | [điền] | [điền] | [điền] |
| DP-01 | [điền: cấp SSO client bản thật trước ngày …] | Phụ thuộc | [điền] | [điền] | [điền] |

## 6. Các chuyển giao và mốc chuyển giao

| ID | Chuyển giao (deliverable) | Mô tả | Người nhận | Tiêu chí nghiệm thu |
|---|---|---|---|---|
| DL-01 | Bộ tài liệu thống nhất | PROJECT_CHARTER, BRD đã phê duyệt | Sponsor, Product Owner | Hai bên ký phê duyệt |
| DL-02 | [điền: Phase 1 — các chức năng …] | [điền: FR-001…FR-005] | [điền] | [điền: mọi AC của FR P0 đạt; UAT đạt với từng vai trò] |

| Mốc (milestone) | Chuyển giao | Ngày dự kiến | Điều kiện qua mốc |
|---|---|---|---|
| M1 Thống nhất | DL-01 | DD/MM/YYYY | Charter và BRD Approved |
| M2 Thiết kế | SYSTEM_DESIGN, STYLE_DESIGN, BACKLOG | DD/MM/YYYY | Technical Supporter xác nhận |
| M3 Phát hành Phase 1 | DL-02 | DD/MM/YYYY | UAT đạt, không còn lỗi mức Cao |
| M4 Đo kết quả | Báo cáo MOV | DD/MM/YYYY | Có số liệu BO-xx |

## 7. Lợi ích từ các chuyển giao

| Chuyển giao | Lợi ích | Định lượng | Mục tiêu | Ghi nhận khi |
|---|---|---|---|---|
| DL-02 | [điền: HR không còn nhập tay] | [điền: tiết kiệm 22 giờ công/tháng] | BO-01 | [điền: 2 tháng sau go-live] |

- **Chi phí – lợi ích:** chi phí xây dựng [điền]; lợi ích ròng [điền]/tháng; thu hồi vốn [N tháng — Nhanh / Trung bình / Chậm] hoặc [Chưa xác nhận — thiếu đơn giá] (FDVC-S01 §V.5).

## 8. Nguồn lực và nơi cấp nguồn lực

| Nguồn lực | Chi tiết | Khối lượng / chi phí | Nơi cấp | Người duyệt |
|---|---|---|---|---|
| Nhân sự | [điền: Product Owner, người thử mỗi vai trò, Technical Supporter] | [điền: giờ/tuần] | [điền: bộ phận] | [điền] |
| Hạ tầng | Coolify, PostgreSQL, RustFS, Fado SSO | [điền] | Hạ tầng công ty | [điền] |
| Công cụ, dịch vụ | [điền: AI tool, bản quyền] | [điền] | [điền] | [điền] |
| Ngân sách | [điền: gồm dự phòng 10–20%] | [điền] | [điền: nguồn ngân sách] | [điền] |

## 9. Vai trò và trách nhiệm của stakeholders

| Vai trò | Họ tên | Nhiệm vụ | Quyền hạn |
|---|---|---|---|
| Sponsor | [điền] | Cấp nguồn lực, gỡ vướng liên bộ phận | Phê duyệt charter, phạm vi, ngân sách; nghiệm thu cuối |
| Trưởng dự án | [điền] | Xem bên dưới | Xem bên dưới |
| Product Owner (người yêu cầu) | [điền] | Cung cấp nghiệp vụ, ưu tiên backlog, thử và nghiệm thu từng chức năng | Quyết định nghiệp vụ: làm gì, cho ai, quy tắc nào |
| Technical Supporter | [điền] | Thẩm định PROPOSAL, rà thiết kế và bảo mật, hỗ trợ hạng mục khó | Quyết định kỹ thuật, bảo mật, dữ liệu thật, phát hành |
| Người dùng chính | [điền: đại diện mỗi vai trò] | Tham gia thử, UAT, phản hồi | Xác nhận chức năng đúng nghiệp vụ |

**Trưởng dự án — [điền: họ tên]:**
- **Nhiệm vụ:** lập và giữ kế hoạch theo §6; điều phối các bên; theo dõi tiến độ, rủi ro (§5) và chất lượng; kiểm soát thay đổi yêu cầu theo PROPOSAL §3.3; báo cáo Sponsor tại mỗi mốc.
- **Quyền hạn:** phân công công việc trong dự án; duyệt thay đổi loại Nhỏ và Vừa; đề xuất thay đổi phạm vi, mốc, nguồn lực lên Sponsor; tạm dừng một chuyển giao khi chưa đạt tiêu chí nghiệm thu.

## Phê duyệt

| Họ tên | Vai trò | Chữ ký | Ngày |
|---|---|---|---|
| [điền] | Sponsor | | |
| [điền] | Trưởng dự án | | |
| [điền] | Technical Supporter | | |

| Phiên bản | Ngày | Người sửa | Nội dung |
|---|---|---|---|
| 1.0 | DD/MM/YYYY | [điền] | Bản đầu tiên, sinh từ PROPOSAL v1.0 |
