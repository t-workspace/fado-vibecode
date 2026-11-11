---
title: PROJECT CHARTER — Nghỉ phép phòng Marketing
version: 1.0
status: Approved
source_proposal: "PROPOSAL.md v1.0 — Verified 11/11/2026 bởi Lê Minh Quân"
created: 2026-11-11
updated: 2026-11-13
standard: FDVC-S03
---

# PROJECT CHARTER — Nghỉ phép phòng Marketing

> Trưởng dự án: Nguyễn Thu Hà | Sponsor: Nguyễn Thu Hà (người yêu cầu kiêm Sponsor) | Trạng thái: Approved

## 1. Vấn đề, hậu quả và cơ hội khắc phục của tổ chức thụ hưởng
| ID | Vấn đề | Hậu quả | Cơ hội khắc phục |
|---|---|---|---|
| PP-01 | Đơn nghỉ qua Zalo bị trôi | 3 giờ đối chiếu mỗi tháng | Đơn trên hệ thống, thông báo tự động |
| PP-02 | Ngày phép tính tay | 2–3 lần sai mỗi tháng | Hệ thống tự tính, chặn vượt |

## 2. Mục tiêu của dự án
| ID | Mục tiêu | MOV | Thời điểm đo | Giải quyết |
|---|---|---|---|---|
| BO-01 | Không còn đối chiếu tay | 3 giờ → dưới 15 phút mỗi tháng | 1 tháng sau khi dùng | PP-01 |
| BO-02 | Số ngày phép luôn đúng | 2–3 lần → 0 lần sai mỗi tháng | 1 tháng sau khi dùng | PP-02 |

## 3. Yêu cầu đối với sản phẩm của dự án
| Trong phạm vi | Ngoài phạm vi |
|---|---|
| REQ-01 gửi đơn; REQ-02 duyệt; REQ-03 ngày phép; REQ-04 xuất Excel; REQ-05 dùng trên điện thoại, Fado SSO | Duyệt nhiều cấp; tính lương; nghỉ nửa ngày |

## 4. Phương pháp giải quyết yêu cầu
Web app nội bộ theo chuẩn công ty; phát triển lặp, nghiệm thu theo acceptance criteria; 95% làm được bằng vibecode, Technical Supporter rà công thức ngày phép. Khả thi: năm khía cạnh Đạt — Triển khai được.

## 5. Giả định và phụ thuộc của phương pháp
| ID | Nội dung | Loại | Rủi ro nếu sai | Biện pháp |
|---|---|---|---|---|
| A-01 | Mỗi nhân viên một trưởng phòng duyệt | Giả định | Đơn không có người duyệt | Kiểm lại khi seed dữ liệu |
| DP-01 | Trưởng phòng trả lời Q-01 số ngày phép tiêu chuẩn trước khi làm FR-003 | Phụ thuộc | Tính sai số dư | Hỏi HR |

## 6. Các chuyển giao và mốc chuyển giao
| ID | Chuyển giao | Tiêu chí nghiệm thu |
|---|---|---|
| DL-01 | Charter, BRD | Phê duyệt |
| DL-02 | Phase 1: FR-001 → FR-004 | Mọi AC đạt; thử với 2 nhân viên và trưởng phòng |

| Mốc | Ngày dự kiến | Điều kiện |
|---|---|---|
| M1 Thống nhất | 13/11/2026 | Charter, BRD Approved |
| M3 Phát hành Phase 1 | 01/12/2026 | UAT đạt |

## 7. Lợi ích từ các chuyển giao
DL-02 tiết kiệm khoảng 3 giờ mỗi tháng của trưởng phòng (BO-01) và hết sai số ngày phép (BO-02). Thu hồi vốn [Chưa xác nhận — thiếu đơn giá].

## 8. Nguồn lực và nơi cấp nguồn lực
Trưởng phòng vibecode khoảng 8 buổi; Technical Supporter rà 1 buổi; hạ tầng chuẩn công ty.

## 9. Vai trò và trách nhiệm của stakeholders
| Vai trò | Họ tên | Nhiệm vụ | Quyền hạn |
|---|---|---|---|
| Trưởng dự án, Product Owner, Sponsor | Nguyễn Thu Hà | Nghiệp vụ, vibecode, nghiệm thu | Quyết định nghiệp vụ, phạm vi |
| Technical Supporter | Lê Minh Quân | Thẩm định, rà kỹ thuật | Quyết định kỹ thuật, phát hành |

## Phê duyệt
| Họ tên | Vai trò | Chữ ký | Ngày |
|---|---|---|---|
| Nguyễn Thu Hà | Sponsor, Trưởng dự án | (đã ký) | 13/11/2026 |
| Lê Minh Quân | Technical Supporter | (đã ký) | 13/11/2026 |

| Phiên bản | Ngày | Người sửa | Nội dung |
|---|---|---|---|
| 1.0 | 13/11/2026 | Nguyễn Thu Hà | Phê duyệt |
