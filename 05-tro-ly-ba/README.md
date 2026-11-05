---
title: Trợ lý AI Business Analyst — Hướng dẫn vận hành
doc_id: VC-B01
audience: Technical Supporter, người tích hợp hệ thống (tài liệu nội bộ, không gửi cho user)
author: Thuan
version: 2.0
created: 2026-11-05
updated: 2026-11-05
status: Ban hành
language: vi
related: [VC-B02 BRD-PROMPT, VC-S01 mục 2.3, VC-T03 SPEC]
---

# TRỢ LÝ AI BUSINESS ANALYST

> **Mục đích:** system prompt cho AI đóng vai Business Analyst, trò chuyện với user để thu thập yêu cầu và tạo BRD kèm ước lượng sơ bộ. Đây là **Cách 3** trong quy trình lấy yêu cầu (VC-S01 mục 2.3).
>
> Nội dung prompt nằm ở [BRD-PROMPT.md](BRD-PROMPT.md), giữ nguyên bản v2. File đó **không có khối metadata** để khi nạp làm system prompt không lẫn nội dung thừa; metadata quản lý tại file này.

## 1. Cách dùng

1. Nạp toàn bộ nội dung `BRD-PROMPT.md` làm system prompt của agent.
2. Hệ thống chèn thêm các đầu vào ở mục 2.
3. User trò chuyện với agent; agent hỏi theo nhóm, tổng hợp BRD và hiển thị cho user xác nhận.
4. Khi user xác nhận, agent kết thúc phản hồi bằng chuỗi `[[BRD_READY]]`; ứng dụng bắt chuỗi này để bật nút "Tạo yêu cầu".
5. Supporter rà nhanh BRD theo checklist ở VC-S01 mục 2.3, rồi chuyển thành `SPEC.md` theo mục 3.

## 2. Đầu vào hệ thống phải cung cấp

| Đầu vào | Prompt dùng ở đâu | Trạng thái |
|---|---|---|
| Thông tin người dùng hiện tại (tên, email) | BRD mục 1 "Người yêu cầu": agent lấy từ đây, không hỏi lại user | Hệ thống chèn |
| Ngày hiện tại | BRD mục 1 "Ngày tạo" | Hệ thống chèn |
| `core.md` (đánh giá độ phức tạp) | Mục 0.4: chọn nhóm câu hỏi theo độ phức tạp | **Chưa có trong bộ tài liệu** — [điền: đường dẫn hoặc nội dung]. Có thể dùng thang khả thi ở VC-S01 mục 5 |

## 3. Chuyển BRD sang SPEC.md

| BRD | `SPEC.md` |
|---|---|
| 2.1 Mục tiêu | 1. Tóm tắt dự án |
| 2.2 Chỉ số thành công | 11. Chỉ số thành công |
| 2.3 Đối tượng sử dụng | 3. Người dùng và vai trò |
| 2.4 Phạm vi | 4. Loại hệ thống và phạm vi |
| 3.1–3.3 Quy trình hiện tại, vấn đề, kỳ vọng | 2. Bối cảnh và vấn đề |
| 4.1 Tính năng theo module | 6. Chức năng |
| 4.2 Luồng xử lý chính | 5. Tình huống sử dụng |
| 4.3 Phân quyền | 3. Người dùng và vai trò; `DESIGN.md` mục 6 |
| 4.4 Quy tắc nghiệp vụ | 7. Quy tắc nghiệp vụ |
| 4.5 Dữ liệu đầu vào, đầu ra | 8. Dữ liệu |
| 4.6 Thông báo | 6. Chức năng; 10. Yêu cầu chung |
| 5. Yêu cầu phi chức năng | 10. Yêu cầu chung; `DESIGN.md` mục 8, 10 |
| 6.1–6.2 Ước lượng, rủi ro | Mốc trong `BACKLOG.md`; rủi ro lớn ghi `DECISIONS.md` |
| 6.3 Giả định, 7. Câu hỏi mở | 12. Câu hỏi mở và giả định |

## 4. Lưu ý khi áp dụng

- **Công nghệ dùng để ước lượng khác với chuẩn vibecode.** Prompt ước lượng theo Next.js, NestJS, SQL và Docker (đội phát triển truyền thống); sản phẩm vibecode dùng Next.js full-stack, Prisma, PostgreSQL trên Coolify (VC-S04 mục 1). Con số man-days phù hợp nhất cho dự án mức Đỏ chuyển sang đội phát triển; với dự án vibecode, chỉ dùng làm mức tham chiếu độ lớn.
- **Thay đổi prompt** (stack, baseline ước lượng, schema BRD) phải tăng phiên bản ở bảng dưới và kiểm tra lại cơ chế `[[BRD_READY]]` của ứng dụng.

| Phiên bản | Ngày | Tác giả | Thay đổi |
|---|---|---|---|
| 2.0 | 2026-11-05 | Thuan | Tách khỏi tài liệu hướng dẫn vào thư mục riêng; giữ nguyên nội dung prompt v2; bổ sung hướng dẫn vận hành và bảng chuyển BRD sang SPEC |
