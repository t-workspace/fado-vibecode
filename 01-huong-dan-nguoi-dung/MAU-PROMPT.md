---
title: Thư viện prompt mẫu
doc_id: VC-U02
audience: User vibecode, Technical Supporter
author: Thuan
version: 1.0
created: 2026-11-05
updated: 2026-11-05
status: Ban hành
language: vi
related: [VC-U01 HUONG-DAN-VIBECODING]
---

# THƯ VIỆN PROMPT MẪU

**Cách dùng:** chép prompt, thay phần trong `[ngoặc vuông]`, gửi cho AI. Mỗi prompt có mã `P-xx` được nhắc tới trong Hướng dẫn Vibecoding. Các mẫu dùng được cho mọi dự án, mọi ngành: chỉ cần thay nội dung nghiệp vụ.

## Khối ngữ cảnh dự án

Dán khối này ở đầu cuộc trò chuyện đầu tiên của dự án. Khi dự án đã có `docs/SPEC.md`, thông tin này nằm sẵn trong đó, không cần dán lại.

```markdown
Dự án: [Tên dự án]
Ngành / lĩnh vực: [ví dụ: bán lẻ, nhân sự, logistics, giáo dục, F&B, sản xuất]
Người dùng: [nội bộ công ty / chỉ mình tôi / khách hàng bên ngoài]
Ngôn ngữ trao đổi với tôi: [tiếng Việt]
Ngôn ngữ giao diện sản phẩm: [tiếng Việt / tiếng Anh / cả hai]
Tôi không rành kỹ thuật: hãy giải thích bằng lời đơn giản, kèm ví dụ đời thường.
```

## Bảng tra nhanh

| Mã | Dùng khi | Bước |
|---|---|---|
| P-01 | Mô tả ý tưởng ban đầu | 1 |
| P-02 | Nhận diện loại hệ thống và chức năng đi kèm | 2 |
| P-03 | Chốt phạm vi giai đoạn 1 | 2 |
| P-04 | Lập hồ sơ `docs/` theo quy mô | 3 |
| P-00 | Bắt đầu hoặc quay lại một phiên làm việc | 4–6 |
| P-05 | Thêm tính năng | 5 |
| P-06 | Sửa lỗi | 5 |
| P-07 | Hỏi phương án trước khi làm | Mọi bước |
| P-08 | Chỉnh giao diện | 5 |
| P-09 | Tổng kết phiên, cập nhật tiến độ, lưu mốc | 5 |
| P-12 | Chuyển sang cuộc trò chuyện mới | 5 |
| P-10 | Rà soát trước phát hành | 6 |
| P-11 | Phát hành (user internal) | 6 |
| P-13 | Đăng nhập nội bộ (Fado SSO) | 2, 4 |
| P-14 | Đăng nhập cá nhân | 2, 4 |
| P-15 | Sản phẩm cho khách hàng bên ngoài | 2 |
| P-16 | Lưu hình ảnh, tệp | 2, 4 |

---

## A. Định hình và chốt yêu cầu

### P-01 · Mô tả ý tưởng ban đầu

```markdown
Tôi cần [trang web / PWA / công cụ nhỏ] cho [ai dùng] để [mục đích].
Hiện tại chúng tôi làm như sau: [kể quy trình: ai làm gì, dùng công cụ gì, vướng ở đâu].
Người dùng và việc của họ:
- [Vai trò 1]: [làm gì, làm xong thấy gì]
- [Vai trò 2]: [làm gì, làm xong thấy gì]
Dữ liệu mẫu (đã ẩn thông tin nhạy cảm): [dán 3–5 dòng]

Chưa viết mã. Hãy tóm tắt lại điều bạn hiểu, rồi hỏi tôi tối đa 5 câu quan trọng nhất còn chưa rõ. Mỗi câu kèm 2–3 gợi ý trả lời để tôi chọn.
```

Ví dụ câu mục tiêu theo ngành:

| Ngành | Mục tiêu một câu |
|---|---|
| Nhân sự | Trang để nhân viên đăng ký nghỉ phép và quản lý duyệt. |
| Bán lẻ | Trang để nhân viên cửa hàng ghi nhận đơn đặt trước và theo dõi trạng thái giao hàng. |
| Kho vận | Công cụ để thủ kho ghi nhập xuất và xem tồn kho theo mã hàng. |
| Đào tạo | Trang để học viên đăng ký khoá học và giảng viên điểm danh. |
| Marketing | Biểu mẫu thu thập khách hàng tiềm năng tại sự kiện và bảng theo dõi chăm sóc. |
| Tài chính, kế toán | Trang để nhân viên gửi đề nghị thanh toán kèm chứng từ, kế toán đối chiếu và duyệt. |

### P-02 · Nhận diện loại hệ thống

```markdown
Tôi mô tả như sau: [kể bằng lời: ai làm gì, với thông tin nào, kết quả cuối cùng là gì].
Chưa viết mã. Hãy cho tôi biết hệ thống này thuộc loại nào (ví dụ quản lý nội dung, quản lý khách hàng, quản lý đơn hàng, quy trình phê duyệt).
Liệt kê những chức năng thường đi kèm loại hệ thống đó mà tôi chưa nhắc tới, giải thích mỗi chức năng bằng lời đơn giản, và cho biết chức năng nào thật sự cần cho giai đoạn đầu.
```

### P-03 · Chốt phạm vi giai đoạn 1

```markdown
Dựa trên những gì đã trao đổi, hãy lập danh sách chức năng theo ba nhóm:
- Giai đoạn 1: bắt buộc, tối đa [5] chức năng.
- Giai đoạn sau: nên có nhưng chưa cần ngay.
- Ngoài phạm vi: sẽ không làm.
Mỗi chức năng một dòng: ai dùng, làm gì, kết quả gì.
Không thêm chức năng tôi chưa đồng ý. Nếu có đề xuất mới, đưa vào nhóm "Giai đoạn sau" kèm lý do.
Sau khi tôi duyệt, hãy viết docs/SPEC.md theo mẫu có sẵn trong thư mục docs/.
```

### P-04 · Lập hồ sơ dự án theo quy mô

```markdown
Dự án thuộc quy mô [hỗ trợ cá nhân / nhỏ đến vừa, dùng nội bộ / cho đối tác bên ngoài hoặc quy mô lớn].
Thư mục docs/ đã có bộ mẫu. Hãy:
1. Điền docs/SPEC.md theo nội dung đã chốt (nếu chưa có).
2. Điền docs/DESIGN.md và docs/BACKLOG.md.
3. Chỉ điền phần thông tin dự án trong docs/AGENT.md và docs/GUIDE.md, giữ nguyên phần còn lại.
Chỉ tạo tài liệu thật sự cần cho quy mô này, mỗi tài liệu ngắn gọn. Với mỗi tài liệu bổ sung bạn đề xuất, cho biết nó giúp ai ra quyết định hoặc kiểm soát rủi ro gì.
Đánh dấu [Giả định] cho điều bạn tự suy ra và [Chưa xác nhận] cho điều còn thiếu. Chưa viết mã.
```

---

## B. Phiên làm việc

### P-00 · Bắt đầu hoặc quay lại phiên làm việc

```markdown
Tôi bắt đầu một phiên làm việc với dự án này.
Hãy đọc docs/GUIDE.md rồi các file theo thứ tự trong đó. Tóm tắt hiện trạng từ docs/BACKLOG.md: đã làm gì, đang làm dở gì, việc nào đang chờ tôi, việc kế tiếp là gì.
Sau đó chờ tôi giao việc.
```

### P-09 · Tổng kết phiên, cập nhật tiến độ, lưu mốc

```markdown
Hãy tổng kết những gì vừa làm cho người không rành kỹ thuật: đã thay đổi gì, đã kiểm tra những gì, còn gì chưa kiểm chứng.
Cập nhật docs/BACKLOG.md: trạng thái từng việc, mục "Tiếp tục từ đây", nhật ký phiên. Nếu thiết kế thay đổi, cập nhật docs/DESIGN.md và ghi lý do vào docs/DECISIONS.md.
Sau đó lưu mốc (commit) với ghi chú rõ ràng.
```

### P-12 · Chuyển sang cuộc trò chuyện mới

```markdown
Cuộc trò chuyện đã dài. Hãy cập nhật đầy đủ mục "Tiếp tục từ đây" trong docs/BACKLOG.md: đang làm dở việc gì, dở ở bước nào, quyết định nào vừa chốt, điều gì chưa kiểm chứng, việc kế tiếp.
Tôi sẽ mở cuộc trò chuyện mới và bắt đầu bằng mẫu P-00.
```

---

## C. Xây dựng và hoàn thiện

### P-05 · Thêm tính năng

```markdown
Tôi muốn thêm tính năng [tên tính năng].
Mục đích: [ai dùng, dùng để làm gì].
Cách hoạt động mong muốn: [từng bước người dùng làm và thấy gì].
Dữ liệu liên quan: [thông tin cần nhập hoặc hiển thị].
Giữ nguyên: [những phần không được thay đổi].

Trước khi viết mã, hãy đọc docs/GUIDE.md và docs/SPEC.md, tóm tắt cách bạn sẽ làm và hỏi tôi nếu còn điểm chưa rõ.
Làm xong, cập nhật docs/BACKLOG.md và cho tôi biết cách xem thử ở Local.
```

### P-06 · Sửa lỗi

```markdown
Khi tôi [thao tác] ở [trang nào], thì [điều đã xảy ra].
Tôi mong đợi [kết quả đúng].
Môi trường: [Local / Production].
Thông báo lỗi (nguyên văn): [dán vào đây]

Hãy tìm nguyên nhân và giải thích bằng lời đơn giản trước khi sửa. Chỉ sửa chỗ liên quan, giữ nguyên các phần khác.
```

### P-07 · Hỏi phương án trước khi làm

```markdown
Tôi muốn [mục tiêu]. Chưa viết mã.
Hãy đề xuất 2–3 cách làm, nêu ưu nhược điểm, mức độ phức tạp và chi phí (nếu có) của từng cách, và cách nào phù hợp với người không rành kỹ thuật. Giải thích bằng ví dụ đời thường.
```

### P-08 · Chỉnh giao diện

```markdown
Ở trang [tên trang], tôi muốn đổi: [mô tả cụ thể: màu, cỡ chữ, vị trí, kích thước].
Tham khảo: [ảnh chụp màn hình / đường link trang mẫu].
Giữ nguyên: [phần không đổi].
Tuân theo phần Giao diện trong docs/DESIGN.md. Nếu thay đổi này khác quy ước ở đó, hỏi tôi trước.
Kiểm tra cả trên màn hình điện thoại.
```

---

## D. Kiểm thử và phát hành

### P-10 · Rà soát trước phát hành

```markdown
Tôi chuẩn bị phát hành. Chưa phát hành vội. Hãy rà soát và báo cáo theo danh sách:
1. Chạy các bước kiểm tra tự động (kiểm tra mã, test, build) và báo kết quả.
2. Liệt kê các trang và nút chính, kèm cách tôi tự thử từng cái.
3. Thử với dữ liệu khó: ô trống, chuỗi rất dài, tiếng Việt có dấu, số lớn, bấm lưu hai lần liền.
4. Kiểm tra phân quyền: mỗi vai trò chỉ thấy đúng phần của mình, kể cả khi gõ thẳng đường dẫn.
5. Tìm mật khẩu, khoá bí mật, thông tin cá nhân còn nằm trong mã hoặc hiển thị trên trang.
6. Xác nhận cách lưu hình ảnh, tệp (nếu có) và dữ liệu nào sẽ được mang lên bản thật.
Báo cáo theo ba nhóm: đạt, chưa đạt, cần tôi tự thử.
```

### P-11 · Phát hành (user internal)

```markdown
Dùng skill deploy-coolify để đưa dự án này lên Production.
Mã nguồn: [đường dẫn kho GitLab]. Tên miền mong muốn: [ví dụ nghiphep.tencongty.com, hoặc dùng địa chỉ tạm].
Hỏi tôi API Token khi cần. Trước khi thực hiện, tóm tắt những gì sẽ được tạo và cấu hình để tôi xác nhận.
```

---

## E. Dữ liệu, đăng nhập và tệp

### P-13 · Đăng nhập nội bộ (Fado SSO)

```markdown
Ứng dụng nội bộ, xác thực bằng Fado SSO. Người mới đăng nhập lần đầu ở trạng thái chờ duyệt và không thấy dữ liệu nào.
Có trang cho quản trị viên duyệt, từ chối, khoá tài khoản và chọn vai trò. Vai trò gồm: [liệt kê, ví dụ nhân viên, quản lý].
Quản trị viên đầu tiên đọc từ danh sách trong biến môi trường, không viết cứng trong mã. Ở môi trường làm thử, email của tôi là quản trị viên thử.
```

### P-14 · Đăng nhập cá nhân

```markdown
Công cụ cá nhân, chỉ mình tôi dùng. Đăng nhập bằng Clerk, chỉ cho phép email [email của bạn], đặt trong biến môi trường.
Dữ liệu lưu ở Neon, chạy trên Vercel. Không có đăng ký công khai.
```

### P-15 · Sản phẩm cho khách hàng bên ngoài

```markdown
Sản phẩm phục vụ [khách hàng / doanh nghiệp bên ngoài]: người dùng tự đăng ký, mỗi tổ chức chỉ thấy dữ liệu của chính họ, người đăng ký đầu tiên của mỗi tổ chức là quản trị viên và mời được nhân viên.
Chưa viết mã. Hãy tóm tắt yêu cầu, liệt kê những gì bắt buộc phải có trước khi mở cho khách thật, và những điểm cần người có chuyên môn rà soát về bảo mật và nơi đặt dữ liệu.
```

### P-16 · Lưu hình ảnh, tệp

```markdown
Sản phẩm cho phép [ai] tải lên [loại tệp, ví dụ ảnh sản phẩm, chứng từ PDF], tối đa [dung lượng] mỗi tệp.
Dùng skill tích hợp kho lưu trữ tệp chuẩn S3 (RustFS). Tệp lưu trong kho, cơ sở dữ liệu chỉ lưu thông tin tham chiếu tới tệp.
Ai được xem, ai được xoá tệp: [mô tả].
```

---

| Phiên bản | Ngày | Tác giả | Thay đổi |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản ban hành đầu tiên |
