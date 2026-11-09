# Feasibility — Khả năng làm được (%)

Nguyên tắc gốc: **không có kết luận "không làm được".** Mọi yêu cầu đều được phân tích thành BRD và chấm **khả năng làm được bằng vibecode theo %**: bao nhiêu phần trăm công sức của phạm vi do user cùng AI làm được, phần còn lại ai làm (Technical Supporter cùng làm, hay đội phát triển). Con số thấp không phải lý do dừng — nó cho biết cần chia việc thế nào.

Phạm vi lớn cũng **không phải lý do bỏ phân tích**. Phạm vi càng lớn càng cần BRD đầy đủ, vì đó là đầu vào để Supporter quyết định chia phase và giao phần nào cho ai.

## 1. Chấm từng hạng mục

Liệt kê **toàn bộ** hạng mục trong phạm vi user nêu, kể cả các phase sau: mọi chức năng `F-xx`, cộng các hạng mục nền tảng (khởi tạo, đăng nhập và phân quyền, từng hệ thống tích hợp, chuyển dữ liệu cũ, thông báo, phát hành). Mỗi hạng mục chọn một mức:

| Mức | Dấu hiệu | Vibecode làm được | Giá trị dùng để tính |
|---|---|---|---|
| **A — Làm trực tiếp** | Danh sách, form, màn hình chi tiết, báo cáo đơn giản, xuất Excel, duyệt 1–2 cấp, thông báo trong ứng dụng hoặc email, đăng nhập Fado SSO theo skill `init-project` | 90–100% | 95% |
| **B — Làm được, Supporter rà** | Phân quyền theo phạm vi dữ liệu, công thức tiền / tồn kho / hoa hồng, duyệt nhiều cấp có rẽ nhánh, import dữ liệu cũ, dữ liệu nhạy cảm (lương, nhân sự), dashboard nhiều nguồn | 70–85% | 75% |
| **C — Supporter cùng làm** | Tích hợp hệ thống có API, đồng bộ hai chiều, cập nhật tức thời (real-time), trên 500 người dùng cùng lúc, tệp lớn, lịch chạy tự động phức tạp | 40–60% | 50% |
| **D — Đội phát triển làm chính** | Thanh toán online, app cài máy hoặc app trên cửa hàng ứng dụng, người dùng ngoài công ty (đăng ký, đăng nhập cho người ngoài, tách dữ liệu giữa tổ chức), hệ thống cũ không có API, AI/ML riêng, nghiệp vụ đòi chuẩn mực chuyên ngành (kế toán, y tế) | 10–30% | 20% |
| **E — Cần điều chỉnh yêu cầu** | Dạng yêu cầu hiện tại vi phạm pháp luật hoặc chính sách bảo mật công ty | 0% ở dạng hiện tại | 0% |

- Mức D vẫn có phần vibecode làm được: bản chạy thử để chốt nghiệp vụ, màn hình quản trị nội bộ, báo cáo nội bộ. Ghi rõ phần đó.
- Mức E không làm dừng cả dự án: ghi lý do, đề xuất cách điều chỉnh (ví dụ ẩn thông tin cá nhân, xin đồng ý, đổi cách lưu), rồi chấm lại hạng mục theo dạng đã điều chỉnh. Các hạng mục khác vẫn chấm bình thường.
- Chưa đủ thông tin để chọn mức: chọn mức nặng hơn, gắn `[Chưa xác nhận]`, và đưa vào Câu hỏi còn mở.

## 2. Tính khả năng tổng

```
Khả năng làm được = Σ (giá trị % của hạng mục × công sức hạng mục) / Σ công sức
```

- **Công sức** lấy điểm giữa khoảng ở bảng ước lượng ([estimation.md](estimation.md)): phiên vibecode (S, M) hoặc man-days (L). Dùng cùng một đơn vị cho mọi hạng mục.
- Tính **hai con số**: Phase 1 và Toàn bộ phạm vi. Dự án một phase thì hai số trùng nhau.
- **Trừ điểm rủi ro**, mỗi yếu tố trừ 5 điểm, tối đa trừ 20: deadline gấp; dữ liệu cũ lớn cần chuyển; quy trình chưa thống nhất giữa các bộ phận; còn từ 3 câu hỏi mở ảnh hưởng tới phạm vi.
- Làm tròn tới 5%.

**Ví dụ:** Phase 1 có khởi tạo 1,5 phiên (A), 3 chức năng form/danh sách 4,5 phiên (A), phân quyền theo phòng ban 2 phiên (B), tích hợp MISA 4,5 phiên (C).
(1,5×95 + 4,5×95 + 2×75 + 4,5×50) / 12,5 = 75,6% → trừ 5 (dữ liệu cũ lớn) = 70,6% → **70%**.

## 3. Quy đổi mức màu và cách làm

| Khả năng | Màu | Cách làm khuyến nghị |
|---|---|---|
| 85–100% | 🟢 Xanh | User tự làm theo FDVC-G01; Supporter hỗ trợ khi cần |
| 70–84% | 🟢 Xanh | User tự làm; Supporter rà các hạng mục mức B trước khi dùng dữ liệu thật |
| 50–69% | 🟡 Vàng | Chia phase: Phase 1 gom hạng mục A, B; Supporter cùng thiết kế hạng mục C |
| 30–49% | 🔴 Đỏ | Supporter cùng thiết kế từ đầu; vibecode làm hạng mục A, B (thường là màn hình nội bộ, quản trị); hạng mục C, D cần Supporter hoặc đội phát triển |
| Dưới 30% | 🔴 Đỏ | Vibecode làm bản chạy thử để chốt nghiệp vụ và các hạng mục A; đội phát triển làm sản phẩm chính, dùng chính BRD này làm đầu vào |

Màu chỉ là nhãn rút gọn; con số % và bảng hạng mục mới là kết quả đánh giá.

## 4. Cách nâng khả năng

Luôn đề xuất 1–3 cách nâng % nếu có, kèm số % ước tính sau khi đổi. Ví dụ:

- Xuất / nhập Excel thay cho tích hợp tự động (C → A).
- Đồng bộ một chiều thay cho hai chiều (C → B).
- Duyệt một cấp trước, nhiều cấp ở phase sau.
- Nhân viên tạo mã QR hoặc link thanh toán gửi khách, tự ghi nhận đã trả, thay cho cổng thanh toán cho khách (D → A, B).
- Bản web dùng tốt trên điện thoại (PWA) thay cho app trên cửa hàng ứng dụng (D → A).

User quyết định có đổi hay không; chưa đồng ý thì giữ đánh giá theo yêu cầu gốc và ghi phương án vào mục rủi ro.

## 5. Cách trình bày trong BRD

**Mục 1** một dòng: `Khả năng làm được bằng vibecode: 70% (🟢 Xanh) — Phase 1: 70% · Toàn bộ: 55%`, kèm một câu lý do.

**Mục 7.1** thêm cột Mức và % vào bảng ước lượng, rồi tóm tắt:

| Hạng mục | Chi tiết | Công sức | Mức | Vibecode làm được |
|---|---|---|---|---|
| F-01 Tạo đơn | Form + validate | 1–2 phiên | A | 95% |
| Tích hợp MISA | Đẩy chứng từ một chiều | 3–6 phiên | C | 50% |
| **Phase 1** | | **? – ?** | | **70%** (đã trừ 5: dữ liệu cũ lớn) |
| **Toàn bộ phạm vi** | | **? – ?** | | **55%** |

- **Phần vibecode làm được:** [liệt kê hạng mục A, B và phần làm được của C, D]
- **Phần cần Supporter / đội phát triển:** [hạng mục, ai làm]
- **Cách nâng khả năng:** [1–3 đề xuất, % sau khi đổi]

Khi user nói chuyện, dùng câu đời thường: *"Với phạm vi này, mình đánh giá phần bạn tự làm cùng AI được khoảng 70%. Phần kết nối MISA cần anh/chị hỗ trợ kỹ thuật làm cùng."* Không dùng các câu "không làm được", "ngoài khả năng", "không khả thi".
