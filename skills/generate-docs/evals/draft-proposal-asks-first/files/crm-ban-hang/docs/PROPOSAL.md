---
title: PROPOSAL — CRM đội bán hàng
version: 0.2
status: Draft — chờ thẩm định
scale: M
feasibility: 75% · Xanh
requester: Trần Văn Bình — binh.tv@fado.vn
verifier: "[Chưa xác nhận]"
created: 2026-11-09
updated: 2026-11-10
standard: FDVC-S02
---

# PROPOSAL — CRM đội bán hàng

## Tóm tắt đề xuất
| Mục | Nội dung |
|---|---|
| Vấn đề chính | Khách hàng lưu trên Google Sheets, hay bị ghi đè; không biết khách nào do ai chăm sóc |
| Đề xuất | Hệ thống quản lý khách hàng cho 25 nhân viên sales, phân quyền theo nhóm |
| Phạm vi Phase 1 | REQ-01 → REQ-05 |
| Kết luận khả thi | Triển khai được — 75% làm được bằng vibecode; điều kiện: Supporter rà phân quyền và chuyển dữ liệu cũ |
| Cần quyết định | Q-01 quy trình bán hàng (pipeline) có cần không; Q-02 khách chuyển giao thế nào khi nhân viên nghỉ |

## 1. Yêu cầu và phương án khả thi

### 1.2 Danh sách yêu cầu
| ID | Yêu cầu | Hậu quả nếu không đáp ứng | Loại | Nguồn | Ưu tiên | Giải quyết |
|---|---|---|---|---|---|---|
| REQ-01 | Nhân viên lưu và cập nhật hồ sơ khách hàng của mình | Tiếp tục ghi đè dữ liệu | Chức năng | Trưởng nhóm | P0 | PP-01 |
| REQ-02 | Ghi lại mỗi lần gọi điện / gặp khách | Không biết lần liên hệ cuối | Chức năng | Trưởng nhóm | P0 | PP-02 |
| REQ-03 | Nhắc lịch gọi lại | Bỏ sót khách | Chức năng | Trưởng nhóm | P0 | PP-02 |
| REQ-04 | Nhân viên thấy khách của mình, trưởng nhóm thấy của nhóm, giám đốc thấy toàn bộ | Lộ dữ liệu giữa các nhóm | Chức năng | Giám đốc kinh doanh | P0 | PP-01 |
| REQ-05 | Chuyển khoảng 3.000 khách từ Google Sheets | Phải nhập lại tay | Chức năng | Trưởng nhóm | P0 | PP-01 |

## 2. Yêu cầu được lập tài liệu theo phiên bản

### 2.4 Lịch sử phiên bản
| Phiên bản | Ngày | Người sửa | Thay đổi | Yêu cầu bị ảnh hưởng |
|---|---|---|---|---|
| 0.1 | 09/11/2026 | handle-requirements | Bản Draft đầu tiên | REQ-01 → REQ-05 |
| 0.2 | 10/11/2026 | handle-requirements | Thêm hậu quả và phương án chuyển dữ liệu | REQ-05 |

## 4. Thẩm định và xác nhận
| Họ tên | Vai trò | Kết luận | Ngày |
|---|---|---|---|
| [Chưa xác nhận] | Technical Supporter | | |
| Trần Văn Bình | Người yêu cầu | Đồng ý | 10/11/2026 |
