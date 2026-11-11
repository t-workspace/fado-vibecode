# Question Bank

Ngân hàng câu hỏi theo nhóm. Mỗi câu có nhãn quy mô: **[S]** hỏi cả ở dự án nhỏ, **[M]** từ cỡ vừa trở lên, **[L]** chỉ khi tiệm cận lớn. Đây là danh sách để chọn, không phải kịch bản đọc từ trên xuống: mỗi lượt chỉ chọn 2–4 câu quan trọng nhất còn chưa có câu trả lời.

## Mục lục
- Nhóm 0 — Hồ sơ dự án
- Nhóm 1 — Tổng quan
- Nhóm 2 — Quy trình hiện tại & vấn đề
- Nhóm 3 — Tính năng
- Nhóm 4 — Ba quyết định nền tảng
- Nhóm 5 — Phi chức năng
- Nhóm 6 — Quy tắc nghiệp vụ
- Nhóm 7 — Ưu tiên & phân phase
- Nhóm 8 — Hợp tác & nghiệm thu
- Giá trị mặc định đề xuất

---

## Nhóm 0 — Hồ sơ dự án

Quyết định cách đăng nhập, mức tài liệu và cách phát hành. Ở dự án nhỏ, lồng vào câu hỏi Nhóm 1 thay vì hỏi riêng.

- **[S]** Sản phẩm dùng **trong công ty** hay cho **khách hàng, đối tác bên ngoài**?
- **[S]** Bạn muốn dạng nào: trang web mở bằng link (mặc định), "app" trên điện thoại (PWA — web cài được như app, không qua cửa hàng ứng dụng), hay một công cụ nhỏ chạy theo lịch?
- **[M]** Người dùng chính là ai trong công ty: ban giám đốc (xem báo cáo), quản lý (duyệt, theo dõi đội), hay nhân viên (nhập liệu hằng ngày)?
- **[L]** Có bao nhiêu phòng ban dùng chung? Quy trình giữa các phòng ban đã thống nhất chưa?

## Nhóm 1 — Tổng quan

- **[S]** Bạn gọi sản phẩm này là gì (tên ngắn)?
- **[S]** Nó giúp giải quyết việc gì? Nếu không có nó thì hiện tại khó khăn ở đâu? *(Câu trả lời cũng dùng cho Gate pháp lý ở feasibility.md §0: mục đích chưa rõ thì hỏi thêm dùng cho ai, xử lý dữ liệu gì.)*
- **[S]** Ai sẽ dùng, khoảng bao nhiêu người?
- **[S]** Làm xong thì thế nào là thành công? Nếu user chưa có chỉ số, đề xuất 1–2 cái để chọn: *"giảm thời gian tổng hợp từ 2 ngày xuống 2 giờ"*, *"không còn nhập trùng"*.
- **[M]** Ai là người duyệt yêu cầu này? Có mốc thời gian mong muốn không? Cần bàn giao phần nào trước để thấy hiệu quả (chuyển giao & deadline cho MOV)?

## Nhóm 2 — Quy trình hiện tại & vấn đề

Xin user **kể bằng lời** cách đang làm, đừng để họ liệt kê tính năng: lời kể lộ ra quy trình thật và chỗ đau.

- **[S]** Hiện mọi người đang làm việc này thế nào? Dùng gì (Excel, Zalo, giấy, phần mềm khác), ai làm bước nào?
- **[S]** Bất tiện lớn nhất là gì?
- **[M]** Mỗi tuần mất khoảng bao nhiêu thời gian, của mấy người? Sai sót hay xảy ra ở bước nào, mỗi lần sai thiệt hại khoảng bao nhiêu? *(Đầu vào tính thu hồi vốn, feasibility.md §1.3.)*
- **[M]** Có dữ liệu cũ (Excel, hệ thống cũ) cần chuyển sang không? Khoảng bao nhiêu dòng?
- **[L]** Có số liệu cụ thể về thiệt hại hoặc chi phí hiện tại không (để làm chỉ số thành công)?

Nếu làm mới hoàn toàn, không có quy trình cũ: chỉ hỏi 1 câu, ghi "Chưa có quy trình hiện tại".

## Nhóm 3 — Tính năng

Hỏi lần lượt, không gộp. Với câu liệt kê, đưa ví dụ hoặc bản nháp để user sửa.

- **[S]** Người dùng cần **nhập** gì vào hệ thống? (đưa ví dụ: *"Mỗi đơn có: tên khách, số điện thoại, sản phẩm, số lượng, ngày giao — đúng không, thiếu gì?"*)
- **[S]** Hệ thống cần **trả ra** gì? Xem danh sách, tìm kiếm, báo cáo, xuất Excel/PDF?
- **[S]** Đề xuất danh sách màn hình để user xác nhận: *"Mình hình dung có: danh sách, xem chi tiết, form tạo mới, trang báo cáo. Đúng không?"*
- **[S]** Có phân quyền không? Mỗi người được làm gì, không được làm gì?
- **[M]** Mỗi role xem được dữ liệu của ai: chỉ của mình, của cả đội, hay toàn bộ?
- **[M]** Có bước duyệt không? Mấy cấp, ai duyệt, có được từ chối hoặc trả lại không?
- **[M]** Có cần thông báo không? Gửi cho ai, khi nào, qua kênh nào (Email, Telegram, trong ứng dụng)?
- **[M]** Có tải ảnh hoặc tệp lên không (chứng từ, ảnh sản phẩm)?
- **[L]** Với từng module: ai dùng, dữ liệu chính, luồng chính, liên kết với module khác thế nào?
- **[S]** Có tính năng đặc biệt nào khác cần lưu ý?

## Nhóm 4 — Ba quyết định nền tảng

Ba câu này ảnh hưởng tới cách xây và cách phát hành, nên luôn chốt dù dự án nhỏ. Hỏi bằng lời đời thường:

1. **[S]** **Có cần nhớ thông tin không?** *"Tắt trang mở lại vẫn thấy dữ liệu cũ"* nghĩa là cần lưu dữ liệu.
2. **[S]** **Ai đăng nhập?** Nhân viên công ty (dùng tài khoản công ty — Fado SSO), khách bên ngoài (tự đăng ký), hay không cần đăng nhập?
3. **[S]** **Có lưu hình ảnh, tệp không?** Nếu có: loại gì, khoảng bao nhiêu, dung lượng mỗi tệp?

## Nhóm 5 — Phi chức năng

Dùng cách **đề xuất mặc định rồi xác nhận** (bảng mặc định ở cuối file). Ở dự án nhỏ, gói cả nhóm vào **một lượt xác nhận**.

- **[S]** Dùng trên máy tính, điện thoại hay cả hai?
- **[M]** Kết nối với hệ thống đang có (ERP, phần mềm kế toán, API nội bộ)? Nếu có: hệ thống nào, dữ liệu nào, một chiều hay hai chiều (giải thích bằng ví dụ), bao lâu một lần, hệ thống đó có API không (user không biết thì ghi `[Chưa xác nhận]`).
- **[M]** Có dữ liệu nhạy cảm cần ẩn (lương, hợp đồng, thông tin khách hàng)? Có cần lưu lịch sử ai sửa gì (audit log)?
- **[M]** Số người dùng cùng lúc (đề xuất theo số người dùng ở Nhóm 1).
- **[L]** Yêu cầu sao lưu, thời gian lưu trữ, quy định cần tuân thủ (bảo vệ dữ liệu cá nhân, kế toán)?
- **[L]** Với từng hệ thống tích hợp: ai là đầu mối phía hệ thống đó, có môi trường thử không?

**Không được rút gọn Nhóm 5** nếu user nhắc tới tích hợp, dữ liệu nhạy cảm, tiền, hoặc số người dùng lớn — khi đó quy mô tối thiểu là M.

## Nhóm 6 — Quy tắc nghiệp vụ

Phần developer cần nhất. Hỏi bằng ví dụ cụ thể:

- **[S]** Đối tượng chính có những trạng thái nào? (*"Nháp → Chờ duyệt → Đã duyệt / Từ chối"* — đúng không?)
- **[M]** Ai được chuyển từ trạng thái nào sang trạng thái nào, với điều kiện gì?
- **[S]** Có công thức tính toán không (tổng tiền, chiết khấu, KPI, hoa hồng)? **Xin 1–2 ví dụ số cụ thể.**
- **[M]** Có ràng buộc nào không? (*"không được duyệt đơn quá hạn mức X"*, *"mỗi khách một mã"*, trường nào bắt buộc)
- **[M]** Có trường hợp ngoại lệ nào hay xảy ra không?
- **[L]** Quy tắc nào khác nhau giữa các phòng ban hoặc chi nhánh?

## Nhóm 7 — Ưu tiên & phân phase

- **[S]** Trong các chức năng đã nói, 3–5 cái nào **bắt buộc phải có** ở bản đầu (P0)? Cái nào có thì tốt (P1)? Cái nào để sau (P2)?
- **[S]** Có gì bạn chắc chắn **không cần** ở bản này? (ghi vào Ngoài phạm vi)
- **[L]** Đề xuất chia phase: *"Phase 1 làm A, B, C để dùng được ngay; Phase 2 thêm D, E"*. Hỏi user chọn phase nào đưa vào đề xuất này.

Gợi ý mặc định khi user phân vân: xuất Excel trước dashboard, duyệt một cấp trước nhiều cấp, web trước app.

## Nhóm 8 — Hợp tác & nghiệm thu

Dùng cho PROPOSAL Phần 3. Không hỏi từng câu: trình bày **giá trị mặc định** ở bảng cuối file thành một đoạn ngắn rồi hỏi user đồng ý hay muốn đổi chỗ nào.

- **[S]** Ai là đầu mối chính phía bạn, ai duyệt cuối? Ngoài bạn, ai sẽ thử chương trình (mỗi vai trò 1–2 người)?
- **[S]** Bên bạn quen trao đổi qua kênh nào (nhóm chat, email)? Họp xem bản chạy thử bao lâu một lần thì tiện?
- **[M]** Khi muốn thêm hoặc đổi yêu cầu giữa chừng, ai được quyền nêu, ai được quyền đồng ý?
- **[M]** Thế nào thì bạn coi là xong một giai đoạn: thử đạt hết các tình huống, hay cần thêm số liệu thật sau một thời gian chạy?
- **[L]** Có cần biên bản nghiệm thu có chữ ký, hay xác nhận trong tài liệu là đủ? Bộ phận nào khác phải đồng ý trước khi chạy thật?

---

## Giá trị mặc định đề xuất

| Hạng mục | Mặc định đề xuất | Điều chỉnh khi |
|---|---|---|
| Thiết bị | Cả máy tính và điện thoại (responsive) | Chỉ dùng tại văn phòng → máy tính |
| Người dùng đồng thời | Bằng 30–50% tổng số người dùng | Có giờ cao điểm (chốt ca, cuối tháng) |
| Đăng nhập | Internal: Fado SSO. External: email + mật khẩu hoặc đăng nhập Google | Không lưu dữ liệu cá nhân → có thể không cần |
| Ngôn ngữ giao diện | Tiếng Việt | Có người dùng nước ngoài |
| Sao lưu | Hằng ngày, giữ 7–30 ngày | Dữ liệu tài chính, pháp lý |
| Audit log | Không (S), có cho thao tác duyệt/xoá (M, L) | Dữ liệu nhạy cảm → bắt buộc |
| Thông báo | Trong ứng dụng | User quen dùng Email hoặc Telegram |
| Kênh liên lạc | Nhóm chat dự án, phản hồi trong 1 ngày làm việc; họp xem bản chạy thử cuối mỗi phase (S, M) hoặc mỗi 1–2 tuần (L) | User có kênh riêng của bộ phận |
| Thay đổi yêu cầu | Nhỏ: nói trong phiên làm việc. Vừa: ghi CHANGELOG. Lớn: thêm REQ, tăng phiên bản PROPOSAL, Technical Supporter thẩm định | Dự án nhiều bộ phận → mọi thay đổi Vừa trở lên qua Trưởng dự án |
| Kiểm thử, báo lỗi | Người yêu cầu và 1–2 người mỗi vai trò thử trên bản Local; báo lỗi gồm bước làm, mong đợi, thực tế, ảnh; ba mức lỗi Cao / Trung bình / Thấp | Dữ liệu thật nhạy cảm → chỉ thử bằng dữ liệu ẩn danh |
| Nghiệm thu | Mỗi chức năng: đạt acceptance criteria. Phase: UAT đạt với từng vai trò, không còn lỗi mức Cao | L hoặc nhiều bộ phận → thêm biên bản có chữ ký |

Mọi giá trị mặc định được user chấp nhận ghi bình thường; giá trị bạn tự điền mà user chưa xác nhận gắn `[Giả định]`.
