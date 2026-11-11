---
title: Project Charter — Ví dụ đã điền (Ứng dụng quản lý nghỉ phép)
doc_id: FDVC-S03-EX
audience: Sponsor, Trưởng dự án, Product Owner, Technical Supporter, Business Analyst
author: Thuan
version: 2.0
created: 2026-11-10
updated: 2026-11-11
status: Released
language: vi
related: [FDVC-S03 Project Charter, FDVC-S02 Proposal, FDVC-S01 Requirements Engineering]
---

> **Đây là tài liệu ví dụ.** Dự án, tên người, số liệu và chi phí đều là **giả lập** để minh hoạ cách điền mẫu [PROJECT_CHARTER.md](../PROJECT_CHARTER.md) (FDVC-S03). Không dùng số liệu này cho dự án thật.

# PROJECT CHARTER: Ứng dụng quản lý nghỉ phép nội bộ (Nghỉ Phép)

> Phiên bản: 1.0 | Ngày: 12/11/2026 | Trưởng dự án: Lê Minh Quân | Trạng thái: Approved | Nguồn: PROPOSAL v1.0, BRD v1.0

## 1. Vấn đề, hậu quả và cơ hội khắc phục của tổ chức thụ hưởng

- **Tổ chức thụ hưởng:** công ty khoảng 150 nhân viên, 6 phòng ban. Nhân viên xin nghỉ qua Zalo hoặc email; quản lý đồng ý qua tin nhắn; phòng Nhân sự (HR) nhập lại vào một file Excel chung để theo dõi phép và tính lương.

| ID | Vấn đề | Hậu quả (định lượng) | Cơ hội khắc phục |
|---|---|---|---|
| PP-01 | HR đối chiếu tay tin nhắn, email với Excel | 24 giờ công mỗi tháng | Đơn nhập một lần, hệ thống tự tổng hợp |
| PP-02 | Số ngày phép bị trừ sai, quên trừ, trùng đơn | 8 lỗi mỗi tháng, phát hiện khi nhân viên khiếu nại | Hệ thống tự tính và trừ khi duyệt |
| PP-03 | Tin nhắn xin nghỉ bị trôi | Duyệt trung bình 2,5 ngày | Quản lý nhận thông báo, duyệt trên điện thoại |
| PP-04 | Nhân viên không tự xem được số ngày còn lại | Phải hỏi HR; khó chứng minh tuân thủ chế độ nghỉ hằng năm (Bộ luật Lao động 2019) | Nhân viên tự xem lịch sử và số dư |

## 2. Mục tiêu của dự án

| ID | Mục tiêu | MOV: hiện tại → mục tiêu | Thời điểm đo | Nguồn số liệu | Giải quyết |
|---|---|---|---|---|---|
| BO-01 | Giảm giờ HR tổng hợp phép | 24 giờ → ≤ 2 giờ mỗi tháng | 04/03/2027 | Bảng chấm công của HR | PP-01 |
| BO-02 | Rút ngắn thời gian duyệt đơn | 2,5 ngày → ≤ 1 ngày làm việc | 04/03/2027 | Log ứng dụng | PP-03 |
| BO-03 | Giảm lỗi số ngày phép | 8 → ≤ 1 lỗi mỗi tháng | 04/03/2027 | Sổ khiếu nại của HR | PP-02 |
| BO-04 | Đưa đơn nghỉ lên ứng dụng | 0% → ≥ 90% số đơn | 04/03/2027 | Log ứng dụng so với bảng công | PP-04 |

Dự án thành công khi go-live đúng hạn, không vượt ngân sách, và đạt ít nhất 3/4 mục tiêu, bắt buộc đạt BO-03.

## 3. Yêu cầu đối với sản phẩm của dự án

| Trong phạm vi (Phase 1) | Ngoài phạm vi |
|---|---|
| REQ-01 Tạo, sửa, huỷ đơn nghỉ (phép năm, nghỉ ốm, không lương, việc riêng có lương) | Tính lương, kết nối phần mềm kế toán |
| REQ-02 Duyệt / từ chối một cấp bởi quản lý trực tiếp | Duyệt nhiều cấp, uỷ quyền duyệt |
| REQ-03 Tự tính và trừ số ngày phép | Chấm công bằng máy vân tay, GPS |
| REQ-04 Nhân viên xem lịch sử đơn và số dư phép | Thông báo qua Zalo |
| REQ-05 HR khai báo quỹ phép, ngày lễ, điều chỉnh có lý do | Tải giấy tờ y tế (dữ liệu sức khoẻ, Phase 2 sau khi pháp chế duyệt) |
| REQ-06 Báo cáo tháng theo phòng ban, xuất Excel | Người dùng ngoài công ty |

- **Yêu cầu chức năng chính:** đơn nghỉ và duyệt (REQ-01, 02), quỹ phép (REQ-03, 05), tra cứu và báo cáo (REQ-04, 06); thông báo email khi có đơn mới và khi đơn được duyệt. Chi tiết ở BRD §2.3.
- **Yêu cầu chất lượng:** danh sách đơn tải dưới 2 giây với 150 người dùng; chỉ nhân viên, quản lý trực tiếp và HR xem được đơn của một người; mọi thay đổi số ngày phép có lịch sử (ai, khi nào, cũ, mới); dùng tốt trên màn hình từ 360px; sao lưu hằng ngày.
- **Ràng buộc:** công nghệ chuẩn công ty (FDVC-D06); không thu thập dữ liệu sức khoẻ ở Phase 1; go-live trước 05/01/2027 để dùng cho quỹ phép 2027; ngân sách Phase 1 tối đa 30 triệu VNĐ.

## 4. Phương pháp giải quyết yêu cầu

- **Giải pháp:** web app nội bộ cài được lên điện thoại (PWA). Nhân viên đăng nhập bằng tài khoản công ty, tạo đơn; quản lý nhận email, duyệt trên app; HR có trang quản trị và báo cáo.
- **Công nghệ:** theo chuẩn công ty: Next.js, Prisma + PostgreSQL (Supabase khi phát triển, PostgreSQL riêng trên Coolify khi chạy thật), Fado SSO, email qua SMTP công ty.
- **Phương án đã cân nhắc:**

| Yêu cầu | Phương án | Lý do chọn / loại |
|---|---|---|
| Toàn bộ | A. Mua phần mềm HRM dạng SaaS | Loại: khoảng 6 triệu VNĐ/tháng, thừa tính năng, dữ liệu nhân viên nằm ngoài công ty |
| Toàn bộ | B. Google Form + Google Sheet | Loại: không tự trừ phép, phân quyền kém, vẫn phải đối chiếu tay |
| Toàn bộ | C. Vibecode web app nội bộ | **Chọn**: đúng quy trình hiện tại, dữ liệu ở hạ tầng công ty, chi phí thấp |

- **Phương pháp triển khai:** phát triển lặp, vòng 1 tuần, demo cho HR cuối mỗi vòng; mỗi chức năng làm theo use case và nghiệm thu theo acceptance criteria. Khả năng làm được bằng vibecode **85%**; Technical Supporter làm cùng phần đăng nhập SSO, phân quyền và triển khai.
- **Đánh giá khả thi:**

| Khía cạnh | Phía tổ chức thụ hưởng | Phía dự án | Đánh giá |
|---|---|---|---|
| Kinh tế | Tiết kiệm khoảng 9,2 triệu VNĐ mỗi tháng (§7) | Chi phí 25,3 triệu; thu hồi khoảng 2,8 tháng | Đạt |
| Vận hành | Nhân viên đã quen dùng điện thoại; quản lý phải bỏ thói quen duyệt qua Zalo | Hạ tầng chuẩn công ty có sẵn | Có điều kiện: HR chỉ ghi nhận đơn trên app từ 04/01/2027 |
| Kỹ thuật | HR có danh sách nhân viên, quản lý, số dư 2026 | 85% vibecode; SSO và triển khai cần Technical Supporter | Có điều kiện: IT cấp SSO client trước 27/11/2026 |
| Kế hoạch | Cần go-live trước 05/01/2027 | 7 tuần, Product Owner 50% thời gian | Đạt |
| Chính trị – xã hội | Minh bạch số ngày phép cho nhân viên | Dữ liệu nhân sự nội bộ, không thu dữ liệu sức khoẻ ở Phase 1 | Đạt |
| **Kết luận** | | | **Triển khai được** khi hai điều kiện trên được đáp ứng |

## 5. Giả định và phụ thuộc của phương pháp

| ID | Giả định / phụ thuộc | Loại | Rủi ro nếu sai hoặc trễ | Biện pháp | Người theo dõi |
|---|---|---|---|---|---|
| A-01 | Mỗi nhân viên có đúng một quản lý trực tiếp, theo danh sách HR | Giả định | Đơn không có người duyệt | HR rà danh sách trước khi nhập | Product Owner |
| A-02 | Quy định phép 2027 không đổi (12 ngày, cộng thâm niên theo quy chế) | Giả định | Tính sai số dư | Ghi quy định thành business rule có thể cấu hình | Product Owner |
| A-03 | Quản lý mở app ít nhất một lần mỗi ngày làm việc | Giả định | Không đạt BO-02 | Email nhắc mỗi sáng | Sponsor |
| DP-01 | IT cấp client Fado SSO và môi trường Coolify trước 27/11/2026 | Phụ thuộc | Trễ go-live | Đăng ký ngay sau khi ký charter; phát triển bằng tài khoản thử | Trưởng dự án |
| DP-02 | HR cung cấp danh sách nhân viên và số dư phép 2026 trước 20/11/2026 | Phụ thuộc | Số dư sai khi chuyển sang 2027 | HR ký xác nhận số dư; đối chiếu 20 người ở UAT | Product Owner |
| DP-03 | Product Owner dành 50% thời gian vào mùa cao điểm cuối năm | Phụ thuộc | Trễ mốc | Khoá lịch; Technical Supporter làm thay phần kỹ thuật | Sponsor |

## 6. Các chuyển giao và mốc chuyển giao

| ID | Chuyển giao | Mô tả | Người nhận | Tiêu chí nghiệm thu |
|---|---|---|---|---|
| DL-01 | Bộ tài liệu thống nhất | PROJECT_CHARTER, BRD trong `docs/` | Sponsor, Product Owner | Hai bên ký phê duyệt |
| DL-02 | Ứng dụng Nghỉ Phép v1.0 | REQ-01 → REQ-06, chạy trên Coolify, đăng nhập Fado SSO | Toàn bộ nhân viên | Mọi acceptance criteria của chức năng P0 đạt trên điện thoại và máy tính; 3 tài khoản ở 3 vai trò không xem được đơn của người khác |
| DL-03 | Dữ liệu khởi tạo | 150 nhân viên, quan hệ quản lý, số dư 2026 chuyển sang 2027 | HR | Số dư của 20 nhân viên chọn ngẫu nhiên khớp tính tay của HR |
| DL-04 | Hướng dẫn sử dụng | Một trang cho nhân viên, một trang cho quản lý và HR | Toàn bộ nhân viên | HR dùng thử không cần hỏi thêm |

| Mốc | Chuyển giao | Ngày dự kiến | Điều kiện qua mốc |
|---|---|---|---|
| M1 Thống nhất | DL-01 | 13/11/2026 | Charter và BRD Approved |
| M2 Thiết kế | SYSTEM_DESIGN, STYLE_DESIGN, BACKLOG | 20/11/2026 | Technical Supporter xác nhận thiết kế |
| M3 Demo | Tạo đơn, duyệt, trừ phép | 04/12/2026 | HR dùng thử không cần hướng dẫn |
| M4 UAT | DL-02, DL-03 với HR và 1 phòng thí điểm | 18/12/2026 | Đạt tiêu chí nghiệm thu DL-02, DL-03 |
| M5 Go-live | DL-02, DL-04 toàn công ty | 04/01/2027 | Pre-release check không còn lỗi mức Cao |
| M6 Đo kết quả | Báo cáo BO-01 → BO-04 | 04/03/2027 | Có đủ số liệu bốn mục tiêu |

## 7. Lợi ích từ các chuyển giao

| Chuyển giao | Lợi ích | Định lượng mỗi tháng | Mục tiêu | Ghi nhận khi |
|---|---|---|---|---|
| DL-02 | HR không còn đối chiếu tay | 22 giờ × 150.000 VNĐ = 3,3 triệu VNĐ | BO-01 | Từ tháng 02/2027 |
| DL-02 | Nhân viên, quản lý bớt trao đổi qua lại | 15 phút × 150 đơn = 37,5 giờ × 120.000 VNĐ = 4,5 triệu VNĐ | BO-02 | Từ tháng 01/2027 |
| DL-02, DL-03 | Giảm lỗi số ngày phép | 7 lỗi × 200.000 VNĐ = 1,4 triệu VNĐ | BO-03 | Từ tháng 02/2027 |
| DL-02 | Nhân viên chủ động xem phép; công ty có dữ liệu chứng minh tuân thủ | Định tính | BO-04 | Sau go-live |

- **Chi phí – lợi ích:** chi phí xây dựng 25,3 triệu VNĐ; lợi ích ròng 3,3 + 4,5 + 1,4 − 0,3 (vận hành) = 8,9 triệu VNĐ/tháng; thu hồi vốn ≈ 2,8 tháng (**Nhanh**, FDVC-S01 §V.5).

## 8. Nguồn lực và nơi cấp nguồn lực

| Nguồn lực | Chi tiết | Khối lượng / chi phí | Nơi cấp | Người duyệt |
|---|---|---|---|---|
| Nhân sự | Product Owner vibecode 15 ngày công × 800.000; Technical Supporter 6 ngày công × 1.500.000 | 21.000.000 VNĐ | Phòng Nhân sự, nhóm Technical Supporter | Giám đốc Nhân sự |
| Hạ tầng | Coolify, PostgreSQL, SMTP, client Fado SSO | 0 (có sẵn) | Bộ phận IT | Trưởng IT |
| Công cụ | Công cụ AI lập trình 2 tháng × 500.000 | 1.000.000 VNĐ | Phòng Nhân sự | Giám đốc Nhân sự |
| Dự phòng | 15% | 3.300.000 VNĐ | Phòng Nhân sự | Giám đốc Nhân sự |
| **Ngân sách** | **Tổng 25.300.000 VNĐ**, trong hạn mức 30.000.000 VNĐ | | Ngân sách cải tiến quy trình 2026 của phòng Nhân sự | Duyệt 12/11/2026 |

## 9. Vai trò và trách nhiệm của stakeholders

| Vai trò | Họ tên | Nhiệm vụ | Quyền hạn |
|---|---|---|---|
| Sponsor | Trần Thị Hạnh — Giám đốc Nhân sự | Cấp ngân sách, gỡ vướng giữa các phòng ban | Phê duyệt charter, phạm vi, ngân sách; nghiệm thu cuối; dừng dự án |
| Trưởng dự án | Lê Minh Quân — Technical Supporter | Xem bên dưới | Xem bên dưới |
| Product Owner | Phạm Thu Trang — Chuyên viên C&B | Xếp ưu tiên yêu cầu, vibecode chính, chạy UAT cùng HR | Quyết định thứ tự backlog; chấp nhận hoặc từ chối từng chức năng |
| Technical Supporter (kỹ thuật) | Đỗ Văn Khoa — Kỹ sư phần mềm | Rà kiến trúc, bảo mật, mã nguồn; làm cùng SSO, phân quyền, triển khai | Quyết định kỹ thuật; chặn phát hành nếu pre-release check không đạt |
| Người dùng chính | Đại diện HR và một phòng thí điểm | Thử, UAT, phản hồi | Xác nhận chức năng đúng nghiệp vụ |

**Trưởng dự án — Lê Minh Quân:**
- **Nhiệm vụ:** lập và giữ kế hoạch theo §6; điều phối các bên; theo dõi tiến độ và rủi ro §5 hằng tuần; kiểm soát thay đổi yêu cầu theo PROPOSAL §3.3; báo cáo Sponsor tại mỗi mốc.
- **Quyền hạn:** phân công công việc trong dự án; duyệt thay đổi loại Nhỏ và Vừa không ảnh hưởng mốc và ngân sách; đề xuất thay đổi phạm vi lên Sponsor (mọi yêu cầu mới mặc định vào Phase 2); tạm dừng một chuyển giao khi chưa đạt tiêu chí nghiệm thu.

## Phê duyệt

| Họ tên | Vai trò | Chữ ký | Ngày |
|---|---|---|---|
| Trần Thị Hạnh | Sponsor | (đã ký) | 12/11/2026 |
| Lê Minh Quân | Trưởng dự án | (đã ký) | 12/11/2026 |
| Đỗ Văn Khoa | Technical Supporter | (đã ký) | 12/11/2026 |

| Phiên bản | Ngày | Người sửa | Nội dung |
|---|---|---|---|
| 0.1 | 08/11/2026 | Lê Minh Quân | Bản nháp sinh từ PROPOSAL v1.0 |
| 1.0 | 12/11/2026 | Lê Minh Quân | Phê duyệt |
