# Handoff

## 1. Bước tiếp theo sau khi có PROPOSAL Draft

Nói ngắn cho user bằng ngôn ngữ đời thường, ví dụ: *"Bản đề xuất đã lưu ở `docs/PROPOSAL.md`. Bước tiếp theo là anh/chị hỗ trợ kỹ thuật thẩm định: xem từng yêu cầu đã có phương án và đánh giá khả thi hợp lý chưa, chốt các câu hỏi còn mở. Thẩm định xong, anh/chị ấy sẽ lập Project Charter và BRD để hai bên ký thống nhất."*

Quy trình đầy đủ (FDVC-D01, FDVC-S01 §IV.1):

| Bước | Ai | Kết quả |
|---|---|---|
| Thẩm định PROPOSAL | Technical Supporter, theo checklist PROPOSAL §4 | Danh sách góp ý, hoặc Verified |
| Chỉnh sửa | AI (gọi lại skill này) | PROPOSAL v0.2, v0.3… |
| Xác nhận | Người yêu cầu đồng ý + Technical Supporter đánh dấu **Verified** | **PROPOSAL v1.0** |
| Lập tài liệu thống nhất | Technical Supporter dùng skill `generate-docs` | `PROJECT_CHARTER.md`, `BRD.md`, `TRACEABILITY.md` trong `docs/` |
| Phê duyệt | Sponsor / người duyệt + Technical Supporter | Charter Approved, BRD v1.0 Baseline |
| Thiết kế | Technical Supporter dùng skill `design-docs` | `SYSTEM_DESIGN.md`, `STYLE_DESIGN.md`, `BACKLOG.md`… |

Khi được gọi lại để chỉnh PROPOSAL theo góp ý: đọc file hiện có, áp từng góp ý, ghi dòng lịch sử phiên bản §2.4, tăng phiên bản Draft. Góp ý mâu thuẫn giữa người yêu cầu và Supporter thì nêu ra để hai bên chốt, đừng tự chọn.

## 2. Thẩm định — Technical Supporter cần xem gì

Nhắc Supporter các điểm dưới đây khi bàn giao (một danh sách ngắn, chỉ những mục có trong PROPOSAL này):

| Điểm | Vì sao cần Supporter |
|---|---|
| Yêu cầu "Khả thi có điều kiện" | Chốt ai đáp ứng điều kiện, khi nào; hoặc chuyển phase |
| Yêu cầu mức C, D, E | Chọn phương án, chốt người làm (Supporter cùng làm / đội phát triển) |
| Khía cạnh Kinh tế thiếu đơn giá | Cung cấp đơn giá giờ, man-day để tính thu hồi vốn |
| Dữ liệu nhạy cảm, tích hợp, người dùng ngoài công ty | Quyết định kỹ thuật và bảo mật |
| Phần 3 hợp tác | Xác nhận đầu mối, kênh, cách nghiệm thu phía Supporter |
| Câu hỏi chặn Phase 1 | Bảo đảm có người và hạn trả lời |

PROPOSAL chuyển sang `generate-docs` như thế nào (để người đọc biết mỗi phần đi về đâu; việc chuyển đổi thật do skill đó làm):

| PROPOSAL | Đi vào |
|---|---|
| 1.1 Vấn đề PP-xx, mục tiêu BO-xx | Charter §1, §2; BRD 1.2, 1.3, 1.7 |
| 1.2 Yêu cầu REQ-xx | Charter §3; BRD 2.2 Use Case, 2.3 FR, Phần 3–4 (mỗi REQ thành UC, FR, BR, NFR) |
| 1.3 Phương án | Charter §4 |
| 1.4 Khả thi hai phía | Charter §4; BRD 6.5 |
| 1.5 Phạm vi, ước lượng | Charter §3, §6, §8; BRD 1.5, 6.6 |
| 2.2 Theo dõi yêu cầu | `TRACEABILITY.md` cột REQ |
| 2.3 Giả định, câu hỏi | Charter §5; BRD 6.1, 7.3 |
| 3 Hợp tác | Charter §6, §9; BRD 5.2 nghiệm thu tổng thể |

## 3. Integration mode (ứng dụng chat có nút "Tạo yêu cầu")

Chỉ áp dụng khi hệ thống hoặc ứng dụng đang chạy skill **yêu cầu rõ** một token xác nhận như `[[BRD_READY]]`. Trong Claude Code hay AI tool thông thường, bỏ qua phần này và ghi file như bình thường.

Phát token khi **đồng thời** thoả ba điều kiện:
1. Ngay trước đó đã hiển thị PROPOSAL đầy đủ, bản mới nhất.
2. User xác nhận rõ ràng cho chính PROPOSAL đó. Không chắc thì hỏi lại: *"Bạn xác nhận đề xuất này để mình tạo yêu cầu nhé?"*
3. Tin nhắn xác nhận không kèm yêu cầu sửa.

Khi đủ điều kiện: trả lời một câu xác nhận ngắn; nếu còn câu hỏi mở thì nhắc một câu; rồi đặt token ở **cuối cùng** của response, dạng text thuần, không có gì sau nó. Không gửi lại toàn bộ PROPOSAL. Chỉ phát token một lần, không phát khi đang hỏi hoặc khi chỉ nhắc tới token để giải thích.
