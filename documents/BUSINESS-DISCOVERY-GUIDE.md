---
title: Business Discovery Guide
doc_id: FDVC-D03
audience: Technical Supporter (internal, không gửi cho phòng ban)
author: Thuan
version: 2.2
created: 2026-11-07
updated: 2026-11-11
status: Released
language: vi
related: [FDVC-T08 BUSINESS-REQUIREMENT-FORM, FDVC-D02 REQUIREMENTS-ELICITATION, FDVC-D01 DELIVERY-WORKFLOW]
---

# BUSINESS DISCOVERY GUIDE

> **Purpose:** biến phiếu đề xuất nhu cầu (FDVC-T08) do phòng ban tự điền thành bức tranh rõ ràng về vấn đề, nguyên nhân gốc và hướng giải quyết phù hợp — **trước khi** bàn tới tính năng hay lập BRD.

```
Nhận phiếu → Đọc & đánh dấu → Buổi trao đổi (hỏi sâu) → Chẩn đoán nguyên nhân → Chọn hướng giải quyết → Bản tóm tắt & đề xuất → (nếu cần công cụ) BRD
```

---

## 1. Principles

1. **Vấn đề trước, giải pháp sau.** Không gợi ý tính năng khi chưa hiểu vì sao vấn đề xảy ra.
2. **Phòng ban là chuyên gia nghiệp vụ, Supporter là người đặt câu hỏi.** Không tranh luận cách họ làm, hỏi để hiểu lý do.
3. **Phần mềm chỉ là một lựa chọn.** Nguyên nhân là quy trình, con người hay quy định thì phần mềm chỉ số hoá sự rối rắm.
4. **Cụ thể hoá mọi thứ:** một ví dụ thật, một con số, một lần xảy ra gần nhất.
5. **Nói ngôn ngữ nghiệp vụ.** Tránh database, API, module; dùng "lưu lại", "kết nối với phần mềm kế toán", "màn hình".
6. **Không hứa** tính năng, thời gian trong buổi trao đổi.

---

## 2. Before the Session: đọc và đánh dấu phiếu

| Việc cần làm | Cách làm |
|---|---|
| Đánh giá mức đầy đủ | Các phần ★ (2, 3, 4, 5, 6, 10) đã có thông tin chưa? Phần trống thì ưu tiên hỏi |
| Kiểm tra phạm vi | Phần 1 "Người dùng cuối" có chọn **người ngoài công ty**: vẫn làm discovery và lập BRD đầy đủ; phần cho người ngoài do đội phát triển làm chính (FDVC-D05 §5), phần nội bộ đi kèm vẫn chấm % như bình thường (FDVC-D02 §5) |
| Tìm câu trả lời mơ hồ | Đánh dấu câu chung chung: "hay sai", "khó quản lý", "muốn tự động" |
| Tìm mâu thuẫn | Ví dụ: Phần 6 ghi 5 người dùng nhưng Phần 3 liệt kê 4 bộ phận; Phần 11 ghi "đã thống nhất" nhưng Phần 2.8 chọn "mỗi nơi một kiểu" |
| Phác quy trình | Vẽ lại quy trình Phần 4 thành sơ đồ đơn giản, đánh dấu điểm "đứt gãy" (chuyển giao giữa người, nhập lại dữ liệu, chờ đợi) |
| Phân loại sơ bộ | Ghi giả thuyết nguyên nhân gốc theo bảng §4 để kiểm chứng trong buổi trao đổi |
| Chuẩn bị danh sách hỏi | Tối đa 15–20 câu, sắp theo thứ tự ưu tiên |

**Người nên mời:** trưởng bộ phận (người duyệt), người làm chủ dự án **và** ít nhất một người làm việc hằng ngày. Quản lý mô tả quy trình "trên giấy", nhân viên mô tả quy trình "thật".

---

## 3. During the Session: kỹ thuật hỏi sâu

### 3.1 Các kỹ thuật chính

| Kỹ thuật | Khi nào dùng | Cách hỏi |
|---|---|---|
| **Kể lần gần nhất** | Câu trả lời chung chung | "Lần gần nhất chuyện này xảy ra là khi nào? Kể lại giúp mình từ đầu." |
| **Hỏi "vì sao" nhiều lần** (5 Whys) | Tìm nguyên nhân gốc | "Vì sao giao nhầm?" → "Vì soạn sai" → "Vì sao soạn sai?" → "Vì phiếu viết tay khó đọc" → … |
| **Đi theo một chứng từ** | Hiểu quy trình liên bộ phận | "Một đơn hàng đi qua tay những ai, theo thứ tự nào, mỗi người làm gì với nó?" |
| **Xin con số** | Đo mức độ nghiêm trọng, làm chỉ số thành công | "Mỗi tuần khoảng bao nhiêu lần? Mỗi lần mất bao lâu, thiệt hại bao nhiêu?" |
| **Hỏi ngoại lệ "nếu… thì sao"** | Khai thác tình huống Phần 5 | "Nếu khách huỷ khi hàng đã giao cho shipper thì xử lý thế nào?" |
| **Xem tận nơi** | Quy trình phức tạp, phụ thuộc thao tác tay | Ngồi xem nhân viên làm 15–30 phút, hoặc xem màn hình / file thật |
| **Đặt mình vào vai người mới** | Tìm quy tắc ngầm | "Nếu mình là nhân viên mới vào hôm nay, mình cần biết gì để không làm sai?" |
| **Đọc lại để xác nhận** | Cuối mỗi phần | "Mình hiểu là… có đúng không? Còn thiếu gì không?" |

### 3.2 Biến câu trả lời mơ hồ thành thông tin dùng được

| Phòng ban nói | Hỏi lại |
|---|---|
| "Quản lý khó lắm" | "Khó ở bước nào? Lần gần nhất thấy khó là chuyện gì?" |
| "Hay bị sai" | "Sai cái gì, ở bước nào, ai phát hiện, mỗi tháng khoảng bao nhiêu lần?" |
| "Báo cáo chậm" | "Báo cáo gì, ai cần, cần lúc nào, hiện mất bao lâu, ai làm?" |
| "Muốn tự động hoá" | "Việc nào đang làm tay lặp đi lặp lại? Mỗi ngày mất bao lâu?" |
| "Muốn có app / phần mềm" | "Có app rồi thì ai làm được việc gì mà hiện nay chưa làm được?" |
| "Muốn giống phần mềm X" | "Điều gì ở phần mềm X khiến anh/chị thích? Điều gì chưa phù hợp?" |
| "Cái gì cũng quan trọng" | "Nếu chỉ được giải quyết một việc trong tháng tới, anh/chị chọn việc nào?" |
| "Nhân viên không chịu làm" | "Họ không làm vì không biết, không có thời gian, hay cách làm mới bất tiện hơn?" |
| "Cần quản lý toàn bộ công ty" | "Bộ phận nào đang gặp vấn đề nặng nhất? Bắt đầu từ đó được không?" |

### 3.3 Những điều cần tránh

- Hỏi câu dẫn dắt có sẵn đáp án ("Anh cần dashboard đúng không?").
- Nói tên công nghệ, so sánh nền tảng khi phòng ban chưa hỏi.
- Chỉ nghe trưởng bộ phận, bỏ qua người làm thật.
- Ghi nguyên lời thành yêu cầu mà không hỏi lý do phía sau.
- Để buổi trao đổi trôi thành danh sách tính năng dài.

---

## 4. Root Cause Diagnosis

Sau buổi trao đổi, xếp **từng vấn đề** ở Phần 2.2 vào một (hoặc nhiều) nhóm nguyên nhân.

| Nhóm nguyên nhân | Dấu hiệu nhận biết | Hướng giải quyết phù hợp | Công cụ có giúp được không? |
|---|---|---|---|
| **Quy trình chưa thống nhất** | Mỗi người, mỗi chi nhánh làm một kiểu; hỏi hai người ra hai câu trả lời | Chuẩn hoá quy trình, viết thành văn bản, chốt mẫu biểu | Chưa — làm công cụ khi quy trình còn rối sẽ rối hơn. Chuẩn hoá trước |
| **Phân công, trách nhiệm chưa rõ** | "Tưởng bạn kia làm rồi"; việc rơi giữa hai bộ phận | Ma trận trách nhiệm (ai làm, ai duyệt, ai được báo) | Một phần — công cụ giao việc, nhắc việc giúp, nhưng phải chốt trách nhiệm trước |
| **Thiếu người, quá tải** | Ít người ôm nhiều việc; việc chất đống vào cao điểm | Bổ sung nhân sự, hoặc giảm việc thủ công | Có, nếu phần lớn thời gian đang mất vào việc lặp lại |
| **Thiếu kỹ năng, hướng dẫn** | Người mới hay sai; người cũ làm đúng | Đào tạo, tài liệu hướng dẫn, checklist | Ít — có thể thêm bước kiểm tra bắt buộc, nhưng đào tạo vẫn là chính |
| **Thông tin rời rạc, nhập nhiều lần** | Cùng một thông tin nằm ở Zalo, Excel, sổ; nhập lại nhiều lần; lệch số | Một nơi lưu dữ liệu chung | **Có** — thế mạnh của công cụ phần mềm |
| **Làm thủ công, lặp lại** | Tính tay, chép tay, tổng hợp cuối ngày / cuối tháng | Tự động hoá | **Có** |
| **Không có số liệu để quyết định** | Lãnh đạo phải hỏi từng người; báo cáo chậm, không tin được | Báo cáo tự động từ dữ liệu chung | **Có**, với điều kiện dữ liệu đầu vào được nhập đầy đủ |
| **Công cụ hiện tại không đáp ứng** | Excel chậm, ghi đè; phần mềm cũ thiếu chức năng | Đổi công cụ hoặc bổ sung | **Có** |
| **Vấn đề ngoài tầm kiểm soát** | Nhà cung cấp giao trễ, thị trường biến động | Thay đổi chính sách, hợp đồng, nhà cung cấp | Không — chỉ hỗ trợ theo dõi, cảnh báo |

---

## 5. Solution Path

Đi theo thứ tự, dừng ở câu đầu tiên có câu trả lời "Có".

| # | Câu hỏi | Nếu "Có" → Đề xuất |
|---|---|---|
| 1 | Nguyên nhân chính là quy trình, trách nhiệm hoặc kỹ năng? | **Điều chỉnh quy trình, phân công, đào tạo.** Hẹn đánh giá lại sau 1–2 tháng |
| 2 | Quy mô nhỏ, nghiệp vụ đơn giản? | **Dùng công cụ công ty đã có**: Google Sheets / Forms, file chia sẻ, nhóm chat có quy tắc, lịch chung |
| 3 | Nghiệp vụ phổ biến, công ty đã có hoặc nên mua phần mềm chuẩn (kế toán, chấm công, hoá đơn điện tử)? | **Dùng / mở rộng phần mềm hiện có** (ví dụ MISA) hoặc đề xuất mua qua IT; vibecode chỉ làm phần đặc thù và tích hợp (FDVC-G04) |
| 4 | Người dùng là nhân viên Fado, nghiệp vụ đặc thù, phần mềm có sẵn không đáp ứng? | **Vibecode nội bộ.** Lập PROPOSAL bằng skill `handle-requirements` (bản tóm tắt của buổi discovery là đầu vào dạng yêu cầu thô), chấm % khả năng làm được (🟢 / 🟡 / 🔴) theo FDVC-D02 §5 |
| 5 | Người dùng có khách hàng, đối tác, người ngoài công ty? | **Lập BRD đầy đủ, chấm %.** Phần cho người ngoài mức D, gửi BRD cho đội phát triển; phần nội bộ (quản trị, báo cáo) có thể vibecode (FDVC-D05 §5) |

**Lưu ý khi đề xuất:**

- Một bộ phận có thể cần **kết hợp** nhiều hướng: chuẩn hoá quy trình trước, rồi vibecode cho phần thông tin rời rạc.
- Đề xuất **không cần công cụ mới**: nói rõ lý do và cách đo hiệu quả.
- Phần 11 cho biết **mức sẵn sàng thay đổi** và **người sẽ vibecode**. Nhân viên "khó thay đổi", bộ phận "chưa thống nhất", hoặc không ai có thời gian làm chủ dự án là rủi ro lớn hơn mọi rủi ro kỹ thuật: xử lý trước khi bắt đầu.

---

## 6. Before / After Scenarios

Khi hướng giải quyết có công cụ, dùng bảng dưới để phòng ban **hình dung trước và sau**, thay vì nghe danh sách tính năng.

| Vấn đề hiện tại | Tình huống cụ thể | Khi có công cụ | Chỉ số kiểm chứng |
|---|---|---|---|
| *Lệch tồn kho giữa bán hàng và kho* | *Nhân viên báo còn hàng, kho đã hết, phải xin lỗi khách* | *Khi nhận đơn, hệ thống trừ tồn ngay; bán hàng thấy số tồn thật trước khi chốt đơn* | *Số đơn phải huỷ vì hết hàng: 5/tháng → 0* |
| *Đối chiếu tiền cuối ngày mất 2 giờ* | *Kế toán cộng tay phiếu giấy và Excel, lệch phải gọi shipper hỏi* | *Shipper xác nhận thu tiền trên điện thoại; cuối ngày có sẵn bảng đối chiếu theo từng người* | *Thời gian đối chiếu: 2 giờ → 15 phút* |
| | | | |

**Với mỗi tình huống ngoại lệ ở Phần 5**, xác định rõ công cụ phải xử lý thế nào (ví dụ: khách huỷ sau khi đã giao shipper → đơn chuyển trạng thái "Hoàn", tự cộng lại tồn khi kho xác nhận nhận hàng). Tình huống chưa xử lý ở giai đoạn đầu thì ghi rõ cách xử lý tạm.

---

## 7. Output: Bản tóm tắt hiện trạng và đề xuất

Gửi phòng ban trong vòng **3–5 ngày làm việc** sau buổi trao đổi. Dài 2–4 trang, viết bằng ngôn ngữ nghiệp vụ.

```markdown
# Tóm tắt hiện trạng và đề xuất — [Phòng ban / bộ phận]
Ngày: [YYYY-MM-DD] · Supporter: [tên] · Người nhận: [tên, chức danh]

## 1. Vấn đề của bộ phận
[3–5 vấn đề cốt lõi, mỗi vấn đề kèm con số và ví dụ thật từ phiếu / buổi trao đổi]

## 2. Nguyên nhân gốc
[Từng vấn đề → nhóm nguyên nhân (§4), giải thích ngắn gọn]

## 3. Hướng giải quyết đề xuất
[Quy trình / công cụ đã có / phần mềm hiện có / vibecode nội bộ / chuyển đội phát triển — hoặc kết hợp. Nêu lý do chọn và lý do không chọn các hướng khác]

## 4. Trước và sau
[Bảng §6 cho các tình huống chính]

## 5. Phạm vi giai đoạn 1 (nếu vibecode)
- Làm: [tối đa 5 việc quan trọng nhất]
- Chưa làm ở giai đoạn này: [...]
- Bộ phận cần chuẩn bị: [chuẩn hoá quy trình, dữ liệu cũ, người làm chủ dự án, thời gian mỗi tuần...]

## 6. Chỉ số đo thành công
[Bảng chỉ số: hiện tại → mục tiêu → thời điểm đo]

## 7. Câu hỏi còn cần bộ phận xác nhận
[Danh sách, mỗi câu kèm người cần trả lời]

## 8. Bước tiếp theo
[Ví dụ: trưởng bộ phận xác nhận bản tóm tắt → lập PROPOSAL cùng skill handle-requirements → Charter và BRD → vibecode theo FDVC-G01]
```

---

## 8. Checklist trước khi lập BRD

- [ ] Phòng ban đã đọc và xác nhận bản tóm tắt bằng lời của chính họ.
- [ ] Mỗi vấn đề ưu tiên có ít nhất một ví dụ thật và một con số.
- [ ] Đã vẽ quy trình hiện tại cho các công việc chính, có xác nhận của người làm thật.
- [ ] Đã liệt kê các tình huống ngoại lệ và cách xử lý mong muốn.
- [ ] Đã biết số người dùng, khối lượng giao dịch, mùa cao điểm, dữ liệu cũ.
- [ ] Đã xác định ai duyệt, ai làm chủ dự án, ai vibecode, ai dùng hằng ngày, ai quản trị sau khi đưa vào dùng.
- [ ] Đã biết người dùng có phải toàn bộ là nhân viên Fado có tài khoản Fado SSO không (nếu không: vẫn lập BRD, phần cho người ngoài do đội phát triển làm chính, §5 câu 5).
- [ ] Các nguyên nhân không thuộc công cụ (quy trình, phân công, đào tạo) đã có kế hoạch xử lý riêng.
- [ ] Phạm vi giai đoạn 1 đã chốt, những gì "để sau" đã ghi lại; thời hạn và thời gian người làm chủ dành cho dự án đã thống nhất.

---

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-07 | Thuan | Bản đầu tiên: hướng dẫn tư vấn khách hàng sau khi nhận phiếu khảo sát |
| 2.0 | 2026-11-09 | Thuan | Chuyển sang discovery cho phòng ban Fado: đổi vai người tư vấn thành Supporter, thêm kiểm tra phạm vi, hướng "phần mềm hiện có" và "out of scope", bỏ ngân sách và báo giá |
| 2.1 | 2026-11-09 | Thuan | Bỏ khái niệm "out of scope" ở bước discovery: có người dùng ngoài công ty vẫn lập BRD đầy đủ và chấm % khả năng làm được (FDVC-D02 §5) |
| 2.2 | 2026-11-11 | Thuan | Bước tiếp theo sau discovery: lập PROPOSAL bằng `handle-requirements` (bản tóm tắt là yêu cầu thô đầu vào) |
