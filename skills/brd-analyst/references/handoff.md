# Handoff

## 1. Bước tiếp theo sau khi có BRD Draft

Nói ngắn cho user bằng ngôn ngữ đời thường, ví dụ: *"BRD bản nháp đã lưu ở `docs/BRD.md`. Bước tiếp theo là anh/chị hỗ trợ kỹ thuật đọc lại cùng bạn, chốt các câu hỏi còn mở, rồi mới thành bản chính thức để bắt đầu làm."*

Quy trình đầy đủ (FDVC-D01 Delivery Workflow):

| Bước | Ai | Kết quả |
|---|---|---|
| Review BRD | Technical Supporter + user + AI review | Bảng feedback gộp từ ba nguồn |
| Chỉnh sửa | AI (gọi lại skill này để cập nhật) | BRD v0.2, v0.3… |
| Duyệt | User (nghiệp vụ) + Technical Supporter (kỹ thuật) | **BRD v1.0 — Baseline**, chỉ đọc từ đây |
| Sinh tài liệu dự án | AI, dùng skill `brd-to-docs` | `SPEC.md`, `DESIGN.md`, `BACKLOG.md`… từ BRD v1.0 |

Khi được gọi lại để chỉnh BRD theo feedback: đọc file hiện có, áp từng góp ý, ghi vào bảng Lịch sử phiên bản, tăng version Draft. Góp ý mâu thuẫn nhau giữa user và Supporter thì nêu ra để hai bên chốt, đừng tự chọn.

## 2. Mapping BRD → SPEC.md

Bảng tóm tắt để người đọc BRD biết mỗi mục sẽ đi về đâu. Việc chuyển đổi thật do skill `brd-to-docs` làm (mapping đầy đủ cho cả DESIGN, BACKLOG, DECISIONS nằm trong skill đó). Giữ nguyên các ID `F-xx`, `BR-xx`, `UC-xx`, `Q-xx`.

| BRD | `SPEC.md` |
|---|---|
| 2.1 Mục tiêu | §1 Project Summary |
| 2.2 Chỉ số thành công | §11 Success Metrics |
| 2.3 Người dùng; 4.3 Phân quyền | §3 User Roles |
| 2.4 Hồ sơ dự án; 2.5 Phạm vi | §4 Product Classification & Scope |
| 3.1–3.3 Quy trình hiện tại, vấn đề, kỳ vọng | §2 Business Context & Problem Statement |
| 4.1 Danh sách chức năng + acceptance criteria | §6 Functional Requirements |
| 4.2 Luồng xử lý | §5 Use Cases |
| 4.4 Quy tắc nghiệp vụ | §7 Business Rules |
| 4.5 Dữ liệu vào & ra | §8 Data Requirements |
| 4.6 Thông báo | §6 Functional Requirements; §10 Non-functional |
| 5. Ba quyết định nền tảng | `DESIGN.md` (authentication, data, file storage) |
| 6. Phi chức năng | §10 Non-functional Requirements; `DESIGN.md` |
| 1. Khả năng làm được (%) | `AGENT.md` Feasibility level |
| 7.0 Đánh giá khả thi (MOV, SWOT, thu hồi vốn) | MOV vào §11 Success Metrics; mức hữu dụng, thu hồi vốn ghi `DECISIONS.md` khi ảnh hưởng ưu tiên phase |
| 7.1–7.2 Ước lượng, khả năng làm được, rủi ro | `BACKLOG.md` milestones (hạng mục mức C, D ghi người làm); rủi ro lớn ghi `DECISIONS.md` |
| 7.3 Giả định; 8. Câu hỏi còn mở | §12 Open Questions & Assumptions |
| 9. Lộ trình phase | `BACKLOG.md` milestones |

## 3. Integration mode (ứng dụng chat có nút "Tạo yêu cầu")

Chỉ áp dụng khi hệ thống hoặc ứng dụng đang chạy skill **yêu cầu rõ** một token xác nhận như `[[BRD_READY]]`. Trong Claude Code hay AI tool thông thường, bỏ qua phần này và ghi file như bình thường.

Phát token khi **đồng thời** thoả ba điều kiện:
1. Ngay trước đó đã hiển thị BRD đầy đủ, bản mới nhất.
2. User xác nhận rõ ràng cho chính BRD đó. Không chắc thì hỏi lại: *"Bạn xác nhận BRD này để mình tạo yêu cầu nhé?"*
3. Tin nhắn xác nhận không kèm yêu cầu sửa.

Khi đủ điều kiện: trả lời một câu xác nhận ngắn; nếu còn câu hỏi mở thì nhắc một câu; rồi đặt token ở **cuối cùng** của response, dạng text thuần, không có gì sau nó. Không gửi lại toàn bộ BRD. Chỉ phát token một lần, không phát khi đang hỏi hoặc khi chỉ nhắc tới token để giải thích.
