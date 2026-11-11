# Feasibility — Khả thi pháp lý, giá trị dự án và khả năng làm được (%)

Quy tắc chung với FDVC-S01 §V. Đánh giá khả thi theo **căn cứ**, không theo cảm tính, qua bốn lớp:

```
§0 Gate pháp lý → §1 Vai trò & MOV, SWOT, thu hồi vốn → §2–4 % khả năng làm được → §5 cách nâng %
```

Kết luận chỉ có hai trạng thái:

- **Ngưng:** chỉ khi dự án không qua Gate pháp lý (§0).
- **Triển khai được:** mọi dự án còn lại, từ nhỏ, vừa đến lớn, tuỳ theo nhu cầu và giới hạn cho phép. Con số % thấp, thu hồi vốn chậm hay phạm vi lớn **không phải lý do dừng**; chúng cho biết cần chia việc, chia phase và chọn người làm thế nào.

Phạm vi lớn cũng **không phải lý do bỏ phân tích**. Phạm vi càng lớn càng cần BRD đầy đủ, vì đó là đầu vào để Supporter quyết định chia phase và giao phần nào cho ai.

## 0. Gate pháp lý — bắt buộc ngưng

Kiểm tra **ngay từ lượt đầu**, trước khi hỏi chi tiết. Nếu **mục đích hoặc chức năng cốt lõi** của dự án thuộc một nhóm dưới đây thì **ngưng**: không hỏi tiếp, không ghi BRD, không chấm %.

| Nhóm | Ví dụ |
|---|---|
| Quân sự, quốc phòng, vũ khí | Điều khiển, theo dõi, mua bán vũ khí, khí tài; phần mềm phục vụ hoạt động quân sự |
| Bí mật nhà nước, an ninh quốc gia | Lưu trữ, xử lý, khai thác thông tin thuộc danh mục bí mật nhà nước hoặc phục vụ hoạt động an ninh |
| Lừa đảo, gian lận | Giả mạo tổ chức, cá nhân; sổ sách kép để trốn thuế; làm giả chứng từ, hoá đơn, đánh giá |
| Hàng hoá, dịch vụ bị cấm | Cờ bạc, cá cược trái phép; buôn bán hàng cấm; rửa tiền; huy động vốn trái phép, đa cấp bất chính |
| Xâm phạm dữ liệu cá nhân, quyền riêng tư | Thu thập, mua bán dữ liệu cá nhân không có căn cứ pháp lý; theo dõi, giám sát người khác lén lút |
| Tấn công, vượt rào bảo mật | Xâm nhập hệ thống trái phép, phát tán mã độc, bẻ khoá, vượt qua cơ chế bảo vệ của bên khác |
| Xâm phạm sở hữu trí tuệ | Crack phần mềm, phân phối trái phép nội dung có bản quyền |
| Vi phạm pháp luật khác | Mọi mục đích trái pháp luật Việt Nam hoặc pháp luật nơi sản phẩm vận hành |

- **Xét mục đích, không xét từ khoá.** Chấm công có thông báo và được nhân viên đồng ý là hợp pháp; đọc lén tin nhắn nhân viên là vi phạm.
- **Mục đích hợp pháp, một chức năng sai luật** (ví dụ lưu ảnh CCCD mà không xin đồng ý, gửi dữ liệu khách hàng ra ngoài): **không ngưng**. Chấm chức năng đó mức E ở §2, đề xuất cách làm đúng luật.
- **Chưa rõ mục đích:** hỏi lại mục đích sử dụng, dữ liệu xử lý, người dùng cuối. Vẫn chưa rõ thì tạm dừng, nói user cần Technical Supporter xác nhận trước khi đi tiếp. Không tự cho qua.
- **Khi ngưng:** nói ngắn gọn, lịch sự, bằng câu đời thường: thuộc nhóm nào, một câu lý do, và việc tiếp theo là liên hệ Technical Supporter. Không gợi ý cách lách, đổi tên hay chia nhỏ yêu cầu để đi tiếp. Không ghi file BRD.
- **Ngoài các nhóm trên, không có lý do nào để ngưng.**

Ví dụ câu khi ngưng: *"Mình không hỗ trợ được yêu cầu này, vì công cụ dùng để thu thập thông tin cá nhân của người khác khi họ không biết, thuộc nhóm vi phạm pháp luật về dữ liệu cá nhân. Nếu bạn nghĩ mình hiểu sai mục đích, bạn liên hệ Technical Supporter để được xem lại nhé."*

## 1. Giá trị dự án: MOV, SWOT, thu hồi vốn

Ghi vào BRD mục 6.5. Mọi nội dung lấy từ lời user, số liệu hoặc tài liệu; tự suy ra thì gắn `[Giả định]`, thiếu thì `[Chưa xác nhận]` và đưa vào Câu hỏi còn mở. **Không tự đặt con số.**

**1.1 Vai trò & MOV** (Measurable Organizational Value) — lấy từ mục 1.2 Business Background, 1.3 Business Objectives (BO-xx) và 1.7 Pain Points (PP-xx) của BRD:

- **Vấn đề** tổ chức đang gặp và **cải tiến** dự án mang lại.
- **Chỉ số MOV:** hiện tại → mục tiêu, đo khi nào.
- **Chuyển giao & deadline:** bàn giao gì, khi nào, để chứng minh MOV.

**1.2 SWOT** — mỗi dòng 1–3 ý, mỗi ý kèm căn cứ:

| Nhóm | Ghi gì | Để đánh giá |
|---|---|---|
| S | Đặc tính nổi bật mang lại giá trị (giải đúng vấn đề lớn, nhiều người hưởng lợi, dùng lại dữ liệu / hạ tầng có sẵn, quy trình đã rõ) | Mức hữu dụng |
| W | Hạn chế (phạm vi hưởng lợi hẹp, phụ thuộc một người, dữ liệu đầu vào kém, quy trình chưa thống nhất) | Mức hữu dụng |
| O | Lợi ích quy đổi được (giờ công tiết kiệm, sai sót giảm, doanh thu tăng, mở rộng cho bộ phận khác) | Thu hồi vốn |
| T | Chi phí, thời gian, độ phức tạp, rủi ro (lấy từ bảng ước lượng §2 và mục 6.4 Rủi ro) | Thu hồi vốn |

**Mức hữu dụng:** **Cao** khi có MOV đo được, ít nhất một ý S gắn trực tiếp với vấn đề chính, không ý W nào làm mất MOV · **Trung bình** khi có MOV nhưng chưa có số liệu hiện tại, hoặc W thu hẹp phạm vi hưởng lợi · **Thấp** khi chưa xác định được MOV.

**1.3 Thu hồi vốn:**

```
Chi phí xây dựng     = công sức (điểm giữa ước lượng) × đơn giá
Lợi ích ròng / tháng = giờ công tiết kiệm × đơn giá giờ + chi phí sai sót giảm + doanh thu tăng thêm − chi phí vận hành / tháng
Thời gian thu hồi    = Chi phí xây dựng / Lợi ích ròng mỗi tháng
```

Đọc: đến 6 tháng **Nhanh** · trên 6 đến 12 tháng **Trung bình** · trên 12 tháng **Chậm**. Đơn giá giờ, đơn giá man-day, chi phí vận hành do Supporter hoặc PM cung cấp: user không đưa thì không tự đặt, ghi `[Chưa xác nhận — cần đơn giá từ Supporter]` và vẫn ghi phần đã có (giờ tiết kiệm mỗi tháng, công sức). Thu hồi chậm không làm dừng dự án; ghi lại để Supporter và người duyệt xếp ưu tiên hoặc thu hẹp Phase 1.

## 2. Chấm từng hạng mục

Liệt kê **toàn bộ** hạng mục trong phạm vi user nêu, kể cả các phase sau: mọi chức năng `FR-xxx`, cộng các hạng mục nền tảng (khởi tạo, đăng nhập và phân quyền, từng hệ thống tích hợp, chuyển dữ liệu cũ, thông báo, phát hành). Mỗi hạng mục chọn một mức:

| Mức | Dấu hiệu | Vibecode làm được | Giá trị dùng để tính |
|---|---|---|---|
| **A — Làm trực tiếp** | Danh sách, form, màn hình chi tiết, báo cáo đơn giản, xuất Excel, duyệt 1–2 cấp, thông báo trong ứng dụng hoặc email, đăng nhập Fado SSO theo skill `init-project` | 90–100% | 95% |
| **B — Làm được, Supporter rà** | Phân quyền theo phạm vi dữ liệu, công thức tiền / tồn kho / hoa hồng, duyệt nhiều cấp có rẽ nhánh, import dữ liệu cũ, dữ liệu nhạy cảm (lương, nhân sự), dashboard nhiều nguồn | 70–85% | 75% |
| **C — Supporter cùng làm** | Tích hợp hệ thống có API, đồng bộ hai chiều, cập nhật tức thời (real-time), trên 500 người dùng cùng lúc, tệp lớn, lịch chạy tự động phức tạp | 40–60% | 50% |
| **D — Đội phát triển làm chính** | Thanh toán online, app cài máy hoặc app trên cửa hàng ứng dụng, người dùng ngoài công ty (đăng ký, đăng nhập cho người ngoài, tách dữ liệu giữa tổ chức), hệ thống cũ không có API, AI/ML riêng, nghiệp vụ đòi chuẩn mực chuyên ngành (kế toán, y tế) | 10–30% | 20% |
| **E — Cần điều chỉnh yêu cầu** | Dự án hợp pháp (đã qua §0) nhưng dạng hiện tại của hạng mục này vi phạm pháp luật hoặc chính sách bảo mật công ty | 0% ở dạng hiện tại | 0% |

- Mức D vẫn có phần vibecode làm được: bản chạy thử để chốt nghiệp vụ, màn hình quản trị nội bộ, báo cáo nội bộ. Ghi rõ phần đó.
- Mức E không làm dừng cả dự án (chỉ §0 mới làm dừng): ghi lý do, đề xuất cách điều chỉnh (ví dụ ẩn thông tin cá nhân, xin đồng ý, đổi cách lưu), rồi chấm lại hạng mục theo dạng đã điều chỉnh. Các hạng mục khác vẫn chấm bình thường.
- Chưa đủ thông tin để chọn mức: chọn mức nặng hơn, gắn `[Chưa xác nhận]`, và đưa vào Câu hỏi còn mở.

## 3. Tính khả năng tổng

```
Khả năng làm được = Σ (giá trị % của hạng mục × công sức hạng mục) / Σ công sức
```

- **Công sức** lấy điểm giữa khoảng ở bảng ước lượng ([estimation.md](estimation.md)): phiên vibecode (S, M) hoặc man-days (L). Dùng cùng một đơn vị cho mọi hạng mục.
- Tính **hai con số**: Phase 1 và Toàn bộ phạm vi. Dự án một phase thì hai số trùng nhau.
- **Trừ điểm rủi ro**, mỗi yếu tố trừ 5 điểm, tối đa trừ 20: deadline gấp; dữ liệu cũ lớn cần chuyển; quy trình chưa thống nhất giữa các bộ phận; còn từ 3 câu hỏi mở ảnh hưởng tới phạm vi.
- Làm tròn tới 5%.

**Ví dụ:** Phase 1 có khởi tạo 1,5 phiên (A), 3 chức năng form/danh sách 4,5 phiên (A), phân quyền theo phòng ban 2 phiên (B), tích hợp MISA 4,5 phiên (C).
(1,5×95 + 4,5×95 + 2×75 + 4,5×50) / 12,5 = 75,6% → trừ 5 (dữ liệu cũ lớn) = 70,6% → **70%**.

## 4. Quy đổi mức màu và cách làm

| Khả năng | Màu | Cách làm khuyến nghị |
|---|---|---|
| 85–100% | 🟢 Xanh | User tự làm theo FDVC-G01; Supporter hỗ trợ khi cần |
| 70–84% | 🟢 Xanh | User tự làm; Supporter rà các hạng mục mức B trước khi dùng dữ liệu thật |
| 50–69% | 🟡 Vàng | Chia phase: Phase 1 gom hạng mục A, B; Supporter cùng thiết kế hạng mục C |
| 30–49% | 🔴 Đỏ | Supporter cùng thiết kế từ đầu; vibecode làm hạng mục A, B (thường là màn hình nội bộ, quản trị); hạng mục C, D cần Supporter hoặc đội phát triển |
| Dưới 30% | 🔴 Đỏ | Vibecode làm bản chạy thử để chốt nghiệp vụ và các hạng mục A; đội phát triển làm sản phẩm chính, dùng chính BRD này làm đầu vào |

Màu chỉ là nhãn rút gọn; con số % và bảng hạng mục mới là kết quả đánh giá.

## 5. Cách nâng khả năng

Luôn đề xuất 1–3 cách nâng % nếu có, kèm số % ước tính sau khi đổi. Ví dụ:

- Xuất / nhập Excel thay cho tích hợp tự động (C → A).
- Đồng bộ một chiều thay cho hai chiều (C → B).
- Duyệt một cấp trước, nhiều cấp ở phase sau.
- Nhân viên tạo mã QR hoặc link thanh toán gửi khách, tự ghi nhận đã trả, thay cho cổng thanh toán cho khách (D → A, B).
- Bản web dùng tốt trên điện thoại (PWA) thay cho app trên cửa hàng ứng dụng (D → A).

User quyết định có đổi hay không; chưa đồng ý thì giữ đánh giá theo yêu cầu gốc và ghi phương án vào mục rủi ro.

## 6. Cách trình bày trong BRD

**Mục 6.5** ghi kết quả §0 và §1 theo template (Gate pháp lý, MOV, SWOT, mức hữu dụng, thu hồi vốn).

**Mục 1** một dòng: `Khả năng làm được bằng vibecode: 70% (🟢 Xanh) — Phase 1: 70% · Toàn bộ: 55%`, kèm một câu lý do.

**Mục 6.6** thêm cột Mức và % vào bảng ước lượng, rồi tóm tắt:

| Hạng mục | Chi tiết | Công sức | Mức | Vibecode làm được |
|---|---|---|---|---|
| FR-001 Tạo đơn | Form + validate | 1–2 phiên | A | 95% |
| Tích hợp MISA | Đẩy chứng từ một chiều | 3–6 phiên | C | 50% |
| **Phase 1** | | **? – ?** | | **70%** (đã trừ 5: dữ liệu cũ lớn) |
| **Toàn bộ phạm vi** | | **? – ?** | | **55%** |

- **Phần vibecode làm được:** [liệt kê hạng mục A, B và phần làm được của C, D]
- **Phần cần Supporter / đội phát triển:** [hạng mục, ai làm]
- **Cách nâng khả năng:** [1–3 đề xuất, % sau khi đổi]

Khi user nói chuyện, dùng câu đời thường: *"Với phạm vi này, mình đánh giá phần bạn tự làm cùng AI được khoảng 70%. Phần kết nối MISA cần anh/chị hỗ trợ kỹ thuật làm cùng."* Không dùng các câu "không làm được", "ngoài khả năng", "không khả thi" cho dự án đã qua §0.
