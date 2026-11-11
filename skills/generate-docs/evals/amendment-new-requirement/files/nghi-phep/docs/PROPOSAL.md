---
title: PROPOSAL — Nghỉ phép phòng Marketing
version: 1.1
status: Verified
scale: S
feasibility: 95% · Xanh
requester: Nguyễn Thu Hà — ha.nt@fado.vn
verifier: Lê Minh Quân — Technical Supporter, 20/11/2026 (v1.1)
created: 2026-11-08
updated: 2026-11-20
standard: FDVC-S02
---

# PROPOSAL — Nghỉ phép phòng Marketing

## Tóm tắt đề xuất
| Mục | Nội dung |
|---|---|
| Vấn đề chính | Đơn nghỉ gửi qua Zalo bị trôi; trưởng phòng mất khoảng 3 giờ mỗi tháng đối chiếu, 2–3 lần mỗi tháng tính sai số ngày còn lại |
| Đề xuất | Web app nội bộ để nhân viên gửi đơn nghỉ, trưởng phòng duyệt, mỗi người tự xem số ngày phép còn lại |
| Phạm vi Phase 1 | REQ-01 → REQ-06 |
| Kết luận khả thi | Triển khai được — 95% làm được bằng vibecode (🟢 Xanh) |
| Cần quyết định | Q-01 số ngày phép tiêu chuẩn mỗi năm |

## 1. Yêu cầu và phương án khả thi

### 1.1 Bối cảnh và vấn đề
- **Tổ chức thụ hưởng và hiện trạng:** phòng Marketing 12 người. Nhân viên nhắn Zalo xin nghỉ, trưởng phòng đồng ý qua tin nhắn rồi tự ghi vào một file Excel; cuối tháng gửi HR.

| ID | Vấn đề | Hậu quả (kèm số liệu) |
|---|---|---|
| PP-01 | Đơn nghỉ qua Zalo bị trôi, trưởng phòng phải đối chiếu tay | Khoảng 3 giờ mỗi tháng; có tháng sót đơn khi gửi HR |
| PP-02 | Số ngày phép còn lại tính tay trong Excel | 2–3 lần mỗi tháng nhân viên hỏi lại vì số sai |

| ID | Mục tiêu | MOV: hiện tại → mục tiêu | Đo khi nào | Giải quyết |
|---|---|---|---|---|
| BO-01 | Không còn đối chiếu tay đơn nghỉ | 3 giờ → dưới 15 phút mỗi tháng | 1 tháng sau khi dùng | PP-01 |
| BO-02 | Số ngày phép luôn đúng | 2–3 lần → 0 lần sai mỗi tháng | 1 tháng sau khi dùng | PP-02 |

- **Hồ sơ dự án:** Nội bộ · Web dùng được trên điện thoại · Quy trình phê duyệt một cấp · Lưu dữ liệu: Có · Đăng nhập: Fado SSO · Lưu tệp: Không

### 1.2 Danh sách yêu cầu
| ID | Yêu cầu (ai, làm gì, kết quả mong đợi) | Hậu quả nếu không đáp ứng | Loại | Nguồn | Ưu tiên | Giải quyết |
|---|---|---|---|---|---|---|
| REQ-01 | Nhân viên gửi đơn nghỉ (ngày bắt đầu, ngày kết thúc, loại nghỉ: phép năm / không lương, lý do); trưởng phòng nhận thông báo trong ứng dụng | Đơn tiếp tục trôi trong Zalo | Chức năng | Trưởng phòng, 08/11 | P0 | PP-01, BO-01 |
| REQ-02 | Trưởng phòng duyệt hoặc từ chối đơn, từ chối phải ghi lý do; nhân viên thấy kết quả và lý do | Nhân viên không biết đơn đã được duyệt chưa | Chức năng | Trưởng phòng, 08/11 | P0 | PP-01, BO-01 |
| REQ-03 | Nhân viên xem số ngày phép đã nghỉ và còn lại trong năm; không gửi được đơn phép năm vượt số ngày còn lại | Tiếp tục sai 2–3 lần mỗi tháng | Chức năng | Trưởng phòng, 08/11 | P0 | PP-02, BO-02 |
| REQ-04 | Trưởng phòng xuất danh sách đơn đã duyệt theo tháng ra Excel để gửi HR | Vẫn phải tổng hợp tay cuối tháng | Chức năng | Trưởng phòng, 08/11 | P1 | PP-01, BO-01 |
| REQ-05 | Dùng tốt trên điện thoại, đăng nhập bằng tài khoản công ty | Nhân viên đi sự kiện không gửi được đơn | Chất lượng | Trưởng phòng, 08/11 | P0 | BO-01 |
| REQ-06 | Nhân viên xin nghỉ nửa ngày (buổi sáng hoặc buổi chiều); đơn nửa ngày trừ 0,5 ngày phép khi được duyệt | Nhân viên nghỉ nửa ngày vẫn phải xin cả ngày hoặc nhắn Zalo ngoài hệ thống, số ngày còn lại lại sai | Chức năng | Trưởng phòng, 18/11 | P0 | PP-02, BO-02 |

### 1.3 Phương án giải quyết
Mọi yêu cầu mức A, làm trực tiếp; không cần lựa chọn phương án.

### 1.4 Đánh giá khả thi từ hai phía
**Gate pháp lý:** Đạt — quản lý nghỉ phép nội bộ, chỉ xử lý dữ liệu nhân viên trong phòng.

| Khía cạnh | Phía tổ chức thụ hưởng | Phía dự án | Đánh giá |
|---|---|---|---|
| Kinh tế | 3 giờ/tháng → gần 0; hết sai số ngày | 7–10 phiên vibecode; thu hồi vốn [Chưa xác nhận — cần đơn giá] | Đạt |
| Vận hành | 12 người đều có điện thoại, quen dùng web | Hạ tầng chuẩn công ty, Fado SSO | Đạt |
| Kỹ thuật | Không kết nối hệ thống khác | 95% vibecode | Đạt |
| Kế hoạch | Muốn dùng từ đầu tháng 12 | 2–3 tuần | Đạt |
| Chính trị – xã hội | Minh bạch ngày phép cho nhân viên | Dữ liệu nội bộ, không nhạy cảm | Đạt |

| REQ | Phương án | Mức (A–E) | Kết luận | Điều kiện | Phase |
|---|---|---|---|---|---|
| REQ-01 | Làm trực tiếp | A | Khả thi | — | 1 |
| REQ-02 | Làm trực tiếp | A | Khả thi | — | 1 |
| REQ-03 | Làm trực tiếp | B | Khả thi | Trưởng phòng xác nhận số ngày phép tiêu chuẩn (Q-01) | 1 |
| REQ-04 | Làm trực tiếp | A | Khả thi | — | 1 |
| REQ-05 | Theo chuẩn công ty | A | Khả thi | — | 1 |
| REQ-06 | Làm trực tiếp, sửa công thức ngày phép | B | Khả thi | Technical Supporter rà lại công thức REQ-03 | 1 |

### 1.5 Phạm vi, phân phase và ước lượng
| Trong phạm vi Phase 1 | Phase sau | Ngoài phạm vi (đã xác nhận không cần) |
|---|---|---|
| REQ-01 → REQ-06 | Không có | Duyệt nhiều cấp; tính lương |

| Hạng mục | Chi tiết | Phiên | Mức | Vibecode làm được |
|---|---|---|---|---|
| Khởi tạo | Next.js, Fado SSO, database | 1–2 | A | 95% |
| REQ-01 Gửi đơn | Form, thông báo | 1–2 | A | 95% |
| REQ-02 Duyệt đơn | Duyệt / từ chối kèm lý do | 1 | A | 95% |
| REQ-03 Ngày phép | Công thức, chặn vượt | 1 | B | 75% |
| REQ-04 Xuất Excel | Theo tháng | 1 | A | 95% |
| REQ-06 Nghỉ nửa ngày | Chọn buổi, trừ 0,5 ngày | 1 | B | 75% |
| Thử nghiệm & chỉnh sửa | ~40% | 2–3 | A | 95% |
| **Tổng** | | **8–11 phiên ≈ 2–3 tuần** | | **90%** |

- **Phân công:** trưởng phòng cùng AI làm toàn bộ; Technical Supporter rà công thức REQ-03.

## 2. Yêu cầu được lập tài liệu theo phiên bản

### 2.2 Theo dõi yêu cầu
| REQ | Có từ phiên bản | Đổi ở phiên bản | Trạng thái | Đặc tả trong BRD |
|---|---|---|---|---|
| REQ-01 | 0.1 | — | Đã thống nhất | UC-001, FR-001 |
| REQ-02 | 0.1 | — | Đã thống nhất | UC-002, FR-002 |
| REQ-03 | 0.1 | 0.2 | Đã thống nhất | UC-001, FR-003 |
| REQ-04 | 0.1 | — | Đã thống nhất | UC-003, FR-004 |
| REQ-05 | 0.2 | — | Đã thống nhất | NFR-001, NFR-007 |
| REQ-06 | 1.1 | — | Đề xuất | |

### 2.3 Giả định và câu hỏi còn mở
| ID | Nội dung | Loại | Liên quan | Người trả lời / xác nhận | Chặn Phase 1? |
|---|---|---|---|---|---|
| A-01 | Mỗi nhân viên chỉ có một trưởng phòng duyệt | Giả định | REQ-02 | Trưởng phòng | Không |
| Q-01 | Mỗi năm mỗi người có bao nhiêu ngày phép tiêu chuẩn? | Câu hỏi | REQ-03 | Trưởng phòng / HR | Không |

### 2.4 Lịch sử phiên bản
| Phiên bản | Ngày | Người sửa | Thay đổi | Yêu cầu bị ảnh hưởng |
|---|---|---|---|---|
| 0.1 | 08/11/2026 | handle-requirements | Bản Draft đầu tiên | REQ-01 → REQ-04 |
| 0.2 | 10/11/2026 | handle-requirements | Thêm chặn vượt ngày phép, thêm REQ-05 | REQ-03, REQ-05 |
| 1.0 | 11/11/2026 | Lê Minh Quân | Verified | — |
| 1.1 | 20/11/2026 | handle-requirements; Lê Minh Quân thẩm định | Thêm REQ-06 nghỉ nửa ngày (trước đây ngoài phạm vi); tác động: công thức ngày phép của REQ-03 | REQ-06, REQ-03 |

## 3. Quan hệ hợp tác
| Mục | Thống nhất |
|---|---|
| Đầu mối | Nguyễn Thu Hà — trưởng phòng Marketing (người yêu cầu, nghiệm thu, kiêm người duyệt); Lê Minh Quân — Technical Supporter |
| Kênh | Nhóm chat dự án, phản hồi trong 1 ngày làm việc; xem bản chạy thử cuối Phase 1 |
| Thay đổi yêu cầu | Nhỏ: nói trong phiên làm việc. Vừa: ghi CHANGELOG. Lớn: thêm REQ, tăng phiên bản PROPOSAL |
| Chuyển giao, đánh giá | Mỗi chức năng đạt acceptance criteria; Phase 1 thử với 2 nhân viên và trưởng phòng |
| Kiểm thử, báo lỗi | Dữ liệu thử ẩn danh; báo lỗi qua nhóm chat kèm các bước và ảnh |
| Nghiệm thu | Trưởng phòng xác nhận trong BACKLOG; không cần biên bản ký |

## 4. Thẩm định và xác nhận
| Họ tên | Vai trò | Kết luận | Ngày |
|---|---|---|---|
| Lê Minh Quân | Technical Supporter | Verified (v1.1) | 20/11/2026 |
| Nguyễn Thu Hà | Người yêu cầu | Đồng ý | 11/11/2026 |
