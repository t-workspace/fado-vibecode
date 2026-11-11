---
title: BRD — CRM Bán hàng
version: 0.2
status: Draft — chờ review
scale: M
feasibility: Vàng
requester: Lê Văn Nam — nam.le@fanaro.vn
created: 2026-11-02
updated: 2026-11-05
---

# BRD — CRM Bán hàng

## 2.4 Hồ sơ dự án
- **Phạm vi sử dụng:** Nội bộ
- **Loại hệ thống:** CRM

## 4.1 Danh sách chức năng
| ID | Chức năng | Mô tả | Ưu tiên | Phase |
|---|---|---|---|---|
| F-01 | Danh sách khách hàng | Nhân viên kinh doanh thêm, sửa khách hàng của mình | P0 | 1 |
| F-02 | Ghi nhận cơ hội | Ghi cơ hội bán hàng, giai đoạn, giá trị dự kiến | P0 | 1 |
| F-03 | Báo cáo doanh số dự kiến | Trưởng phòng xem tổng giá trị theo giai đoạn | P0 | 1 |

## 5. Ba quyết định nền tảng
| Quyết định | Lựa chọn |
|---|---|
| Lưu dữ liệu | Có |
| Đăng nhập | Fado SSO |
| Lưu ảnh, tệp | [Chưa xác nhận] |

## 8. Câu hỏi còn mở
| ID | Câu hỏi | Liên quan | Ai trả lời | Ảnh hưởng nếu chưa rõ |
|---|---|---|---|---|
| Q-01 | Nhân viên có xem được khách của người khác không? | F-01 | Lê Văn Nam | Sai phân quyền |
