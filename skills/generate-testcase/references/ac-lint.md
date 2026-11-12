# AC Lint — cổng Definition of Ready cho AC

AC là đầu vào duy nhất để sinh TC. Một AC **đạt** khi viết được TC từ chính nó mà không phải hỏi lại. AC không đạt thì không sinh TC cho nó; các AC khác vẫn làm tiếp.

`ac-extract.mjs` gắn cờ ⚑ theo từ khoá, chỉ để gợi ý. Bạn đọc AC và tự quyết định: có cờ mà AC vẫn rõ thì bỏ qua cờ; không có cờ mà AC vẫn mơ hồ thì vẫn chặn.

## 1. Sáu điều kiện (và L0)

| Mã | Điều kiện | AC không đạt khi | Cách sửa đề xuất |
|---|---|---|---|
| L0 | AC đã viết xong | Còn ô mẫu `[...]`, `[điền]` | Hỏi người viết BRD điền nốt |
| L1 | Một hành vi, một AC | When có hai hành động độc lập; Then có hai kết quả không phụ thuộc nhau (gửi đơn **và** xuất báo cáo) | Tách thành hai AC |
| L2 | Given–When–Then có dữ liệu cụ thể | Không có số, giá trị, trạng thái; "người dùng nhập thông tin" | Thêm giá trị mẫu: "còn 2 ngày phép", "số tiền 9.999 VND" |
| L3 | Kết quả quan sát được | Then không nói thấy gì: output, trạng thái lưu, tác dụng phụ (giao dịch, email, log), mã lỗi | Ghi rõ trạng thái sau cùng và điều **không** được xảy ra ("không tạo đơn") |
| L4 | Không từ mơ hồ | "nhanh", "bình thường", "thân thiện", "hợp lệ" chưa định nghĩa; AC phi chức năng không có ngưỡng | Ngưỡng đo được: "≤ 2 giây ở p95 với 100 yêu cầu đồng thời"; "hợp lệ" = khoảng cụ thể |
| L5 | Có metadata | Không có FR cha | Hỏi FR cha; loại và tier do bạn đề xuất, không bắt BRD ghi |
| L6 | FR tier 1 có AC từ chối / lỗi | FR chạm tiền, quyền, dữ liệu khó khôi phục chỉ có AC thành công | Đề xuất AC từ chối cụ thể (xem §3) |

Những gì **không** phải lỗi AC: thiếu tên hàm, tên bảng, mã lỗi kỹ thuật. Lấy chúng từ SYSTEM_DESIGN §3–§5. SYSTEM_DESIGN cũng không có thì ghi `[Chưa có contract]` trong `when`/`then` và hỏi Technical Supporter, không hỏi BA/PO.

Mã lỗi, chuỗi thông báo có trong AC hoặc BR là hằng số dùng thẳng trong `then`. Then nói "báo lỗi" mà không nói lỗi gì: nếu SYSTEM_DESIGN §5 có mã lỗi cho đúng tình huống thì dùng mã đó và ghi nguồn; nếu không thì đó là L3.

## 2. Ghi kết quả lint

- AC đạt: `lint: pass` trong `acs`.
- AC không đạt: `lint: blocked`, không có TC nào trỏ tới nó, và có ít nhất một câu hỏi trong `questions` (`acs: [AC-xxx]`, `rule: L2`…).
- Lỗ hổng không gắn với AC nào (L6, rủi ro thiếu AC): câu hỏi gắn `fr: FR-xxx`; các AC hiện có của FR đó vẫn `pass`.
- ID câu hỏi nối tiếp sau Q lớn nhất trong BRD, SYSTEM_DESIGN và ma trận (`ac-extract.mjs` in `Q tiếp theo`).
- Nếu `docs/BACKLOG.md` có mục 9 Open Questions: thêm mỗi câu một dòng để dự án chỉ có một danh sách câu hỏi mở. Không sửa `docs/BRD.md`.

## 3. Tìm AC còn thiếu (chỉ cho FR tier 1)

Rà danh mục dưới đây cho mỗi FR tier 1. Chỉ hỏi khi rủi ro có thật với nghiệp vụ đó và chưa AC nào nói tới; tối đa 2 câu mỗi FR.

| Nhóm | Câu hỏi tự đặt |
|---|---|
| Đối tượng không hợp lệ | Đối tượng đích không tồn tại, bị khoá, đã huỷ, thuộc người khác? |
| Quyền | Vai trò không được phép thực hiện thì sao? Xem dữ liệu ngoài phạm vi (của mình / team / toàn bộ)? |
| Lặp và đồng thời | Gửi lại cùng yêu cầu, bấm hai lần, hai người cùng sửa một bản ghi? |
| Giới hạn | Vượt hạn mức ngày / tháng, quá dài, rỗng, số âm, số 0? |
| Trạng thái | Thao tác trên bản ghi ở trạng thái không cho phép (đơn đã duyệt, kỳ đã khoá sổ)? |
| Tác dụng phụ | Khi lỗi giữa chừng, dữ liệu đã ghi có được hoàn tác không? Thông báo có bị gửi nhầm? |

## 4. Gửi câu hỏi: một lần, có đề xuất sẵn

Gom mọi câu hỏi của lần chạy, gửi **một lần** ở cuối Pha 1 (cùng lúc xin duyệt ma trận), không hỏi rải rác. Người nhận là BA/PO (người yêu cầu), nên viết bằng ngôn ngữ nghiệp vụ, mỗi câu kèm đề xuất cụ thể để họ chỉ cần trả lời "đồng ý" hoặc sửa số:

```
Q-07 (FR-003 Chuyển tiền) — Chưa có quy định khi ví nhận bị khoá.
  Đề xuất: từ chối với thông báo "Ví nhận không hợp lệ", số dư hai ví giữ nguyên. Đồng ý không?
Q-08 (AC-004) — "Phản hồi nhanh" chưa có con số.
  Đề xuất: ≤ 2 giây cho 95% lượt chuyển khi có 100 người dùng cùng lúc. Hay con số khác?
```

Agent chỉ **đề xuất**. AC chỉ được chốt khi người duyệt sửa BRD (qua `generate-docs` chế độ cập nhật, hoặc Technical Supporter sửa và tăng version). Khi BRD mới có AC đã sửa, chạy lại skill: AC đó có hash mới và được xử lý tăng dần.
