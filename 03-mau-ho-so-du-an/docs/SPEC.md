---
project: "[Tên dự án]"
doc: SPEC
version: "0.1"
status: "[Nháp / Chờ duyệt / Đã duyệt]"
owner: "[Chủ dự án — email]"
author: "[Người soạn hoặc AI]"
created: "[YYYY-MM-DD]"
updated: "[YYYY-MM-DD]"
language: "[vi]"
ui_languages: "[vi / en / vi, en]"
domain: "[Ngành, ví dụ bán lẻ, nhân sự, logistics, giáo dục]"
users_scope: "[Nội bộ / Cá nhân / Khách hàng bên ngoài]"
template: "VC-T03 v1.0 — Thuan, 2026-11-05"
---

# SPEC — [Tên dự án] (Product Specification)

> Gợi ý: tài liệu viết cho chủ dự án và AI cùng đọc. Dùng ngôn ngữ nghiệp vụ, không cần thuật ngữ kỹ thuật. Chủ dự án là người duyệt cuối cùng. Dự án cá nhân chỉ cần mục 1, 3, 4, 6.

## 1. Tóm tắt dự án (Project Summary)

- **Mục tiêu một câu:** [Ví dụ: Trang để nhân viên đăng ký nghỉ phép và quản lý duyệt.]
- **Loại sản phẩm:** [Web / PWA / Tool / Skill]
- **Giá trị mang lại:** [Tiết kiệm gì, giảm sai sót gì, ai được lợi]

## 2. Bối cảnh và vấn đề (Context & Problem)

- **Quy trình hiện tại:** [Ai làm bước nào, dùng công cụ gì]
- **Vấn đề:** [Mất bao lâu, sai ở đâu, ảnh hưởng gì. Kèm số liệu nếu có]
- **Vì sao làm bây giờ:** [Lý do kinh doanh, mốc thời gian]

## 3. Người dùng và vai trò (Users & Roles)

| Vai trò | Số lượng | Việc chính | Thấy dữ liệu của ai | Thiết bị chính |
|---|---|---|---|---|
| [Nhân viên] | [20] | [Gửi đề nghị, xem trạng thái] | [Chỉ của mình] | [Điện thoại] |
| [Quản lý] | [3] | [Duyệt, từ chối, xem báo cáo] | [Của cả đội] | [Máy tính] |

## 4. Loại hệ thống và phạm vi (Classification & Scope)

- **Loại hệ thống:** [Ví dụ: Quy trình phê duyệt. Có thể kết hợp nhiều loại]
- **Trong phạm vi giai đoạn 1** (tối đa 5 chức năng P0): [F-01, F-02, …]
- **Giai đoạn sau:** [Chức năng P1, P2]
- **Ngoài phạm vi:** [Những gì sẽ không làm]
- **Hạn chế chấp nhận ở giai đoạn 1:** [Ví dụ: không chạy khi mất mạng, không đồng bộ với hệ thống X]

## 5. Tình huống sử dụng (Use Cases)

| Mã | Ai | Làm gì | Kết quả |
|---|---|---|---|
| UC-01 | [Nhân viên] | [Tạo đề nghị nghỉ phép, chọn ngày, ghi lý do, gửi] | [Đề nghị ở trạng thái Chờ duyệt, quản lý nhận thông báo] |
| UC-02 | [Quản lý] | [Mở đề nghị, duyệt hoặc từ chối kèm lý do] | [Nhân viên thấy kết quả và lý do] |

## 6. Chức năng (Functional Requirements)

| Mã | Chức năng | Vai trò | Mô tả ngắn | Ưu tiên | Tiêu chí nghiệm thu |
|---|---|---|---|---|---|
| F-01 | [Tạo đề nghị] | [Nhân viên] | [Nhập ngày, loại nghỉ, lý do] | P0 | [Không gửi được khi thiếu ngày; gửi xong thấy trạng thái Chờ duyệt] |
| F-02 | [Duyệt đề nghị] | [Quản lý] | [Duyệt, từ chối kèm lý do] | P0 | [Chỉ quản lý của nhân viên đó mới duyệt được] |

> Gợi ý: P0 bắt buộc của giai đoạn, P1 nên có, P2 để sau được. Báo cáo, xuất file, thông báo cũng ghi thành chức năng riêng.

## 7. Quy tắc nghiệp vụ (Business Rules)

**Trạng thái và chuyển trạng thái**

| Đối tượng | Trạng thái | Chuyển từ → sang | Ai được chuyển | Điều kiện |
|---|---|---|---|---|
| [Đề nghị] | [Nháp, Chờ duyệt, Đã duyệt, Từ chối] | [Chờ duyệt → Đã duyệt] | [Quản lý] | [Còn đủ ngày phép] |

**Công thức và ràng buộc**

| Mã | Quy tắc | Ví dụ số cụ thể |
|---|---|---|
| BR-01 | [Đơn trên 10 triệu đồng phải có quản lý duyệt] | [Đơn 12.000.000đ → bắt buộc duyệt; đơn 9.500.000đ → tự duyệt] |
| BR-02 | [Mỗi năm có 12 ngày phép, không chuyển sang năm sau] | [Đã nghỉ 10 ngày → chỉ đăng ký thêm tối đa 2 ngày] |

**Ngoại lệ thường gặp:** [Ví dụ: quản lý vắng thì ai duyệt thay]

## 8. Dữ liệu (Data)

| Đối tượng | Trường thông tin | Bắt buộc | Ví dụ |
|---|---|---|---|
| [Đề nghị nghỉ phép] | [Người gửi, từ ngày, đến ngày, loại nghỉ, lý do, trạng thái, người duyệt] | [Từ ngày, đến ngày, loại nghỉ] | [Nguyễn A, 10/11 → 12/11, phép năm, việc gia đình] |

- **Dữ liệu cũ cần chuyển sang:** [Không / Có: nguồn, khối lượng]
- **Dữ liệu nhạy cảm:** [Không / Có: loại dữ liệu, ai được xem]
- **Lưu hình ảnh, tệp:** [Không lưu / Có: loại tệp, dung lượng tối đa, ai xem, ai xoá]

## 9. Thuật ngữ nghiệp vụ (Domain Glossary)

> Gợi ý: định nghĩa các từ có nghĩa riêng trong ngành hoặc trong công ty, để AI hiểu đúng.

| Thuật ngữ | Định nghĩa trong dự án này |
|---|---|
| [Khách VIP] | [Khách mua trên 50 triệu đồng trong một năm] |

## 10. Yêu cầu chung và ràng buộc (General Requirements & Constraints)

| Mục | Yêu cầu |
|---|---|
| Thiết bị | [Điện thoại và máy tính] |
| Ngôn ngữ giao diện | [Tiếng Việt] |
| Đăng nhập | [Nội bộ Fado SSO / Cá nhân / Nhiều tổ chức / Không cần] |
| Số người dùng cùng lúc | [Dưới 50] |
| Tích hợp hệ thống khác | [Không / Tên hệ thống, dữ liệu, một chiều hay hai chiều] |
| Thông báo | [Không / Email / Telegram / Trong ứng dụng] |
| Báo cáo, xuất file | [Không / Excel / PDF] |
| Thời hạn mong muốn | [YYYY-MM-DD] |
| Quy định cần tuân thủ | [Ví dụ: Nghị định 13/2023/NĐ-CP về dữ liệu cá nhân] |

## 11. Chỉ số thành công (Success Metrics)

- [Ví dụ: Thời gian duyệt một đề nghị giảm từ 2 ngày xuống dưới 4 giờ.]
- [Ví dụ: Không còn nhập lại dữ liệu vào Excel.]

## 12. Câu hỏi mở và giả định (Open Questions & Assumptions)

| Mã | Nội dung | Loại | Ai trả lời | Giả định mặc định nếu chưa trả lời |
|---|---|---|---|---|
| Q-01 | [Quản lý vắng thì ai duyệt thay?] | Câu hỏi | [Chủ dự án] | [Giám đốc bộ phận duyệt thay] |

## Lịch sử thay đổi

| Phiên bản | Ngày | Người sửa | Thay đổi |
|---|---|---|---|
| 0.1 | [YYYY-MM-DD] | [Tên] | Bản nháp đầu tiên |
