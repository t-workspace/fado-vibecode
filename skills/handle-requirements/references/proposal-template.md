# PROPOSAL Template

Cấu trúc PROPOSAL theo chuẩn FDVC-S02 (`sdlc/01-plan/PROPOSAL.md`), co giãn theo quy mô. Nhãn: **[S]** mọi quy mô, **[M]** từ cỡ vừa, **[L]** chỉ khi tiệm cận lớn. Mục có nhãn cao hơn quy mô thì **bỏ hẳn** (giữ số của các mục còn lại); mục thuộc quy mô mà không có nội dung thì ghi `Không áp dụng — [lý do]`. Độ dài tham khảo: S 1–2 trang, M 3–5 trang, L 6–10 trang.

Ba phần chính tương ứng ba nguyên tắc: **(1)** mọi yêu cầu có phương án khả thi, xét từ hai phía; **(2)** mọi yêu cầu được nêu rõ và có phiên bản; **(3)** quan hệ hợp tác được thiết lập trước khi làm.

## Mục lục
- Template
- Ghi chú điền từng mục
- Ví dụ quy mô S rút gọn

---

## Template

````markdown
---
title: PROPOSAL — [Tên sản phẩm]
version: 0.1
status: Draft — chờ thẩm định
scale: S | M | L
feasibility: NN% · Xanh | Vàng | Đỏ
requester: [Tên — email]
verifier: [Technical Supporter] | [Chưa xác nhận]
created: [YYYY-MM-DD]
updated: [YYYY-MM-DD]
standard: FDVC-S02
---

# PROPOSAL — [Tên sản phẩm]

## Tóm tắt đề xuất [S]
| Mục | Nội dung |
|---|---|
| Vấn đề chính | [một câu, kèm con số nếu có] |
| Đề xuất | [một câu: làm gì, cho ai] |
| Phạm vi Phase 1 | REQ-01, REQ-02… |
| Kết luận khả thi | Triển khai được — Phase 1: NN% · Toàn bộ: NN% làm được bằng vibecode ([màu]); điều kiện: [...] |
| Cần quyết định | [Q-xx chặn, ai quyết] hoặc "Không có" |

## 1. Yêu cầu và phương án khả thi

### 1.1 Bối cảnh và vấn đề [S]
- **Tổ chức thụ hưởng và hiện trạng:** [bộ phận, số người, cách đang làm, công cụ đang dùng]

| ID | Vấn đề | Hậu quả (kèm số liệu) |
|---|---|---|
| PP-01 | [...] | [24 giờ mỗi tháng] / [Chưa xác nhận] |

| ID | Mục tiêu | MOV: hiện tại → mục tiêu | Đo khi nào | Giải quyết |
|---|---|---|---|---|
| BO-01 | [...] | [24 giờ → ≤ 2 giờ mỗi tháng] | [2 tháng sau go-live] | PP-01 |

- **Hồ sơ dự án:** Nội bộ / Bên ngoài · Web / PWA / Tool · Loại hệ thống [VD: Quy trình phê duyệt + Báo cáo] [M] · Ba quyết định nền tảng: lưu dữ liệu [Có/Không], đăng nhập [Fado SSO / …], lưu tệp [Có/Không]

### 1.2 Danh sách yêu cầu (Requirement Register) [S]
> L: chia theo module, mỗi module một bảng.

| ID | Yêu cầu (ai, làm gì, kết quả mong đợi) | Hậu quả nếu không đáp ứng | Loại | Nguồn | Ưu tiên | Giải quyết |
|---|---|---|---|---|---|---|
| REQ-01 | [...] | [...] | Chức năng / Chất lượng / Ràng buộc | [ai nêu, khi nào] | P0 | PP-01, BO-01 |

### 1.3 Phương án giải quyết [S]
> S: một dòng cho mỗi REQ cần lựa chọn (REQ đơn giản ghi "Làm trực tiếp" ở 1.4, không cần dòng ở đây). M, L: REQ mức C, D, E có từ hai phương án.

| REQ | Phương án | Mô tả | Ưu điểm | Nhược điểm | Chọn |
|---|---|---|---|---|---|
| REQ-03 | A | [Xuất Excel định kỳ] | [...] | [...] | ✔ |
| REQ-03 | B | [Tích hợp tự động] | [...] | [...] | Phase 2 |

### 1.4 Đánh giá khả thi từ hai phía [S]
**Gate pháp lý:** Đạt — [một câu: mục đích hợp pháp, dữ liệu xử lý có căn cứ]

| Khía cạnh | Phía tổ chức thụ hưởng | Phía dự án | Đánh giá |
|---|---|---|---|
| Kinh tế | [BO-01: hiện tại → mục tiêu] | [công sức; thu hồi vốn N tháng / [Chưa xác nhận — cần đơn giá]] | Đạt / Có điều kiện / Chưa đạt |
| Vận hành | [người dùng, thiết bị, thay đổi quy trình] | [hạ tầng chuẩn công ty, người vận hành] | |
| Kỹ thuật | [dữ liệu, hệ thống liên quan] | [NN% vibecode; phần cần Supporter] | |
| Kế hoạch | [mốc mong muốn, thời gian tham gia thử] | [công sức, phase, người làm] | |
| Chính trị – xã hội | [ảnh hưởng tới người, quy định] | [dữ liệu cá nhân, bảo mật] | |

| REQ | Phương án | Mức (A–E) | Kết luận | Điều kiện / cần điều chỉnh | Phase |
|---|---|---|---|---|---|
| REQ-01 | Làm trực tiếp | A | Khả thi | — | 1 |

### 1.5 Phạm vi, phân phase và ước lượng [S]
| Trong phạm vi Phase 1 | Phase sau | Ngoài phạm vi (đã xác nhận không cần) |
|---|---|---|

[Bảng ước lượng theo references/estimation.md, cột Mức (A–E) và % vibecode; dòng tổng Phase 1 và Toàn bộ; mức tự tin; câu nhắc đây là ước tính sơ bộ. L: thêm man-days cho phương án đội phát triển.]

- **Phân công:** người yêu cầu cùng AI làm [...]; Technical Supporter [...]; đội phát triển [...] / "Không có"
- **Cách nâng khả năng:** [1–3 đề xuất kèm % sau khi đổi] / "Không cần"

## 2. Yêu cầu được lập tài liệu theo phiên bản

### 2.1 Quy tắc phiên bản [S]
0.x Draft · 1.0 Verified (Technical Supporter thẩm định, đầu vào của generate-docs) · 1.1, 1.2… bổ sung / thay đổi sau Verified · 2.0 đổi phạm vi lớn. Trạng thái REQ: Đề xuất · Đã thống nhất · Thay đổi · Hoãn · Bỏ (giữ ID).

### 2.2 Theo dõi yêu cầu [S]
| REQ | Có từ phiên bản | Đổi ở phiên bản | Trạng thái | Đặc tả trong BRD |
|---|---|---|---|---|
| REQ-01 | 0.1 | — | Đề xuất | [generate-docs điền] |

### 2.3 Giả định và câu hỏi còn mở [S]
| ID | Nội dung | Loại | Liên quan | Người trả lời / xác nhận | Chặn Phase 1? |
|---|---|---|---|---|---|
| A-01 | [...] | Giả định | REQ-03 | [...] | Không |
| Q-01 | [...] | Câu hỏi | REQ-02 | [...] | Có |

[Không có thì ghi "Không có".]

### 2.4 Lịch sử phiên bản [S]
| Phiên bản | Ngày | Người sửa | Thay đổi | Yêu cầu bị ảnh hưởng |
|---|---|---|---|---|
| 0.1 | [YYYY-MM-DD] | handle-requirements | Bản Draft đầu tiên | REQ-01…REQ-0n |

## 3. Quan hệ hợp tác giữa tổ chức thụ hưởng và dự án
> S: một bảng gộp 3.1–3.6 dùng giá trị mặc định (question-bank.md, bảng mặc định) và chỉ ghi chỗ khác. M, L: đủ sáu mục.

### 3.1 Các bên và đầu mối [S]
| Vai trò | Họ tên | Trách nhiệm chính | Quyền quyết định |
|---|---|---|---|
| Người yêu cầu (Product Owner) | [...] | Nghiệp vụ, dữ liệu mẫu, thử, nghiệm thu | Nghiệp vụ, ưu tiên |
| Technical Supporter | [...] / [Chưa xác nhận] | Thẩm định, rà kỹ thuật | Kỹ thuật, bảo mật, phát hành |
| Người duyệt / Sponsor | [...] | Phê duyệt phạm vi, nguồn lực | Phê duyệt Charter, nghiệm thu cuối |

### 3.2 Kênh thông tin liên lạc [M]
| Kênh | Dùng cho | Tần suất / thời gian phản hồi |
|---|---|---|

### 3.3 Cách nêu yêu cầu và thay đổi yêu cầu [M]
| Loại | Ví dụ | Cách xử lý | Ai duyệt |
|---|---|---|---|
| Nhỏ | [...] | Nói trong phiên vibecode, ghi BACKLOG | Người yêu cầu |
| Vừa | [...] | Ghi CHANGELOG, cập nhật ma trận truy vết | Người yêu cầu, báo Supporter |
| Lớn | [...] | REQ mới, tăng phiên bản PROPOSAL, phân tích tác động | Supporter thẩm định, Sponsor duyệt |

### 3.4 Cách chuyển giao và tiêu chí đánh giá [M]
| Chuyển giao | Hình thức | Tiêu chí đánh giá |
|---|---|---|

### 3.5 Cách kiểm thử và thông báo lỗi [M]
- **Ai thử, ở đâu, dữ liệu gì:** [...]
- **Báo lỗi gồm:** chức năng, các bước, mong đợi, thực tế, ảnh, vai trò đang dùng. Mức lỗi Cao / Trung bình / Thấp kèm thời gian xử lý.

### 3.6 Kết thúc từng giai đoạn (nghiệm thu) [M]
| Giai đoạn | Điều kiện kết thúc | Người xác nhận |
|---|---|---|
| Proposal | Verified | Supporter, người yêu cầu |
| Agreement | Charter, BRD phê duyệt | Sponsor, Supporter |
| Design | Supporter xác nhận thiết kế | Supporter, người yêu cầu |
| Implementation | Mọi FR P0 đạt acceptance criteria | Người yêu cầu |
| Release | UAT đạt, AS-BUILT xác nhận | Người yêu cầu, Supporter |

## 4. Thẩm định và xác nhận [S]
- [ ] Gate pháp lý Đạt
- [ ] Mỗi REQ đạt tiêu chí chất lượng, có phương án và kết luận khả thi
- [ ] Phạm vi Phase 1 và Ngoài phạm vi đã được người yêu cầu xác nhận
- [ ] Phần 3 đã được hai bên đồng ý
- [ ] Câu hỏi chặn Phase 1 đã có người và hạn trả lời

| Họ tên | Vai trò | Kết luận | Ngày |
|---|---|---|---|
| [...] | Technical Supporter | Verified / Cần sửa | |
| [...] | Người yêu cầu | Đồng ý | |
````

---

## Ghi chú điền từng mục

- **Frontmatter `feasibility`:** % làm được của Phase 1 kèm màu, ví dụ `85% · Xanh` (quy đổi ở feasibility.md §6). Không bao giờ ghi "không khả thi".
- **1.1:** viết từ lời kể của user, không viết lại thành danh sách tính năng. Vấn đề không có số liệu vẫn ghi, hậu quả để `[Chưa xác nhận]` và thêm câu hỏi mở xin số liệu.
- **1.2:** một REQ một ý. Cột "Kết quả mong đợi" trả lời "xong thì thấy gì"; cột "Hậu quả" trả lời "không có thì mất gì". REQ không gắn được PP / BO nào thì ghi vào câu hỏi mở "Yêu cầu này giải quyết việc gì?", không xếp P0.
- **1.3:** phương án không cần phần mềm (đổi quy trình, Google Sheet có sẵn) là lựa chọn hợp lệ; ghi trung thực khi nó tốt hơn.
- **1.4:** mỗi ô có căn cứ trong ngoặc khi không hiển nhiên ("(theo lời trưởng phòng)", "(file Excel tháng 10)"). Đánh giá "Có điều kiện" phải nói điều kiện gì, ai đáp ứng.
- **1.5:** tổng % có trọng số theo công sức (feasibility.md §5). Phase 1 tối đa 5 REQ chức năng P0 (L: 5–7).
- **2.2:** cột cuối để trống ở bản Draft; `generate-docs` điền khi sinh BRD.
- **2.3:** đếm số nhãn `[Giả định]` trong file, bảng này phải có đủ.
- **Phần 3:** dự án nội bộ dùng mặc định chuẩn; đừng hỏi user từng mục, trình bày mặc định một lần và hỏi đổi chỗ nào.

---

## Ví dụ quy mô S rút gọn

Trích đoạn minh hoạ mức chi tiết (đăng ký nghỉ phép, 1 phòng 15 người):

```markdown
## Tóm tắt đề xuất
| Mục | Nội dung |
|---|---|
| Vấn đề chính | Đơn nghỉ qua Zalo bị trôi; trưởng phòng mất khoảng 3 giờ mỗi tháng đối chiếu, 2–3 lần sai số ngày còn lại |
| Đề xuất | Web app nội bộ để nhân viên gửi đơn, trưởng phòng duyệt, tự tính ngày phép còn lại |
| Phạm vi Phase 1 | REQ-01 → REQ-04 |
| Kết luận khả thi | Triển khai được — 95% làm được bằng vibecode (🟢 Xanh); không cần điều kiện |
| Cần quyết định | Q-01 số ngày phép tiêu chuẩn mỗi năm (trưởng phòng trả lời) |

### 1.2 Danh sách yêu cầu
| ID | Yêu cầu | Hậu quả nếu không đáp ứng | Loại | Nguồn | Ưu tiên | Giải quyết |
|---|---|---|---|---|---|---|
| REQ-01 | Nhân viên gửi đơn nghỉ (ngày, loại, lý do); trưởng phòng nhận thông báo | Đơn tiếp tục trôi trong Zalo | Chức năng | Trưởng phòng | P0 | PP-01 |
| REQ-02 | Trưởng phòng duyệt hoặc từ chối kèm lý do; nhân viên thấy kết quả | Nhân viên không biết đơn đã duyệt chưa | Chức năng | Trưởng phòng | P0 | PP-01 |
| REQ-03 | Nhân viên xem số ngày đã nghỉ và còn lại trong năm | Tiếp tục sai 2–3 lần mỗi tháng | Chức năng | Trưởng phòng | P0 | PP-02 |
| REQ-04 | Trưởng phòng xuất danh sách nghỉ theo tháng ra Excel | Vẫn phải tổng hợp tay cho HR | Chức năng | Trưởng phòng | P1 | PP-01 |

### 1.4 Đánh giá khả thi từ hai phía
| Khía cạnh | Phía tổ chức thụ hưởng | Phía dự án | Đánh giá |
|---|---|---|---|
| Kinh tế | 3 giờ/tháng → gần 0; hết sai số ngày | 7–10 phiên vibecode; thu hồi vốn [Chưa xác nhận — cần đơn giá] | Đạt |
| Vận hành | 15 người đều có điện thoại, quen dùng web | Hạ tầng chuẩn công ty, Fado SSO | Đạt |
| Kỹ thuật | Không cần kết nối hệ thống khác | 95% vibecode | Đạt |
| Kế hoạch | Muốn dùng từ đầu tháng sau | 2–3 tuần | Đạt |
| Chính trị – xã hội | Minh bạch ngày phép cho nhân viên | Dữ liệu nội bộ, không nhạy cảm | Đạt |

## 3. Quan hệ hợp tác (gộp, quy mô S)
| Mục | Thống nhất |
|---|---|
| Đầu mối | Trưởng phòng (người yêu cầu, nghiệm thu); Technical Supporter [Chưa xác nhận] |
| Kênh | Nhóm chat dự án, phản hồi trong 1 ngày; xem bản chạy thử cuối Phase 1 |
| Thay đổi yêu cầu | Theo mặc định Nhỏ / Vừa / Lớn |
| Chuyển giao, đánh giá | Mỗi chức năng đạt acceptance criteria; Phase 1 UAT với 2 nhân viên và trưởng phòng |
| Kiểm thử, báo lỗi | Theo mặc định, dữ liệu thử ẩn danh |
| Nghiệm thu | Trưởng phòng xác nhận trong BACKLOG; không cần biên bản ký |
```
