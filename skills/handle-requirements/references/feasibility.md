# Feasibility — Khả thi pháp lý, năm khía cạnh hai phía và khả năng làm được (%)

Quy tắc chung với FDVC-S01 §V. Đánh giá khả thi theo **căn cứ**, không theo cảm tính, và **theo từng yêu cầu**:

```
§0 Gate pháp lý → §1 Năm khía cạnh × hai phía → §2 Kết luận từng REQ → §3 Phương án, win-win
                → §4–7 Mức A–E, % làm được, cách nâng % → §8 Thu hồi vốn → §9 Trình bày
```

Kết luận cấp dự án chỉ có hai trạng thái:

- **Ngưng:** chỉ khi dự án không qua Gate pháp lý (§0).
- **Triển khai được:** mọi dự án còn lại, từ nhỏ, vừa đến lớn, kèm điều kiện. Con số % thấp, thu hồi vốn chậm hay phạm vi lớn **không phải lý do dừng**; chúng cho biết cần chia việc, chia phase và chọn người làm thế nào.

Phạm vi lớn cũng **không phải lý do bỏ phân tích**. Phạm vi càng lớn càng cần PROPOSAL đầy đủ, vì đó là đầu vào để Supporter quyết định chia phase và giao phần nào cho ai.

## 0. Gate pháp lý — bắt buộc ngưng

Kiểm tra **ngay từ lượt đầu**, trước khi hỏi chi tiết. Nếu **mục đích hoặc chức năng cốt lõi** của dự án thuộc một nhóm dưới đây thì **ngưng**: không hỏi tiếp, không ghi PROPOSAL, không chấm %.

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
- **Mục đích hợp pháp, một chức năng sai luật** (ví dụ lưu ảnh CCCD mà không xin đồng ý, gửi dữ liệu khách hàng ra ngoài): **không ngưng**. Yêu cầu đó kết luận Cần điều chỉnh (mức E, §2 và §4), kèm phương án làm đúng luật.
- **Chưa rõ mục đích:** hỏi lại mục đích sử dụng, dữ liệu xử lý, người dùng cuối. Vẫn chưa rõ thì tạm dừng, nói user cần Technical Supporter xác nhận trước khi đi tiếp. Không tự cho qua.
- **Khi ngưng:** nói ngắn gọn, lịch sự, bằng câu đời thường: thuộc nhóm nào, một câu lý do, và việc tiếp theo là liên hệ Technical Supporter. Không gợi ý cách lách, đổi tên hay chia nhỏ yêu cầu để đi tiếp. Không ghi file PROPOSAL.
- **Ngoài các nhóm trên, không có lý do nào để ngưng.**

Ví dụ câu khi ngưng: *"Mình không hỗ trợ được yêu cầu này, vì công cụ dùng để thu thập thông tin cá nhân của người khác khi họ không biết, thuộc nhóm vi phạm pháp luật về dữ liệu cá nhân. Nếu bạn nghĩ mình hiểu sai mục đích, bạn liên hệ Technical Supporter để được xem lại nhé."*

## 1. Năm khía cạnh khả thi, xét từ hai phía

Đánh giá cho cả dự án, rồi kết luận cho từng yêu cầu (§2). Mỗi khía cạnh xét từ **phía tổ chức thụ hưởng** (người yêu cầu, người dùng: giá trị nhận được, khả năng tiếp nhận) và **phía dự án** (đội thực hiện: năng lực, công sức, trợ giúp cần thêm từ bên ngoài).

| Khía cạnh | Câu hỏi | Phía tổ chức thụ hưởng | Phía dự án | Lấy căn cứ từ |
|---|---|---|---|---|
| **Kinh tế** | Phần mềm giúp ích gì cho người dùng, tổ chức? Lợi ích có xứng chi phí? | MOV: vấn đề nào giảm, hiện tại → mục tiêu | Công sức, chi phí; thu hồi vốn (§8) | Nhóm 1, 2 câu hỏi; estimation.md |
| **Vận hành** | Kết hợp được với thiết bị, hệ thống, quy trình hiện tại để chạy tốt không? | Người dùng, thiết bị, mức thay đổi quy trình, sẵn sàng thay đổi, ai vận hành sau go-live | Hạ tầng chuẩn công ty (Fado SSO, Coolify, RustFS), hỗ trợ sau phát hành | Nhóm 0, 2, 5 |
| **Kỹ thuật** | Hiện thực được với công nghệ, năng lực hiện có trong giới hạn chi phí và thời gian? | Dữ liệu đầu vào, hệ thống cần kết nối, tài liệu của chúng | Mức A–E và % vibecode (§4–5); phần cần Technical Supporter / đội phát triển | Nhóm 3, 4, 5, 6 |
| **Kế hoạch** | Có kế hoạch khả thi cho mọi yêu cầu về thời gian, chi phí, nguồn lực? | Mốc mong muốn; thời gian người dùng tham gia thử, nghiệm thu | Ước lượng, phase, người làm | Nhóm 1, 7, 8 |
| **Chính trị – xã hội** | Có gây hại, hiệu ứng lề nào không? | Ảnh hưởng tới nhân viên, khách hàng, quy định nội bộ, vai trò bị thay đổi | Pháp lý, dữ liệu cá nhân, bảo mật (§0; sai luật → Cần điều chỉnh) | Nhóm 0, 5 |

- **Đánh giá mỗi khía cạnh:** `Đạt` / `Có điều kiện` (nói điều kiện gì, ai đáp ứng, khi nào) / `Chưa đạt` (lý do và cách khắc phục).
- **Căn cứ bắt buộc:** lời user, số liệu, tài liệu. Tự suy ra gắn `[Giả định]`; thiếu số liệu ghi `[Chưa xác nhận]` và thêm câu hỏi mở. Không ghi ý chung chung kiểu "giúp tăng hiệu quả", "hiện đại hoá quy trình".
- **Thiếu MOV** không làm ngưng dự án, nhưng khía cạnh Kinh tế là `Có điều kiện` cho tới khi có số liệu, và là câu hỏi mở bắt buộc trước khi Verified.

## 2. Kết luận theo từng yêu cầu

| Kết luận | Khi nào | Ghi kèm |
|---|---|---|
| **Khả thi** | Mọi khía cạnh liên quan tới REQ đều Đạt từ cả hai phía | Phương án, mức A–E, phase |
| **Khả thi có điều kiện** | Cần trợ giúp bên ngoài (Supporter, đội phát triển), chờ số liệu hoặc tài liệu, dời phase, hoặc cần người yêu cầu đổi thói quen | Điều kiện cụ thể, ai đáp ứng, khi nào; chưa đáp ứng thì đưa sang phase sau |
| **Cần điều chỉnh** | Dạng hiện tại sai luật hoặc sai chính sách bảo mật (mức E), mâu thuẫn quy trình, hoặc không có dữ liệu để làm | Phương án thay thế đã điều chỉnh, chấm lại mức theo dạng mới |

Kết luận cấp dự án: **Triển khai được** (kèm điều kiện) cho mọi dự án đã qua §0. Một hay nhiều REQ "Cần điều chỉnh" không làm dự án ngưng.

## 3. Phương án và đàm phán win-win

- **Mỗi REQ có ít nhất một phương án khả thi.** REQ đơn giản (mức A) ghi "Làm trực tiếp". REQ mức C, D, E có từ hai phương án, kể cả phương án không cần phần mềm (đổi quy trình, công cụ có sẵn) khi phù hợp.
- **Cân giá trị với chi phí:** đặt MOV của REQ cạnh công sức, người làm, rủi ro. Phương án đề xuất là phương án hai phía cùng chấp nhận được, không phải phương án rẻ nhất hay đầy đủ nhất.
- **Trình bày để user chọn**, bằng lời đời thường: *"Có hai cách: (A) xuất Excel mỗi tuần để kế toán nhập MISA, làm được ngay; (B) tự động gửi sang MISA, cần anh/chị hỗ trợ kỹ thuật và tài liệu kết nối của MISA. Mình đề xuất A cho giai đoạn đầu, B để giai đoạn sau."*
- User chưa chọn: ghi phương án đề xuất kèm `[Giả định]`. Chưa thống nhất được: câu hỏi mở kèm người quyết (nghiệp vụ → người yêu cầu; kỹ thuật, bảo mật, chi phí hạ tầng → Technical Supporter).

## 4. Chấm từng hạng mục (khía cạnh Kỹ thuật, phía dự án)

Liệt kê **toàn bộ** hạng mục trong phạm vi user nêu, kể cả các phase sau: mọi yêu cầu `REQ-xx` (theo phương án đã chọn), cộng các hạng mục nền tảng (khởi tạo, đăng nhập và phân quyền, từng hệ thống tích hợp, chuyển dữ liệu cũ, thông báo, phát hành). Mỗi hạng mục chọn một mức:

| Mức | Dấu hiệu | Vibecode làm được | Giá trị dùng để tính |
|---|---|---|---|
| **A — Làm trực tiếp** | Danh sách, form, màn hình chi tiết, báo cáo đơn giản, xuất Excel, duyệt 1–2 cấp, thông báo trong ứng dụng hoặc email, đăng nhập Fado SSO theo skill `init-project` | 90–100% | 95% |
| **B — Làm được, Supporter rà** | Phân quyền theo phạm vi dữ liệu, công thức tiền / tồn kho / hoa hồng, duyệt nhiều cấp có rẽ nhánh, import dữ liệu cũ, dữ liệu nhạy cảm (lương, nhân sự), dashboard nhiều nguồn | 70–85% | 75% |
| **C — Supporter cùng làm** | Tích hợp hệ thống có API, đồng bộ hai chiều, cập nhật tức thời (real-time), trên 500 người dùng cùng lúc, tệp lớn, lịch chạy tự động phức tạp | 40–60% | 50% |
| **D — Đội phát triển làm chính** | Thanh toán online, app cài máy hoặc app trên cửa hàng ứng dụng, người dùng ngoài công ty (đăng ký, đăng nhập cho người ngoài, tách dữ liệu giữa tổ chức), hệ thống cũ không có API, AI/ML riêng, nghiệp vụ đòi chuẩn mực chuyên ngành (kế toán, y tế) | 10–30% | 20% |
| **E — Cần điều chỉnh yêu cầu** | Dự án hợp pháp (đã qua §0) nhưng dạng hiện tại của hạng mục này vi phạm pháp luật hoặc chính sách bảo mật công ty | 0% ở dạng hiện tại | 0% |

- Mức D vẫn có phần vibecode làm được: bản chạy thử để chốt nghiệp vụ, màn hình quản trị nội bộ, báo cáo nội bộ. Ghi rõ phần đó.
- Mức E (kết luận Cần điều chỉnh) không làm dừng cả dự án (chỉ §0 mới làm dừng): ghi lý do, đề xuất cách điều chỉnh (ví dụ ẩn thông tin cá nhân, xin đồng ý, đổi cách lưu), rồi chấm lại hạng mục theo dạng đã điều chỉnh. Các hạng mục khác vẫn chấm bình thường.
- Chưa đủ thông tin để chọn mức: chọn mức nặng hơn, gắn `[Chưa xác nhận]`, và đưa vào câu hỏi mở.

## 5. Tính khả năng tổng

```
Khả năng làm được = Σ (giá trị % của hạng mục × công sức hạng mục) / Σ công sức
```

- **Công sức** lấy điểm giữa khoảng ở bảng ước lượng ([estimation.md](estimation.md)): phiên vibecode (S, M) hoặc man-days (L). Dùng cùng một đơn vị cho mọi hạng mục.
- Tính **hai con số**: Phase 1 và Toàn bộ phạm vi. Dự án một phase thì hai số trùng nhau.
- **Trừ điểm rủi ro**, mỗi yếu tố trừ 5 điểm, tối đa trừ 20: deadline gấp; dữ liệu cũ lớn cần chuyển; quy trình chưa thống nhất giữa các bộ phận; còn từ 3 câu hỏi mở ảnh hưởng tới phạm vi.
- Làm tròn tới 5%.

**Ví dụ:** Phase 1 có khởi tạo 1,5 phiên (A), 3 chức năng form/danh sách 4,5 phiên (A), phân quyền theo phòng ban 2 phiên (B), tích hợp MISA 4,5 phiên (C).
(1,5×95 + 4,5×95 + 2×75 + 4,5×50) / 12,5 = 75,6% → trừ 5 (dữ liệu cũ lớn) = 70,6% → **70%**.

## 6. Quy đổi mức màu và cách làm

| Khả năng | Màu | Cách làm khuyến nghị |
|---|---|---|
| 85–100% | 🟢 Xanh | User tự làm theo FDVC-G01; Supporter hỗ trợ khi cần |
| 70–84% | 🟢 Xanh | User tự làm; Supporter rà các hạng mục mức B trước khi dùng dữ liệu thật |
| 50–69% | 🟡 Vàng | Chia phase: Phase 1 gom hạng mục A, B; Supporter cùng thiết kế hạng mục C |
| 30–49% | 🔴 Đỏ | Supporter cùng thiết kế từ đầu; vibecode làm hạng mục A, B (thường là màn hình nội bộ, quản trị); hạng mục C, D cần Supporter hoặc đội phát triển |
| Dưới 30% | 🔴 Đỏ | Vibecode làm bản chạy thử để chốt nghiệp vụ và các hạng mục A; đội phát triển làm sản phẩm chính, dùng chính PROPOSAL và BRD làm đầu vào |

Màu chỉ là nhãn rút gọn; con số % và bảng hạng mục mới là kết quả đánh giá.

## 7. Cách nâng khả năng

Luôn đề xuất 1–3 cách nâng % nếu có, kèm số % ước tính sau khi đổi. Ví dụ:

- Xuất / nhập Excel thay cho tích hợp tự động (C → A).
- Đồng bộ một chiều thay cho hai chiều (C → B).
- Duyệt một cấp trước, nhiều cấp ở phase sau.
- Nhân viên tạo mã QR hoặc link thanh toán gửi khách, tự ghi nhận đã trả, thay cho cổng thanh toán cho khách (D → A, B).
- Bản web dùng tốt trên điện thoại (PWA) thay cho app trên cửa hàng ứng dụng (D → A).

User quyết định có đổi hay không; chưa đồng ý thì giữ đánh giá theo yêu cầu gốc và ghi phương án ở §1.3 PROPOSAL.

## 8. Thu hồi vốn (khía cạnh Kinh tế, phía dự án)

```
Chi phí xây dựng     = công sức (điểm giữa ước lượng) × đơn giá
Lợi ích ròng / tháng = giờ công tiết kiệm × đơn giá giờ + chi phí sai sót giảm + doanh thu tăng thêm − chi phí vận hành / tháng
Thời gian thu hồi    = Chi phí xây dựng / Lợi ích ròng mỗi tháng
```

Đọc: đến 6 tháng **Nhanh** · trên 6 đến 12 tháng **Trung bình** · trên 12 tháng **Chậm**. Đơn giá giờ, đơn giá man-day, chi phí vận hành do Supporter hoặc PM cung cấp: user không đưa thì không tự đặt, ghi `[Chưa xác nhận — cần đơn giá từ Supporter]` và vẫn ghi phần đã có (giờ tiết kiệm mỗi tháng, công sức). Thu hồi chậm không làm dừng dự án; ghi lại để Supporter và người duyệt xếp ưu tiên hoặc thu hẹp Phase 1.

## 9. Cách trình bày trong PROPOSAL

- **Tóm tắt đề xuất** một dòng: `Triển khai được — Phase 1: 70% · Toàn bộ: 55% làm được bằng vibecode (🟢 Xanh); điều kiện: Supporter làm cùng tích hợp MISA`.
- **§1.3** bảng phương án; **§1.4** bảng năm khía cạnh và bảng kết luận từng REQ (mức A–E, kết luận, điều kiện, phase); **§1.5** bảng ước lượng có cột Mức và %:

| Hạng mục | Chi tiết | Công sức | Mức | Vibecode làm được |
|---|---|---|---|---|
| REQ-01 Tạo đơn | Form + validate | 1–2 phiên | A | 95% |
| REQ-05 Tích hợp MISA (phương án B) | Đẩy chứng từ một chiều | 3–6 phiên | C | 50% |
| **Phase 1** | | **? – ?** | | **70%** (đã trừ 5: dữ liệu cũ lớn) |
| **Toàn bộ phạm vi** | | **? – ?** | | **55%** |

Khi nói chuyện với user, dùng câu đời thường: *"Với phạm vi này, mình đánh giá phần bạn tự làm cùng AI được khoảng 70%. Phần kết nối MISA cần anh/chị hỗ trợ kỹ thuật làm cùng."* Không dùng các câu "không làm được", "ngoài khả năng", "không khả thi" cho dự án đã qua §0.
