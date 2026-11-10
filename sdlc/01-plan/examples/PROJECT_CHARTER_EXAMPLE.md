---
title: Project Charter — Ví dụ đã điền (Ứng dụng quản lý nghỉ phép)
doc_id: FDVC-S02-EX
audience: Product Manager, Business Analyst, Tech Lead, Sponsor, Technical Supporter
author: Thuan
version: 1.0
created: 2026-11-10
updated: 2026-11-10
status: Released
language: vi
related: [FDVC-S02 Project Charter, FDVC-S01 Requirements Engineering]
---

> **Đây là tài liệu ví dụ.** Dự án, tên người, số liệu và chi phí đều là **giả lập** để minh hoạ cách điền mẫu [PROJECT_CHARTER.md](../PROJECT_CHARTER.md) (FDVC-S02). Không dùng số liệu này cho dự án thật.

# PROJECT CHARTER: Ứng dụng quản lý nghỉ phép nội bộ (Nghỉ Phép)

> Phiên bản: 1.0 | Ngày: 12/11/2026 | Tác giả: Lê Minh Quân | Trạng thái: Đã duyệt

## 1. Bối cảnh và hiện trạng

- **1.1 Tổng quan tổ chức / hệ thống hiện tại:** Công ty có khoảng 150 nhân viên ở 6 phòng ban. Nhân viên xin nghỉ bằng cách nhắn Zalo hoặc email cho quản lý trực tiếp; quản lý đồng ý qua tin nhắn; phòng Nhân sự (HR) nhập lại vào một file Excel chung để theo dõi số ngày phép còn lại và tính lương cuối tháng.
- **1.2 Các vấn đề đang gặp phải:**
  - HR mất khoảng **24 giờ mỗi tháng** đối chiếu tin nhắn, email với file Excel.
  - Trung bình **8 lỗi mỗi tháng** về số ngày phép (trừ sai, quên trừ, trùng đơn), phát hiện khi nhân viên khiếu nại.
  - Thời gian từ lúc gửi yêu cầu tới lúc được duyệt trung bình **2,5 ngày**, vì tin nhắn bị trôi.
  - Nhân viên không tự xem được số ngày phép còn lại, phải hỏi HR.
- **1.3 Hậu quả nếu không giải quyết:** sai lệch lương và phép năm kéo dài, nhân viên mất niềm tin vào số liệu HR; khó chứng minh việc tuân thủ chế độ nghỉ hằng năm theo Bộ luật Lao động 2019 khi bị kiểm tra; HR không có thời gian cho việc khác khi công ty tăng nhân sự.
- **1.4 Cơ hội cải tiến:** đưa toàn bộ quy trình lên một web app nội bộ: nhân viên tạo đơn một lần, quản lý duyệt trên điện thoại, hệ thống tự trừ số ngày phép và xuất báo cáo cho HR.

## 2. Mục tiêu của dự án

- **2.1 Mục tiêu tổng quát:** số hoá quy trình xin và duyệt nghỉ phép, để số ngày phép luôn đúng và HR không còn phải nhập tay.
- **2.2 Mục tiêu cụ thể (MOV):**

| # | Chỉ số (MOV) | Hiện tại | Mục tiêu | Thời điểm đo | Nguồn số liệu |
|---|---|---|---|---|---|
| M1 | Giờ HR tổng hợp phép mỗi tháng | 24 giờ | ≤ 2 giờ | 2 tháng sau go-live (04/03/2027) | Bảng chấm công của HR |
| M2 | Thời gian duyệt đơn trung bình | 2,5 ngày | ≤ 1 ngày làm việc | 2 tháng sau go-live | Log ứng dụng |
| M3 | Lỗi số ngày phép mỗi tháng | 8 lỗi | ≤ 1 lỗi | 2 tháng sau go-live | Sổ khiếu nại của HR |
| M4 | Tỷ lệ đơn nghỉ tạo qua ứng dụng | 0% | ≥ 90% | 2 tháng sau go-live | Log ứng dụng so với bảng công |

- **2.3 Phạm vi:**

| Trong phạm vi (Phase 1) | Ngoài phạm vi |
|---|---|
| Tạo, sửa, huỷ đơn nghỉ (phép năm, nghỉ ốm, nghỉ không lương, nghỉ việc riêng có lương) | Tính lương, kết nối phần mềm kế toán |
| Duyệt / từ chối một cấp bởi quản lý trực tiếp | Duyệt nhiều cấp, uỷ quyền duyệt |
| Tự trừ và hiển thị số ngày phép còn lại | Chấm công bằng máy vân tay, GPS |
| Thông báo qua email khi có đơn mới và khi đơn được duyệt | Thông báo qua Zalo |
| Báo cáo tháng cho HR, xuất Excel | Tải lên giấy tờ y tế (dữ liệu sức khoẻ nhạy cảm, để Phase 2 sau khi pháp chế duyệt) |
| Đăng nhập bằng Fado SSO, dùng được trên điện thoại (PWA) | Người dùng ngoài công ty |

## 3. Yêu cầu đối với dự án

- **3.1 Yêu cầu chức năng (FR):**
  - FR-01 Nhân viên tạo đơn nghỉ: loại nghỉ, ngày bắt đầu, ngày kết thúc, nửa ngày hay cả ngày, ghi chú.
  - FR-02 Quản lý xem danh sách đơn chờ duyệt của nhân viên mình, duyệt hoặc từ chối kèm lý do.
  - FR-03 Hệ thống tự tính số ngày nghỉ (bỏ thứ Bảy, Chủ nhật, ngày lễ do HR khai báo) và trừ vào quỹ phép khi đơn được duyệt.
  - FR-04 Nhân viên xem lịch sử đơn và số ngày phép còn lại.
  - FR-05 HR khai báo quỹ phép đầu năm, ngày lễ, điều chỉnh thủ công có ghi lý do.
  - FR-06 HR xem và xuất báo cáo nghỉ theo tháng, theo phòng ban.
- **3.2 Yêu cầu phi chức năng (NFR):**
  - Trang danh sách đơn tải xong dưới 2 giây với 150 người dùng.
  - Chỉ nhân viên, quản lý trực tiếp và HR xem được đơn của một người (phân quyền theo vai trò).
  - Mọi thay đổi số ngày phép được ghi lại (ai, khi nào, giá trị cũ và mới).
  - Dùng tốt trên điện thoại màn hình từ 360px; sao lưu cơ sở dữ liệu hằng ngày.
- **3.3 Ràng buộc:**
  - Công nghệ: theo chuẩn vibecode của công ty (FDVC-D06): Next.js, shadcn/ui, Prisma, PostgreSQL, Fado SSO, triển khai trên Coolify.
  - Pháp lý: tuân thủ quy định về bảo vệ dữ liệu cá nhân; không thu thập dữ liệu sức khoẻ ở Phase 1.
  - Thời gian: go-live trước 05/01/2027 để dùng cho quỹ phép năm 2027.
  - Ngân sách: tối đa 30 triệu VNĐ cho Phase 1.

## 4. Giải pháp của dự án

- **4.1 Tổng quan giải pháp:** một web app nội bộ cài được như ứng dụng trên điện thoại (PWA). Nhân viên đăng nhập bằng tài khoản công ty, tạo đơn; quản lý nhận email, mở app duyệt; HR có trang quản trị và báo cáo.
- **4.2 Kiến trúc / công nghệ đề xuất:** Next.js (giao diện và API trong cùng một ứng dụng), Prisma + PostgreSQL (Supabase lúc phát triển, PostgreSQL riêng trên Coolify ở môi trường thật), Fado SSO cho đăng nhập, email gửi qua SMTP của công ty.
- **4.3 Các phương án đã cân nhắc và lý do chọn:**

| Phương án | Ưu điểm | Nhược điểm | Kết luận |
|---|---|---|---|
| A. Mua phần mềm HRM dạng SaaS | Đầy đủ tính năng, có ngay | Khoảng 6 triệu VNĐ/tháng cho 150 người; thừa tính năng; dữ liệu nhân viên nằm ở bên ngoài | Loại |
| B. Google Form + Google Sheet | Gần như miễn phí, làm trong 1 ngày | Không tự trừ phép, phân quyền kém, vẫn phải đối chiếu tay | Loại |
| C. Vibecode web app nội bộ | Vừa đúng quy trình hiện tại, dữ liệu ở hạ tầng công ty, chi phí thấp | Cần Technical Supporter hỗ trợ SSO và triển khai | **Chọn** |

- **4.4 Phương pháp triển khai:** Agile, vòng lặp 1 tuần, demo cuối mỗi vòng cho HR. Khả năng làm được bằng vibecode ước tính **85%** (FDVC-D02 §5); phần đăng nhập SSO, phân quyền và triển khai do Technical Supporter làm cùng.

## 5. Giả định và phụ thuộc

- **5.1 Giả định:**
  - Mỗi nhân viên có đúng một quản lý trực tiếp, lấy từ danh sách HR cung cấp.
  - Quy định phép của công ty không đổi trong năm 2027 (12 ngày phép năm, cộng thâm niên theo quy chế).
  - Quản lý duyệt đơn trên điện thoại ít nhất một lần mỗi ngày làm việc.
- **5.2 Phụ thuộc:**
  - Bộ phận IT cấp client Fado SSO và một môi trường trên Coolify trước 27/11/2026.
  - HR cung cấp danh sách nhân viên, quản lý và số dư phép 2026 trước 20/11/2026.
  - SMTP công ty cho phép ứng dụng gửi email.

## 6. Chuyển giao và mốc thời gian

- **6.1 Danh sách sản phẩm bàn giao:**

| # | Deliverable | Mô tả | Người nhận |
|---|---|---|---|
| D1 | Bộ tài liệu dự án | BRD, SPEC, DESIGN, BACKLOG trong `docs/` | Sponsor, Product Owner |
| D2 | Ứng dụng Nghỉ Phép v1.0 | Chạy trên Coolify, đăng nhập bằng Fado SSO | Toàn bộ nhân viên |
| D3 | Dữ liệu khởi tạo | 150 nhân viên, quan hệ quản lý, số dư phép 2026 chuyển sang 2027 | HR |
| D4 | Hướng dẫn sử dụng | Một trang cho nhân viên, một trang cho quản lý và HR | Toàn bộ nhân viên |
| D5 | Biên bản nghiệm thu | Kết quả UAT và chữ ký Sponsor | Sponsor |

- **6.2 Các mốc quan trọng:**

| Mốc | Nội dung | Ngày dự kiến | Gate / điều kiện qua mốc |
|---|---|---|---|
| M0 | Charter và Contract được ký | 13/11/2026 | Đủ chữ ký §11 |
| M1 | BRD và SPEC được duyệt | 20/11/2026 | Product Owner xác nhận FR-01 → FR-06 |
| M2 | Demo bản chạy được: tạo đơn, duyệt, trừ phép | 04/12/2026 | HR dùng thử không cần hướng dẫn |
| M3 | UAT với phòng HR và 1 phòng ban thí điểm | 18/12/2026 | Đạt toàn bộ tiêu chí §6.3 |
| M4 | Go-live toàn công ty | 04/01/2027 | Pre-release check đạt (bảo mật, sao lưu) |
| M5 | Đo MOV | 04/03/2027 | Báo cáo M1 → M4 gửi Sponsor |

- **6.3 Tiêu chí nghiệm thu:**
  - 100% kịch bản UAT cho FR-01 → FR-06 chạy đúng trên điện thoại và máy tính.
  - Số dư phép của 20 nhân viên chọn ngẫu nhiên khớp với tính tay của HR.
  - Nhân viên không xem được đơn của người khác (kiểm thử bằng 3 tài khoản ở 3 vai trò).
  - Không còn lỗi mức nghiêm trọng (critical, high) trong pre-release check.

## 7. Lợi ích và kinh phí

- **7.1 Lợi ích:**
  - Định lượng (mỗi tháng):
    - HR tiết kiệm 22 giờ × 150.000 VNĐ = **3,3 triệu VNĐ**.
    - Nhân viên và quản lý tiết kiệm khoảng 15 phút mỗi đơn × 150 đơn = 37,5 giờ × 120.000 VNĐ = **4,5 triệu VNĐ**.
    - Giảm 7 lỗi phép × 200.000 VNĐ chi phí xử lý mỗi lỗi = **1,4 triệu VNĐ**.
  - Định tính: nhân viên chủ động xem số ngày phép, quản lý nắm lịch nghỉ của nhóm, công ty có dữ liệu chứng minh tuân thủ chế độ nghỉ.
- **7.2 Dự toán kinh phí (Phase 1):**

| Hạng mục | Diễn giải | Chi phí (VNĐ) |
|---|---|---|
| Nhân sự | Product Owner vibecode 15 ngày công × 800.000; Technical Supporter 6 ngày công × 1.500.000 | 21.000.000 |
| Hạ tầng | Dùng Coolify và PostgreSQL có sẵn của công ty; chi phí vận hành tính ở §7.3 | 0 |
| Bản quyền / dịch vụ | Công cụ AI lập trình 2 tháng × 500.000 | 1.000.000 |
| Dự phòng (15%) | | 3.300.000 |
| **Tổng** | | **25.300.000** |

- **7.3 Phân tích chi phí - lợi ích:**
  - Chi phí xây dựng: 25,3 triệu VNĐ.
  - Lợi ích ròng mỗi tháng: 3,3 + 4,5 + 1,4 − 0,3 (phân bổ hạ tầng vận hành) = **8,9 triệu VNĐ**.
  - Thời gian thu hồi vốn: 25,3 / 8,9 ≈ **2,8 tháng** (mức Nhanh theo FDVC-S01 §V.4).
  - ROI năm đầu: (8,9 × 12 − 25,3) / 25,3 ≈ **322%**.

## 8. Nguồn cấp nguồn lực

- **8.1 Đơn vị / người tài trợ:** Phòng Nhân sự, Sponsor là Trần Thị Hạnh (Giám đốc Nhân sự).
- **8.2 Ngân sách được duyệt:** 30.000.000 VNĐ từ ngân sách cải tiến quy trình năm 2026 của phòng Nhân sự, Giám đốc Nhân sự duyệt ngày 12/11/2026.
- **8.3 Nhân sự, hạ tầng, công cụ được cấp:**
  - Product Owner dành 50% thời gian từ 13/11/2026 tới 18/12/2026.
  - Technical Supporter hỗ trợ 6 ngày công, chủ yếu ở M1, M3, M4.
  - IT cấp client Fado SSO, môi trường Coolify, tài khoản SMTP.
  - Công cụ AI lập trình cho Product Owner trong 2 tháng.

## 9. Vai trò và trách nhiệm của key-person

| Vai trò | Họ tên | Trách nhiệm | Quyền hạn |
|---|---|---|---|
| Sponsor | Trần Thị Hạnh — Giám đốc Nhân sự | Cấp ngân sách, gỡ vướng giữa các phòng ban, ký nghiệm thu | Duyệt hoặc dừng dự án; duyệt thay đổi phạm vi và ngân sách |
| Trưởng dự án | Lê Minh Quân — Technical Supporter | Lập và theo dõi BPP, điều phối các bên, báo cáo tiến độ hằng tuần, quản lý rủi ro | Phân công công việc; duyệt thay đổi nhỏ không ảnh hưởng mốc và ngân sách |
| Product Owner | Phạm Thu Trang — Chuyên viên C&B | Viết và xếp ưu tiên yêu cầu, vibecode chính, chạy UAT cùng HR | Quyết định thứ tự backlog; chấp nhận hoặc từ chối từng tính năng |
| Tech Lead | Đỗ Văn Khoa — Kỹ sư phần mềm | Review kiến trúc, bảo mật và mã nguồn; hỗ trợ SSO, phân quyền, triển khai | Quyết định kỹ thuật; chặn phát hành nếu pre-release check không đạt |

## 10. Rủi ro và tiêu chí thành công

- **10.1 Rủi ro chính:**

| # | Rủi ro | Khả năng | Tác động | Biện pháp giảm thiểu | Người theo dõi |
|---|---|---|---|---|---|
| R1 | Dữ liệu số dư phép 2026 trong Excel sai, chuyển sang hệ thống mới sai theo | TB | C | HR rà và ký xác nhận số dư trước khi nhập; đối chiếu ngẫu nhiên 20 người ở UAT | Product Owner |
| R2 | Quản lý vẫn duyệt qua Zalo, không dùng app | C | TB | Từ 04/01/2027 HR chỉ ghi nhận đơn có trên app; gửi email nhắc mỗi sáng | Sponsor |
| R3 | IT cấp SSO, Coolify chậm | TB | TB | Đăng ký ngay sau M0; phát triển bằng tài khoản thử, ghép SSO ở vòng cuối | Trưởng dự án |
| R4 | Product Owner bận việc HR cuối năm | TB | C | Khoá 50% thời gian trong lịch; Technical Supporter làm thay phần kỹ thuật khi cần | Sponsor |
| R5 | Phạm vi nở thêm (duyệt nhiều cấp, kết nối lương) | C | TB | Mọi yêu cầu mới vào backlog Phase 2, chỉ Sponsor duyệt thay đổi phạm vi Phase 1 | Trưởng dự án |

*Khả năng / Tác động: C = Cao, TB = Trung bình, T = Thấp.*

- **10.2 Tiêu chí thành công:**
  - Go-live đúng hạn 04/01/2027 và không vượt ngân sách 30 triệu VNĐ.
  - Đạt ít nhất 3/4 chỉ số MOV ở §2.2 tại lần đo ngày 04/03/2027, trong đó bắt buộc đạt M3 (lỗi số ngày phép).

## 11. Phê duyệt

| Họ tên | Chức vụ | Chữ ký | Ngày |
|---|---|---|---|
| Trần Thị Hạnh | Giám đốc Nhân sự — Sponsor | (đã ký) | 12/11/2026 |
| Lê Minh Quân | Technical Supporter — Trưởng dự án | (đã ký) | 12/11/2026 |

## Phụ lục

- **A. Thuật ngữ:**

| Thuật ngữ | Ý nghĩa |
|---|---|
| Quỹ phép | Số ngày phép năm một nhân viên được hưởng trong năm |
| UAT | User Acceptance Testing — người dùng thật kiểm thử trước khi nghiệm thu |
| PWA | Progressive Web App — web app cài lên màn hình điện thoại như ứng dụng |
| MOV | Measurable Organizational Value — giá trị đo được dự án mang lại cho tổ chức |

- **B. Tài liệu tham khảo:** BRD Nghỉ Phép v1.0 (05/11/2026); Feasibility Summary (07/11/2026); quy chế nghỉ phép của công ty; biên bản họp khởi động với phòng Nhân sự (06/11/2026).
- **C. Lịch sử thay đổi:**

| Phiên bản | Ngày | Người sửa | Nội dung |
|---|---|---|---|
| 0.1 | 08/11/2026 | Lê Minh Quân | Bản nháp từ BRD và Feasibility Summary |
| 0.2 | 11/11/2026 | Phạm Thu Trang | Bổ sung MOV có số liệu từ HR, chuyển tải giấy tờ y tế ra ngoài phạm vi |
| 1.0 | 12/11/2026 | Lê Minh Quân | Sponsor duyệt, chốt ngân sách 30 triệu VNĐ |
