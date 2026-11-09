---
title: BRD — Nghỉ phép Marketing
version: 1.0
status: Baseline
scale: S
feasibility: Xanh
requester: Phạm Thu Trang — trang.pham@fanaro.vn
created: 2026-11-01
updated: 2026-11-05
---

# BRD — Nghỉ phép Marketing

## 1. Thông tin chung
- **Người yêu cầu:** Phạm Thu Trang — trang.pham@fanaro.vn (Trưởng phòng Marketing)
- **Người duyệt:** Phạm Thu Trang; Nguyễn Minh Thuan (Technical Supporter)
- **Quy mô:** S — 4 chức năng, 2 vai trò
- **Mức khả thi vibecode:** Xanh

## 2. Tổng quan
### 2.1 Mục tiêu
Phòng 12 người đang xin nghỉ qua Zalo và ghi Excel nên cuối tháng hay sót. Cần một trang để gửi đơn, duyệt đơn và xem ngày phép còn lại.

### 2.2 Chỉ số thành công
| Chỉ số | Hiện tại | Mục tiêu |
|---|---|---|
| Đơn bị sót khi tổng hợp tháng | 2–3 đơn | 0 |

### 2.3 Người dùng
| Nhóm người dùng | Số lượng | Việc chính |
|---|---|---|
| Nhân viên | 11 | Gửi đơn, xem ngày phép còn lại |
| Trưởng phòng | 1 | Duyệt, từ chối đơn |

### 2.4 Hồ sơ dự án
- **Phạm vi sử dụng:** Nội bộ
- **Loại sản phẩm:** Web

### 2.5 Phạm vi
- **Trong phạm vi:** gửi đơn, duyệt đơn, xem ngày phép còn lại, xuất Excel tháng
- **Ngoài phạm vi:** tính lương, chấm công, các phòng ban khác

## 3. Quy trình hiện tại & vấn đề
Nhân viên nhắn Zalo cho trưởng phòng, trưởng phòng ghi vào Excel; cuối tháng gửi nhân sự, hay sót đơn.

## 4. Yêu cầu chức năng
### 4.1 Danh sách chức năng
| ID | Chức năng | Mô tả | Ưu tiên | Phase |
|---|---|---|---|---|
| F-01 | Gửi đơn nghỉ | Nhân viên chọn ngày, loại nghỉ, lý do → đơn "Chờ duyệt" | P0 | 1 |
| F-02 | Duyệt đơn | Trưởng phòng Duyệt hoặc Từ chối kèm lý do | P0 | 1 |
| F-03 | Xem ngày phép còn lại | Nhân viên xem số ngày đã nghỉ và còn lại trong năm | P0 | 1 |
| F-04 | Xuất Excel tháng | Trưởng phòng xuất danh sách nghỉ theo tháng | P1 | 1 |

**Acceptance criteria:**
- **F-01:** Khi gửi đơn trùng ngày với đơn đã duyệt, hệ thống báo lỗi và không cho gửi.
- **F-02:** Khi từ chối, bắt buộc nhập lý do; nhân viên thấy lý do trong đơn của mình.
- **F-03:** Số ngày còn lại = 12 [Giả định] − tổng ngày của đơn đã duyệt trong năm.

### 4.3 Phân quyền
| Chức năng / hành động | Nhân viên | Trưởng phòng |
|---|---|---|
| F-01 Gửi đơn | ✅ | ✅ |
| F-02 Duyệt đơn | ❌ | ✅ |
| F-03 Xem ngày phép | ✅ (của mình) | ✅ (cả phòng) |
| F-04 Xuất Excel | ❌ | ✅ |

### 4.4 Quy tắc nghiệp vụ
| ID | Quy tắc | Ví dụ | Áp dụng cho |
|---|---|---|---|
| BR-01 | Không gửi đơn nghỉ quá số ngày còn lại | Còn 2 ngày, xin 3 ngày → báo lỗi | F-01 |

## 5. Ba quyết định nền tảng
| Quyết định | Lựa chọn |
|---|---|
| Lưu dữ liệu | Có |
| Đăng nhập | Fado SSO |
| Lưu ảnh, tệp | Không |

## 6. Yêu cầu phi chức năng
### 6.0 Tóm tắt
| Hạng mục | Yêu cầu |
|---|---|
| Thiết bị | Điện thoại và máy tính |
| Người dùng đồng thời | Dưới 20 |
| Dữ liệu nhạy cảm | Không |
| Tích hợp | Không có |

## 7. Ước lượng, rủi ro, giả định
### 7.1 Ước lượng sơ bộ
2–3 buổi vibecode. Đây là ước tính sơ bộ.

### 7.3 Giả định & phụ thuộc
- Mỗi nhân viên có 12 ngày phép một năm [Giả định].

## 8. Câu hỏi còn mở
| ID | Câu hỏi | Liên quan | Ai trả lời | Ảnh hưởng nếu chưa rõ |
|---|---|---|---|---|
| Q-01 | Ngày phép năm cũ có được chuyển sang năm sau không? | F-03 | Phạm Thu Trang | Mặc định không chuyển |

## 10. Lịch sử phiên bản
| Version | Ngày | Người sửa | Thay đổi |
|---|---|---|---|
| 0.1 | 2026-11-01 | brd-analyst | Bản Draft đầu tiên |
| 1.0 | 2026-11-05 | Nguyễn Minh Thuan | Baseline — duyệt bởi Phạm Thu Trang và Nguyễn Minh Thuan |
