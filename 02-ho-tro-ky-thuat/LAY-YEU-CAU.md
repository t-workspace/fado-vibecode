---
title: Quy trình lấy yêu cầu
doc_id: VC-S01
audience: Technical Supporter (tài liệu nội bộ, không gửi cho user)
author: Thuan
version: 1.0
created: 2026-11-05
updated: 2026-11-05
status: Ban hành
language: vi
related: [VC-U01 mục 3, VC-S02, VC-S03, VC-B01 Trợ lý BA, VC-T03 SPEC]
---

# QUY TRÌNH LẤY YÊU CẦU

> **Mục đích:** chuyển nhu cầu nghiệp vụ của user thành một `SPEC.md` đủ rõ để AI triển khai đúng việc, đúng phạm vi, đúng mức khả thi.

## 0. Nguyên tắc vai trò

- **User nắm business insight tốt hơn Supporter.** Supporter không tranh luận nghiệp vụ mà đặt câu hỏi để làm rõ.
- **Supporter chịu trách nhiệm ba lớp tư duy:**
  - *Tư duy sản phẩm:* giải quyết đúng vấn đề, đúng người dùng, đo được thành công.
  - *Tư duy hệ thống:* nhận diện loại hệ thống và các năng lực nền tảng user dễ bỏ sót.
  - *Tư duy kiến trúc:* khả thi, an toàn, vận hành và bảo trì được.
- Supporter không chép nguyên lời user thành yêu cầu, và không để AI tự mở rộng phạm vi.

```
B0 Phân loại → B1 Khai thác yêu cầu → B2 Tổng hợp và chốt phạm vi → B3 Bàn giao sang triển khai
```

## 1. B0 — Phân loại người được hỗ trợ và sản phẩm

Trước khi hỏi về tính năng, xác định rõ đang hỗ trợ ai và đang làm loại sản phẩm gì.

| Tiêu chí | Giá trị | Ảnh hưởng tới cách làm |
|---|---|---|
| Năng lực kỹ thuật | Non-technical / Technical | Non-technical: Supporter giữ toàn bộ quyết định kỹ thuật, AI giao tiếp bằng lời thường. Technical: user tự đọc và rà soát `DESIGN.md` |
| Chủ thể | Cá nhân / Doanh nghiệp | Quyết định hướng xác thực (VC-S03) và mức hồ sơ (VC-S02) |
| Phạm vi sử dụng | Internal / External | Internal: tự deploy Coolify, dùng Fado SSO. External: không tự deploy, hồ sơ đầy đủ hơn, rà soát pháp lý về dữ liệu cá nhân |
| Cấp người dùng (internal) | BOD / Quản lý bộ phận / Nhân viên | BOD: dashboard, báo cáo, xem toàn bộ, ít thao tác. Quản lý: phê duyệt, theo dõi đội. Nhân viên: nhập liệu hằng ngày, cần nhanh và dùng tốt trên điện thoại |
| Loại sản phẩm | Phần mềm (Web, PWA) / Tool / Skill | Mặc định Web. PWA khi cần dùng như app trên điện thoại. Desktop hoặc app native chỉ khi có lý do bắt buộc |

**Mường tượng sản phẩm:** kết thúc B0, Supporter phải trả lời được ba câu: sản phẩm thuộc loại nào, ai dùng, thành công trông như thế nào.

## 2. B1 — Chọn cách khai thác yêu cầu

| Cách | Phù hợp khi | Đầu ra | Ưu điểm | Hạn chế |
|---|---|---|---|---|
| **1. Hỏi đáp trực tiếp** | Mức Xanh; cá nhân hoặc nhóm nhỏ; user sắp xếp được 30 phút | Bản draft → AI sinh `SPEC.md` gọn | Nhanh, nắm được ngữ cảnh | Phụ thuộc kỹ năng đặt câu hỏi của Supporter |
| **2. Phiếu câu hỏi (Quiz)** | Nhiều user cùng dạng nhu cầu; khó xếp lịch; cần chuẩn hoá đầu vào | Bộ câu trả lời → AI sinh `SPEC.md` gọn | Chuẩn hoá, user tự làm trong 10 phút | Khó khai thác ngoại lệ, cần hỏi bổ sung |
| **3. Trợ lý AI BA** | Mức Vàng hoặc Đỏ; cần BRD và ước lượng | BRD → Human review nhanh → `SPEC.md` | Đầy đủ, có ước lượng, rủi ro, câu hỏi mở | BRD dài, phải rà kỹ các mục `[Giả định]` |

### 2.1 Cách 1 — Hỏi đáp trực tiếp

1. Mục tiêu một câu.
2. Người dùng và việc của họ: ai mở sản phẩm, làm gì, làm xong thấy gì.
3. Quy trình hiện tại và điểm đau: đang dùng công cụ gì, mất bao lâu, sai ở đâu.
4. Dữ liệu mẫu: 3–5 dòng thật đã ẩn thông tin nhạy cảm.
5. Ba quyết định nền tảng: lưu dữ liệu, đăng nhập, lưu tệp.
6. Ghi draft theo khung dưới, gửi AI sinh `SPEC.md` (prompt P-03, P-04).

```markdown
# Draft yêu cầu — [Tên dự án]
Người yêu cầu: [tên, bộ phận] · Ngày: [YYYY-MM-DD] · Supporter: [tên]
Phân loại (B0): [non-tech/tech] · [cá nhân/doanh nghiệp] · [internal/external] · [BOD/quản lý/nhân viên] · [Web/PWA/Tool/Skill]
Mục tiêu: [một câu]
Người dùng: [vai trò — số lượng — việc chính]
Quy trình hiện tại: [mô tả] · Điểm đau: [mô tả, kèm số liệu nếu có]
Chức năng mong muốn: [liệt kê theo lời user]
Dữ liệu: [đối tượng và trường chính] · Dữ liệu cũ cần chuyển: [có/không, nguồn]
Đăng nhập: [hướng 1 / 2A / 2B] · Lưu tệp: [có/không] · Tích hợp: [không / tên hệ thống]
Ràng buộc: [thời hạn, quy định, hạ tầng] · Mức khả thi dự kiến: [1–4]
Câu hỏi còn mở: [liệt kê]
```

### 2.2 Cách 2 — Phiếu câu hỏi

Gửi phiếu dưới đây cho user (Google Form, file hoặc chat). Các câu đánh dấu ★ dùng trực tiếp cho đánh giá khả thi ở mục 5.

| # | Câu hỏi | Lựa chọn |
|---|---|---|
| 1 | Sản phẩm giúp bạn làm việc gì? | Trả lời một câu |
| 2 ★ | Ai sẽ dùng? | Chỉ tôi · Nhân viên bộ phận tôi · Nhiều bộ phận · Khách hàng hoặc đối tác bên ngoài |
| 3 ★ | Khoảng bao nhiêu người dùng? | 1 · 2–20 · 21–50 · 51–500 · Trên 500 |
| 4 | Hiện bạn đang làm việc này bằng gì? | Excel, Google Sheets · Giấy tờ · Email, Zalo · Phần mềm khác: ___ |
| 5 ★ | Sản phẩm có cần ghi nhớ thông tin không? | Không · Có, ít · Có, nhiều và cần báo cáo |
| 6 ★ | Mỗi người được thấy dữ liệu thế nào? | Ai cũng thấy hết · Chỉ thấy của mình · Quản lý thấy của cả đội · Phức tạp hơn: ___ |
| 7 | Có bước duyệt không? | Không · Một cấp · Nhiều cấp |
| 8 | Có tải ảnh hoặc tệp lên không? | Không · Ảnh · Tài liệu, chứng từ |
| 9 | Có cần gửi thông báo không? | Không · Email · Telegram, Zalo · Trong ứng dụng |
| 10 ★ | Có cần kết nối với hệ thống khác không? | Không · Có: ___ · Không rõ |
| 11 ★ | Có liên quan tới tiền, thanh toán hoặc dữ liệu nhạy cảm không? | Không · Có: ___ |
| 12 | Dùng chủ yếu trên thiết bị nào? | Máy tính · Điện thoại · Cả hai |
| 13 | Có cần xuất báo cáo hoặc Excel không? | Không · Có: ___ |
| 14 | Bạn mong có bản dùng thử khi nào? | ___ |
| 15 | Ví dụ dữ liệu, biểu mẫu, ảnh chụp đang dùng | Dán hoặc đính kèm |

### 2.3 Cách 3 — Trợ lý AI BA

Vận hành theo [05-tro-ly-ba/README.md](../05-tro-ly-ba/README.md). Sau khi có BRD, Supporter rà nhanh trước khi chuyển thành `SPEC.md`:

- [ ] Phạm vi trong và ngoài (BRD mục 2.4) khớp với điều user thực sự cần.
- [ ] Mọi mục `[Giả định]` đã được user xác nhận hoặc gạch bỏ.
- [ ] Phân quyền (BRD mục 4.3) rõ từng vai trò và phạm vi dữ liệu.
- [ ] Quy tắc nghiệp vụ (BRD mục 4.4) có ví dụ số cụ thể.
- [ ] Câu hỏi mở (BRD mục 7) có người trả lời và hạn trả lời.
- [ ] Ước lượng phù hợp với cách triển khai thực tế (vibecode hay đội phát triển).

## 3. B2 — Tổng hợp, rà soát và chốt phạm vi

| Hạng mục | Câu hỏi kiểm tra | Ghi vào `SPEC.md` |
|---|---|---|
| Tổng hợp | Đã gộp mọi nguồn: lời user, phiếu, BRD, tài liệu đính kèm? | Toàn bộ |
| Review | User đã đọc lại và xác nhận bằng lời của chính họ? | Trạng thái tài liệu |
| Sửa đổi | Mọi mâu thuẫn đã được user chốt, không do Supporter tự chọn? | Mục 12 |
| Phạm vi | Giai đoạn 1 tối đa 5 chức năng P0? Ngoài phạm vi đã ghi rõ? | Mục 4 |
| Ràng buộc | Thời hạn, ngân sách, hạ tầng bắt buộc (Coolify, Fado SSO), quy định pháp lý | Mục 10 |
| Hạn chế | Điều chấp nhận chưa làm được ở giai đoạn 1 (không chạy ngoại tuyến, không đồng bộ hai chiều…) | Mục 4 |
| Giới hạn | Ngưỡng số người dùng, dung lượng tệp, khối lượng dữ liệu | Mục 10 |

### 3.1 Quy tắc chống over-scope

1. Mọi gợi ý của AI phải được xếp ưu tiên P0, P1 hoặc P2. Chỉ P0 vào giai đoạn 1.
2. Chức năng không có trong phạm vi được ghi vào mục "Ý tưởng chưa xếp giai đoạn" của `BACKLOG.md`, không triển khai.
3. Thay đổi phạm vi giữa chừng: Supporter đánh giá lại khả thi, user duyệt, cập nhật `SPEC.md` rồi mới làm.
4. Danh sách năng lực nền tảng ở mục 4 là danh sách để **hỏi**, không phải để **làm hết**.
5. Ưu tiên giải pháp đơn giản nhất đáp ứng P0: xuất Excel trước dashboard, một cấp duyệt trước nhiều cấp, web trước app.

### 3.2 Phương án triển khai

Kết thúc B2, Supporter chốt và ghi vào `SPEC.md` hoặc `DESIGN.md`: loại sản phẩm, mức khả thi, hướng xác thực (VC-S03), có lưu tệp hay không, mức hồ sơ (VC-S02), các mốc giai đoạn 1, người rà soát và các điểm dừng chờ duyệt.

## 4. Nhận diện loại hệ thống

User thường mô tả bằng danh sách tính năng, trong khi thực chất đó là một loại hệ thống đã có tên. Mỗi loại kéo theo năng lực nền tảng mà user dễ quên nhắc.

| Dấu hiệu trong lời user | Loại hệ thống | Năng lực nền tảng cần hỏi |
|---|---|---|
| Đăng bài, sửa bài, gắn ảnh, duyệt trước khi hiển thị | CMS | Mô hình nội dung, vòng đời (nháp, chờ duyệt, xuất bản), phiên bản, quản lý ảnh và tệp, danh mục và thẻ, người soạn và người duyệt |
| Lưu khách hàng, ghi lại từng lần liên hệ, giao việc chăm sóc | CRM | Hồ sơ khách, lịch sử tương tác, cơ hội bán hàng, nhắc việc, phân quyền theo người phụ trách, báo cáo |
| Nhận đơn, theo dõi trạng thái, quản lý tồn | Quản lý đơn hàng và kho | Trạng thái đơn, số lượng tồn, lịch sử nhập xuất, xuất Excel, phân quyền |
| Bán hàng trên mạng, giỏ hàng, thanh toán | Thương mại điện tử | Danh mục sản phẩm, giỏ hàng, đơn hàng, khuyến mãi, thanh toán (bắt buộc rà soát kỹ thuật) |
| Gửi đề nghị, quản lý duyệt một hoặc nhiều cấp | Quy trình phê duyệt | Biểu mẫu đề nghị, chuỗi duyệt, trạng thái, thông báo, nhật ký thao tác |
| Thu thập thông tin từ người ngoài rồi xem lại | Biểu mẫu và quản lý phản hồi | Chống gửi trùng, chống spam, xuất dữ liệu, bảo vệ thông tin cá nhân |
| Xem số liệu, biểu đồ, báo cáo | Dashboard và báo cáo | Nguồn dữ liệu, bộ lọc thời gian, ai được xem gì, xuất file |
| Khoá học, học viên, bài kiểm tra | LMS | Quản lý khoá học, ghi danh, theo dõi tiến độ, bài kiểm tra, chứng chỉ |
| Đặt lịch, giữ chỗ, đặt phòng | Booking | Lịch trống, giữ chỗ, chống đặt trùng, nhắc lịch, quy định huỷ |
| Kho, mua, bán, kế toán, nhân sự liên thông | ERP | Các phân hệ liên thông, dữ liệu gốc dùng chung, phân quyền theo phòng ban, báo cáo tổng hợp |
| Gom dữ liệu từ nhiều nguồn, làm sạch, chia sẻ | Nền tảng quản lý dữ liệu | Thu thập đa nguồn, làm sạch và chuẩn hoá, phân quyền, nhật ký thay đổi, xuất dữ liệu |

> Sản phẩm giống nhiều loại cùng lúc (ví dụ vừa CMS vừa CRM) thường thuộc mức Vàng trở lên: chia giai đoạn theo từng loại. ERP luôn ở mức Đỏ.

## 5. Đánh giá khả thi

Dùng ma trận sáu yếu tố tại **VC-U01 mục 3** (cùng ngưỡng), quy đổi sang bốn mức:

| Mức | Điều kiện | Khả thi tự vibecode (ước tính) | Hành động của Supporter |
|---|---|---|---|
| **1 · Xanh** | Mọi yếu tố ở cột "Tự làm được" | 70–100% | User tự làm theo VC-U01; Supporter hỗ trợ khi được gọi |
| **2 · Vàng** | Có yếu tố ở cột "Làm theo giai đoạn" | 50–70% | Làm MVP nhỏ, chia giai đoạn; rà `DESIGN.md` và phân quyền trước khi dùng dữ liệu thật |
| **3 · Đỏ** | Có yếu tố ở cột "Cần hỗ trợ kỹ thuật" | 20–50% | Cùng thiết kế từ đầu; dùng Cách 3 (BRD); cân nhắc chuyển đội phát triển |
| **4 · Không khả thi** | Vi phạm pháp luật hoặc chính sách bảo mật, hoặc không thể thực hiện với nguồn lực hiện có | — | Từ chối, giải thích lý do, đề xuất hướng thay thế nếu có |

**Yếu tố làm tăng rủi ro** (cân nhắc nâng một mức): user non-technical làm sản phẩm external; thời hạn gấp; dữ liệu cũ lớn cần chuyển đổi; quy trình nghiệp vụ chưa thống nhất giữa các bộ phận.

## 6. B3 — Điều kiện bàn giao sang triển khai

Chỉ chuyển sang Bước 3 của user (lập hồ sơ, dựng bản thử) khi đủ:

- [ ] `SPEC.md` đã được user duyệt.
- [ ] Đã ghi mức khả thi và lý do.
- [ ] Đã chốt hướng xác thực và có lưu tệp hay không.
- [ ] Đã chọn mức hồ sơ theo quy mô (VC-S02 mục 3).
- [ ] Giai đoạn 1 tối đa 5 chức năng P0, mỗi chức năng có tiêu chí nghiệm thu.
- [ ] Không còn câu hỏi mở chặn giai đoạn 1.
- [ ] Đã xác định người duyệt và đầu mối phía user.

| Phiên bản | Ngày | Tác giả | Thay đổi |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản ban hành đầu tiên |
