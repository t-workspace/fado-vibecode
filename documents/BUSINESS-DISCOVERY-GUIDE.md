# HƯỚNG DẪN TƯ VẤN SAU KHI NHẬN PHIẾU KHẢO SÁT

**(Consultant Follow-up Guide — tài liệu nội bộ, không gửi khách hàng)**

| Phiên bản | Ngày phát hành | Dùng kèm |
|---|---|---|
| 1.0 | 2026-11-07 | `BUSINESS-REQUIREMENT-FORM.md` |

> **Mục đích:** biến phiếu khách tự điền thành một bức tranh rõ ràng về vấn đề, nguyên nhân gốc và hướng giải quyết phù hợp — **trước khi** bàn tới tính năng phần mềm.

```
Gửi phiếu → Đọc & đánh dấu → Buổi tư vấn (hỏi sâu) → Chẩn đoán nguyên nhân → Chọn hướng giải quyết → Bản tóm tắt & đề xuất → (nếu cần phần mềm) BRD
```

---

## 1. Nguyên tắc

1. **Vấn đề trước, giải pháp sau.** Không gợi ý tính năng khi chưa hiểu vì sao vấn đề xảy ra.
2. **Khách là chuyên gia nghiệp vụ, người tư vấn là người đặt câu hỏi.** Không tranh luận cách khách làm, mà hỏi để hiểu lý do.
3. **Phần mềm chỉ là một trong các lựa chọn.** Nếu nguyên nhân là quy trình, con người hoặc quy định, phần mềm sẽ chỉ số hoá sự rối rắm.
4. **Cụ thể hoá mọi thứ:** một ví dụ thật, một con số, một lần xảy ra gần nhất.
5. **Nói ngôn ngữ của khách.** Tránh từ kỹ thuật (database, API, module); dùng "lưu lại", "kết nối với phần mềm kế toán", "màn hình".
6. **Không hứa** tính năng, thời gian, chi phí trong buổi tư vấn.

---

## 2. Trước buổi tư vấn: đọc và đánh dấu phiếu

| Việc cần làm | Cách làm |
|---|---|
| Đánh giá mức đầy đủ | Các phần ★ (2, 3, 4, 5, 6, 10) đã có thông tin chưa? Phần nào trống thì ưu tiên hỏi |
| Tìm câu trả lời mơ hồ | Đánh dấu những câu chung chung: "hay sai", "khó quản lý", "muốn tự động" |
| Tìm mâu thuẫn | Ví dụ: Phần 6 ghi 5 người dùng nhưng Phần 3 liệt kê 4 bộ phận; Phần 11 ghi "đã thống nhất" nhưng Phần 2.8 chọn "mỗi nơi một kiểu" |
| Phác quy trình | Vẽ lại quy trình Phần 4 thành sơ đồ đơn giản, đánh dấu các điểm "đứt gãy" (chuyển giao giữa người, nhập lại dữ liệu, chờ đợi) |
| Phân loại sơ bộ | Ghi giả thuyết nguyên nhân gốc theo bảng ở §4 để kiểm chứng trong buổi tư vấn |
| Chuẩn bị danh sách hỏi | Tối đa 15–20 câu, sắp theo thứ tự ưu tiên |

**Người nên mời vào buổi tư vấn:** người ra quyết định **và** ít nhất một người làm việc hằng ngày. Quản lý mô tả quy trình "trên giấy", nhân viên mô tả quy trình "thật".

---

## 3. Trong buổi tư vấn: kỹ thuật hỏi sâu

### 3.1 Các kỹ thuật chính

| Kỹ thuật | Khi nào dùng | Cách hỏi |
|---|---|---|
| **Kể lần gần nhất** | Câu trả lời chung chung | "Lần gần nhất chuyện này xảy ra là khi nào? Kể lại giúp tôi từ đầu." |
| **Hỏi "vì sao" nhiều lần** (5 Whys) | Tìm nguyên nhân gốc | "Vì sao giao nhầm?" → "Vì soạn sai" → "Vì sao soạn sai?" → "Vì phiếu viết tay khó đọc" → … |
| **Đi theo một chứng từ** | Hiểu quy trình liên bộ phận | "Một đơn hàng đi qua tay những ai, theo thứ tự nào, mỗi người làm gì với nó?" |
| **Xin con số** | Đo mức độ nghiêm trọng, làm chỉ số thành công | "Mỗi tuần khoảng bao nhiêu lần? Mỗi lần mất bao lâu, thiệt hại bao nhiêu?" |
| **Hỏi ngoại lệ "nếu… thì sao"** | Khai thác tình huống Phần 5 | "Nếu khách huỷ khi hàng đã giao cho shipper thì xử lý thế nào?" |
| **Xem tận nơi** | Quy trình phức tạp, phụ thuộc thao tác tay | Xin ngồi xem nhân viên làm 15–30 phút, hoặc xem màn hình / file thật |
| **Đặt mình vào vai người mới** | Tìm quy tắc ngầm | "Nếu tôi là nhân viên mới vào làm hôm nay, tôi cần biết những gì để không làm sai?" |
| **Đọc lại để xác nhận** | Cuối mỗi phần | "Tôi hiểu là… có đúng không? Còn thiếu gì không?" |

### 3.2 Biến câu trả lời mơ hồ thành thông tin dùng được

| Khách nói | Hỏi lại |
|---|---|
| "Quản lý khó lắm" | "Khó ở bước nào? Lần gần nhất thấy khó là chuyện gì?" |
| "Hay bị sai" | "Sai cái gì, ở bước nào, ai phát hiện, mỗi tháng khoảng bao nhiêu lần?" |
| "Báo cáo chậm" | "Báo cáo gì, ai cần, cần lúc nào, hiện mất bao lâu, ai làm?" |
| "Muốn tự động hoá" | "Việc nào đang làm tay lặp đi lặp lại? Mỗi ngày mất bao lâu?" |
| "Muốn có app / phần mềm" | "Có app rồi thì ai sẽ làm được việc gì mà hiện nay chưa làm được?" |
| "Muốn giống phần mềm X" | "Điều gì ở phần mềm X khiến anh/chị thích? Điều gì chưa phù hợp?" |
| "Cái gì cũng quan trọng" | "Nếu chỉ được giải quyết một việc trong tháng tới, anh/chị chọn việc nào?" |
| "Nhân viên không chịu làm" | "Họ không làm vì không biết, không có thời gian, hay cách làm mới bất tiện hơn?" |
| "Cần quản lý toàn bộ công ty" | "Bộ phận nào đang gặp vấn đề nặng nhất? Bắt đầu từ đó được không?" |

### 3.3 Những điều cần tránh

- Hỏi câu dẫn dắt có sẵn đáp án ("Anh cần dashboard đúng không?").
- Nói tên công nghệ, so sánh nền tảng khi khách chưa hỏi.
- Chỉ nghe chủ doanh nghiệp, bỏ qua người làm thật.
- Ghi nguyên lời khách thành yêu cầu mà không hỏi lý do phía sau.
- Để buổi tư vấn trôi thành danh sách tính năng dài.

---

## 4. Chẩn đoán nguyên nhân gốc

Sau buổi tư vấn, xếp **từng vấn đề** ở Phần 2.2 vào một (hoặc nhiều) nhóm nguyên nhân dưới đây.

| Nhóm nguyên nhân | Dấu hiệu nhận biết | Hướng giải quyết phù hợp | Phần mềm có giúp được không? |
|---|---|---|---|
| **Quy trình chưa thống nhất** | Mỗi người, mỗi chi nhánh làm một kiểu; hỏi hai người ra hai câu trả lời | Chuẩn hoá quy trình, viết thành văn bản, chốt mẫu biểu | Chưa — làm phần mềm khi quy trình còn rối sẽ rối hơn. Chuẩn hoá trước |
| **Phân công, trách nhiệm chưa rõ** | "Tưởng bạn kia làm rồi"; việc rơi giữa hai bộ phận | Ma trận trách nhiệm (ai làm, ai duyệt, ai được báo) | Một phần — phần mềm giao việc, nhắc việc giúp, nhưng phải chốt trách nhiệm trước |
| **Thiếu người, quá tải** | Ít người ôm nhiều việc; việc chất đống vào cao điểm | Tuyển thêm, thuê ngoài, hoặc giảm việc thủ công | Có, nếu phần lớn thời gian đang mất vào việc lặp lại |
| **Thiếu kỹ năng, hướng dẫn** | Người mới hay sai; người cũ làm đúng | Đào tạo, tài liệu hướng dẫn, checklist | Ít — có thể thêm bước kiểm tra bắt buộc, nhưng đào tạo vẫn là chính |
| **Thông tin rời rạc, nhập nhiều lần** | Cùng một thông tin nằm ở Zalo, Excel, sổ; nhập lại nhiều lần; lệch số | Một nơi lưu dữ liệu chung | **Có** — đây là thế mạnh của phần mềm |
| **Làm thủ công, lặp lại** | Tính tay, chép tay, tổng hợp cuối ngày / cuối tháng | Tự động hoá | **Có** |
| **Không có số liệu để quyết định** | Lãnh đạo phải hỏi từng người; báo cáo chậm, không tin được | Báo cáo tự động từ dữ liệu chung | **Có**, với điều kiện dữ liệu đầu vào được nhập đầy đủ |
| **Công cụ hiện tại không đáp ứng** | Excel chậm, ghi đè; phần mềm cũ thiếu chức năng | Đổi công cụ hoặc bổ sung | **Có** |
| **Vấn đề ngoài tầm kiểm soát** | Nhà cung cấp giao trễ, thị trường biến động | Thay đổi chính sách, hợp đồng, nhà cung cấp | Không — chỉ hỗ trợ theo dõi, cảnh báo |

---

## 5. Chọn hướng giải quyết

Đi theo thứ tự câu hỏi dưới đây, dừng ở câu đầu tiên có câu trả lời "Có".

| # | Câu hỏi | Nếu "Có" → Đề xuất |
|---|---|---|
| 1 | Nguyên nhân chính là quy trình, trách nhiệm hoặc kỹ năng? | **Điều chỉnh quy trình, phân công, đào tạo.** Hẹn đánh giá lại sau 1–2 tháng |
| 2 | Quy mô nhỏ (ít người, ít giao dịch) và nghiệp vụ đơn giản? | **Dùng công cụ sẵn có**: Google Sheets / Forms, Excel chia sẻ, nhóm Zalo có quy tắc, lịch chung |
| 3 | Nghiệp vụ phổ biến, nhiều doanh nghiệp cùng làm giống nhau (kế toán, bán hàng tại quầy, chấm công, hoá đơn điện tử)? | **Phần mềm đóng gói thuê bao** có sẵn trên thị trường; chỉ tuỳ chỉnh nếu thiếu phần đặc thù |
| 4 | Nghiệp vụ đặc thù, nhiều bộ phận dùng chung dữ liệu, có quy tắc riêng, phần mềm có sẵn không đáp ứng? | **Xây phần mềm theo yêu cầu**, chia giai đoạn, bắt đầu từ vấn đề nặng nhất |

**Lưu ý khi đề xuất:**

- Một doanh nghiệp có thể cần **kết hợp** nhiều hướng: chuẩn hoá quy trình trước, rồi xây phần mềm cho phần thông tin rời rạc.
- Nếu đề xuất **không cần phần mềm**, nói rõ lý do và cách đo hiệu quả. Khách sẽ quay lại khi thật sự cần.
- Phần 11 cho biết **mức sẵn sàng thay đổi**. Nhân viên "khó thay đổi" hoặc bộ phận "chưa thống nhất" là rủi ro lớn hơn bất kỳ rủi ro kỹ thuật nào: phải xử lý trước khi xây phần mềm.

---

## 6. Biến vấn đề thành tình huống phần mềm giải quyết

Khi hướng giải quyết có phần mềm, dùng bảng dưới để giúp khách **hình dung trước và sau**, thay vì nghe danh sách tính năng.

| Vấn đề hiện tại | Tình huống cụ thể | Khi có phần mềm | Chỉ số kiểm chứng |
|---|---|---|---|
| *Lệch tồn kho giữa bán hàng và kho* | *Nhân viên báo còn hàng, kho đã hết, phải xin lỗi khách* | *Khi nhận đơn, hệ thống trừ tồn ngay; nhân viên bán hàng thấy số tồn thật trước khi chốt đơn* | *Số đơn phải huỷ vì hết hàng: 5/tháng → 0* |
| *Đối chiếu tiền cuối ngày mất 2 giờ* | *Kế toán cộng tay phiếu giấy và Excel, lệch phải gọi shipper hỏi* | *Shipper xác nhận thu tiền trên điện thoại; cuối ngày có sẵn bảng đối chiếu theo từng người* | *Thời gian đối chiếu: 2 giờ → 15 phút* |
| | | | |

**Với mỗi tình huống ngoại lệ ở Phần 5**, xác định rõ phần mềm phải xử lý thế nào (ví dụ: khách huỷ sau khi đã giao shipper → đơn chuyển trạng thái "Hoàn", tự cộng lại tồn khi kho xác nhận nhận hàng). Tình huống nào chưa xử lý ở giai đoạn đầu thì ghi rõ cách xử lý tạm.

---

## 7. Đầu ra: Bản tóm tắt hiện trạng và đề xuất

Gửi khách trong vòng **3–5 ngày làm việc** sau buổi tư vấn. Dài 2–4 trang, viết bằng ngôn ngữ của khách.

```markdown
# Tóm tắt hiện trạng và đề xuất — [Tên doanh nghiệp]
Ngày: [YYYY-MM-DD] · Người tư vấn: [tên] · Người nhận: [tên, chức vụ]

## 1. Chúng tôi hiểu vấn đề của Quý khách như sau
[3–5 vấn đề cốt lõi, mỗi vấn đề kèm con số và ví dụ thật từ phiếu / buổi tư vấn]

## 2. Nguyên nhân gốc
[Từng vấn đề → nhóm nguyên nhân (§4), giải thích ngắn gọn]

## 3. Hướng giải quyết đề xuất
[Quy trình / công cụ sẵn có / phần mềm thuê bao / phần mềm theo yêu cầu — hoặc kết hợp. Nêu lý do chọn và lý do không chọn các hướng khác]

## 4. Trước và sau
[Bảng §6 cho các tình huống chính]

## 5. Phạm vi giai đoạn 1 (nếu có phần mềm)
- Làm: [tối đa 5 việc quan trọng nhất]
- Chưa làm ở giai đoạn này: [...]
- Việc Quý khách cần chuẩn bị: [chuẩn hoá quy trình, dữ liệu cũ, người phụ trách...]

## 6. Chỉ số đo thành công
[Bảng chỉ số: hiện tại → mục tiêu → thời điểm đo]

## 7. Câu hỏi còn cần Quý khách xác nhận
[Danh sách, mỗi câu kèm người cần trả lời]

## 8. Bước tiếp theo
[Ví dụ: Quý khách xác nhận bản tóm tắt → lập tài liệu yêu cầu chi tiết (BRD) và báo giá]
```

---

## 8. Checklist trước khi chuyển sang tài liệu yêu cầu chi tiết (BRD)

- [ ] Khách đã đọc và xác nhận bản tóm tắt bằng lời của chính họ.
- [ ] Mỗi vấn đề ưu tiên có ít nhất một ví dụ thật và một con số.
- [ ] Đã vẽ quy trình hiện tại cho các công việc chính, có xác nhận của người làm thật.
- [ ] Đã liệt kê các tình huống ngoại lệ và cách xử lý mong muốn.
- [ ] Đã biết số người dùng, khối lượng giao dịch, mùa cao điểm, dữ liệu cũ.
- [ ] Đã xác định ai quyết định, ai duyệt, ai dùng hằng ngày, ai quản trị sau khi bàn giao.
- [ ] Các nguyên nhân không thuộc phần mềm (quy trình, phân công, đào tạo) đã có kế hoạch xử lý riêng.
- [ ] Phạm vi giai đoạn 1 đã chốt, những gì "để sau" đã ghi lại.
- [ ] Ngân sách, thời hạn và chi phí vận hành hằng tháng đã được trao đổi.
