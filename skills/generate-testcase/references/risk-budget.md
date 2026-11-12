# Risk & Budget — chấm rủi ro, xếp tier, ngân sách TC

Rủi ro quyết định test bao nhiêu. Mục tiêu: mỗi lớp rủi ro khác nhau được phủ **đúng một lần**. Số TC là hệ quả, không phải chỉ tiêu.

## 1. Chấm điểm R = I × L (mỗi AC)

| Điểm | Tác động I (BA/PO xác nhận) | Khả năng lỗi L (Technical Supporter xác nhận) |
|---|---|---|
| 5 | Mất tiền, rò rỉ hoặc mất dữ liệu, vi phạm pháp lý, hệ thống ngừng | Logic phức tạp, nhiều nhánh, tích hợp ngoài, xử lý đồng thời |
| 4 | Người dùng không hoàn thành được luồng lõi | Nhiều code mới do AI sinh, ít tiền lệ |
| 3 | Sai lệch dữ liệu sửa được, tính năng chính suy giảm | Thay đổi vừa phải |
| 2 | Phiền toái, có cách vòng | Logic đơn giản, dùng thư viện chuẩn |
| 1 | Thẩm mỹ, ít người dùng | Cấu hình hoặc nội dung tĩnh |

**Tier:** tier 1 khi R ≥ 15, hoặc I = 5, hoặc có một câu "có" ở §2. Tier 2 khi R từ 8 đến 14. Tier 3 khi R ≤ 7. Ngưỡng đọc từ `config.tier_thresholds`.

**Chấm L bằng dữ liệu khi có:** module đã có lỗi trước đây (CHANGELOG, `docs/releases/`), số nhánh trong BR, tích hợp ngoài, BACKLOG ghi sửa nhiều lần. Cộng 1 điểm L (tối đa 5) khi phần code này sẽ do AI viết mới và dự án chưa có tiền lệ tương tự. Với dự án vibecode gần như mọi code do AI viết, nên chỉ cộng khi **chưa có tiền lệ**, không cộng mặc định.

Ghi vào `acs`: `i`, `l`, `critical` (nếu có), `tier`, `tier_reason` một dòng, `tier_status: proposed`. Người duyệt đổi tier thì ghi `tier_override_reason`. Agent không tự đổi tier đã `confirmed`.

## 2. Năm câu hỏi sống còn — một câu "có" là tier 1

| Mã `critical` | Câu hỏi |
|---|---|
| `money` | Nó đụng tới tiền, giá, thanh toán, đối soát, ngày phép quy ra tiền, lương? |
| `auth` | Nó liên quan xác thực, phân quyền, phạm vi dữ liệu hay dữ liệu cá nhân? |
| `data` | Nó ghi, xoá hoặc migrate dữ liệu khó khôi phục? |
| `core` | Nếu nó hỏng, người dùng có còn dùng được sản phẩm không? |
| `irreversible` | Nó gọi hệ thống ngoài với hành động không hoàn tác được, hoặc cho agent quyền làm vậy? |

## 3. Ngân sách mỗi AC

| Tier | Điển hình | Trần | Nội dung bắt buộc |
|---|---|---|---|
| 1 | 2–4 | 5 | 1 happy path; biên **hai phía** cho mọi điều kiện số hay khoảng; ít nhất 1 TC từ chối / lỗi cho mỗi FR; invariant nếu có (bảo toàn tiền, tồn không âm, idempotent); phân quyền nếu AC liên quan; ít nhất 1 TC ẩn mỗi FR |
| 2 | 1–2 | 3 | 1 happy path + 1 TC cho điều kiện lỗi hoặc biên rủi ro cao nhất |
| 3 | 0 | 1 | Không có TC riêng: đưa vào `smoke`, phủ bởi journey, hoặc `covered_by` test mức thấp sẵn có |

Toàn dự án thêm **1–3 journey E2E** cho luồng sống còn (không tính theo AC). Mọi AC tier 1, 2 có ít nhất một TC truy vết được. Một TC được phủ nhiều AC **khi dữ liệu của nó thực sự kiểm cả hai** (ví dụ số tiền 10.000 với số dư đúng bằng tiền + phí vừa là happy path vừa là biên dưới của số tiền và biên số dư).

**Đơn vị đếm** là một kịch bản có kết quả mong đợi riêng (một dòng trong ma trận). `it.each` chạy cùng kịch bản trên nhiều giá trị **cùng lớp** vẫn là một TC. Ngân sách tính theo AC chính (AC đầu tiên trong `ac`).

**Ước lượng để lập kế hoạch:** N ≈ 3·A1 + 1,5·A2 + 0,5·A3 + J (A = số AC mỗi tier, J = số journey). `matrix-check.mjs` in ra để so; lệch nhiều không phải lỗi, chỉ là tín hiệu để xem lại.

## 4. Năm quy tắc lọc TC thừa

1. **"Lỗi nào lọt?"** Mỗi TC có `catches` một dòng: lỗi cụ thể sẽ lọt nếu bỏ TC này. Không viết được thì xoá TC. "Kiểm tra chức năng chuyển tiền" không phải `catches`; "Chấp nhận 9.999 VND" là `catches`.
2. **Một lớp tương đương, một đại diện.** Các giá trị cùng lớp chỉ giữ một; biên giữ cả hai phía (đúng biên và sát ngoài biên).
3. **Gộp TC trùng.** Cùng lớp, cùng biên, cùng kết quả thì gộp. `matrix-check.mjs` báo trùng khi cùng AC, `kind`, `given`, `when`.
4. **Giảm tổ hợp.** Pairwise thay cho tổ hợp đầy đủ; bảng quyết định đã rút gọn luật; property-based thay cho nhiều ví dụ của cùng một bất biến.
5. **Vượt ngân sách chỉ khi có bằng chứng:** lỗi thật đã lọt (`bug`), mutant sống sót ở tier 1 (`mutant`), hoặc người duyệt yêu cầu kèm lý do (`reviewer`). Ghi `over_cap_reason` và `over_cap_evidence` trên AC.

## 5. Ví dụ tính nhanh

REQ chuyển tiền có 5 AC: 4 AC tier 1 (tiền, biên, số dư, idempotency), 1 AC tier 3 (thông báo). Ước lượng N ≈ 3·4 + 0,5·1 + 1 = 13,5. Ma trận thực tế 7 TC + 1 journey = 8, nhờ một TC phủ cùng lúc happy path và hai biên, và property-based thay cho nhiều ví dụ bảo toàn tiền. Liệt kê đầy đủ 5 lớp số tiền × 3 lớp số dư sẽ là 15 tổ hợp.
