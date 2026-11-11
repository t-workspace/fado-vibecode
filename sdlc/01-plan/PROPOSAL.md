---
title: Proposal — Đề xuất phương án (mẫu)
doc_id: FDVC-S02
audience: Người yêu cầu (tổ chức thụ hưởng), Technical Supporter, Product Manager, Business Analyst, AI agent
author: Thuan
version: 1.0
created: 2026-11-11
updated: 2026-11-11
status: Released
language: vi
related: [FDVC-S01 Requirements Engineering, FDVC-S03 Project Charter, FDVC-S04 BRD, FDVC-S05 Traceability, FDVC-T08 Business Requirement Form]
---

<!--
CÁCH DÙNG MẪU NÀY

Vị trí: chặng 1 Requirements & Proposal (FDVC-S01 §IV.1). PROPOSAL là phương án sơ bộ để hai bên
(tổ chức thụ hưởng và dự án) cùng xem xét yêu cầu và giải pháp TRƯỚC khi cam kết. Đây là giai đoạn
khảo sát: nhận biết yêu cầu từ hiện trạng thực tế.

Đầu vào: lời kể của người yêu cầu qua phỏng vấn, hoặc một yêu cầu thô (raw requirement) họ gửi
(tin nhắn, email, phiếu FDVC-T08, file Excel, biểu mẫu).
Người lập: skill handle-requirements (hoặc BA). Người thẩm định: Technical Supporter.
Đầu ra dùng cho: skill generate-docs sinh PROJECT_CHARTER.md (FDVC-S03), BRD.md (FDVC-S04) và
TRACEABILITY.md (FDVC-S05). Chỉ bản có trạng thái Verified mới được dùng.

Ba nguyên tắc tài liệu phải thể hiện (ba phần chính):
  1. Mọi yêu cầu đều có phương án khả thi, và phương án được xem xét từ hai phía.
  2. Mọi yêu cầu được nêu rõ và lập tài liệu cho từng phiên bản, để có thể thay đổi.
  3. Quan hệ hợp tác giữa tổ chức thụ hưởng và dự án được thiết lập trước khi làm.

Tiêu chí một yêu cầu đạt chất lượng (rà trước khi gửi thẩm định):
  - Mạch lạc: một yêu cầu một ý; ai làm, làm gì, trên dữ liệu nào.
  - Nhất quán: không mâu thuẫn với yêu cầu khác, với quy trình hay quy định của tổ chức.
  - Kết quả được mô tả chính xác: đạt khi nào, quan sát thấy gì.
  - Hậu quả được mô tả rõ: không đáp ứng thì tổ chức mất gì.
  - Truyền đạt theo SMART: cụ thể, đo được, làm được, đúng vấn đề, có thời hạn.

Quy tắc điền:
  - Thay mọi [điền: ...]. Tự suy ra gắn [Giả định]; còn thiếu ghi [Chưa xác nhận] và đưa vào 2.3.
  - Con số (MOV, chi phí, đơn giá) phải đến từ người yêu cầu hoặc dữ liệu thật, không tự đặt.
  - Dự án nhỏ: mỗi bảng vài dòng, Phần 3 dùng giá trị mặc định chuẩn công ty và chỉ ghi chỗ khác.
    Dự án lớn: đủ mọi bảng, yêu cầu lớn có từ hai phương án.
  - ID không đánh lại khi sửa; yêu cầu mới lấy số tiếp theo; yêu cầu bỏ giữ ID, ghi trạng thái Bỏ.
-->

# PROPOSAL: [điền: Tên dự án]

> Phiên bản: 0.1 | Ngày: DD/MM/YYYY | Người yêu cầu: [điền: tên — bộ phận] | Người lập: [điền] | Thẩm định: [điền: Technical Supporter] | Trạng thái: Draft / Verified / Superseded | Quy mô: S / M / L

## Tóm tắt đề xuất

| Mục | Nội dung |
|---|---|
| Vấn đề chính | [điền: một câu, kèm con số nếu có] |
| Đề xuất | [điền: một câu: làm gì, cho ai] |
| Phạm vi Phase 1 | [điền: REQ-01, REQ-02…] |
| Kết luận khả thi | [Triển khai được — NN% làm được bằng vibecode; điều kiện: …] |
| Cần quyết định | [điền: các câu hỏi chặn, ai quyết, hạn] hoặc "Không có" |

## 1. Yêu cầu và phương án khả thi

### 1.1 Bối cảnh và vấn đề

<!-- Hướng dẫn: gốc của yêu cầu là vấn đề bất biến của nghiệp vụ (problem domain), không phải danh
sách tính năng. Mỗi vấn đề ghi hậu quả đo được; mỗi mục tiêu chỉ ra vấn đề nó giải quyết. -->

- **Tổ chức thụ hưởng và hiện trạng:** [điền: bộ phận, số người, quy trình đang chạy, công cụ đang dùng]

| ID | Vấn đề | Hậu quả (kèm số liệu) |
|---|---|---|
| PP-01 | [điền] | [điền: 24 giờ mỗi tháng đối chiếu tay; 8 lỗi mỗi tháng] |

| ID | Mục tiêu | Chỉ số đo (MOV): hiện tại → mục tiêu | Đo khi nào | Giải quyết |
|---|---|---|---|---|
| BO-01 | [điền] | [24 giờ → ≤ 2 giờ mỗi tháng] | [2 tháng sau go-live] | PP-01 |

### 1.2 Danh sách yêu cầu (Requirement Register)

<!-- Hướng dẫn: ghi đúng lời người yêu cầu, viết lại cho rõ nhưng không đổi ý. Loại: Chức năng (hệ
thống làm gì) / Chất lượng (nhanh, an toàn, dùng trên điện thoại…) / Ràng buộc (luật, quy định,
công nghệ bắt buộc, thời hạn). -->

| ID | Yêu cầu (ai, làm gì, kết quả mong đợi) | Hậu quả nếu không đáp ứng | Loại | Nguồn | Ưu tiên | Giải quyết |
|---|---|---|---|---|---|---|
| REQ-01 | [điền: Nhân viên gửi đơn nghỉ trên điện thoại; quản lý nhận thông báo ngay] | [điền: đơn tiếp tục trôi trong Zalo, duyệt trễ 2,5 ngày] | Chức năng | [điền: trưởng phòng HR, phỏng vấn 10/11] | P0 | PP-01, BO-01 |

### 1.3 Phương án giải quyết

<!-- Hướng dẫn: mỗi yêu cầu có ít nhất một phương án khả thi. Yêu cầu lớn hoặc khó (mức C, D, E) có từ
hai phương án, kể cả phương án không cần phần mềm (đổi quy trình, dùng công cụ có sẵn). -->

| REQ | Phương án | Mô tả | Ưu điểm | Nhược điểm | Chọn |
|---|---|---|---|---|---|
| REQ-01 | A | [điền] | [điền] | [điền] | ✔ |
| REQ-01 | B | [điền] | [điền] | [điền] | |

### 1.4 Đánh giá khả thi từ hai phía

<!-- Hướng dẫn: theo FDVC-S01 §V. Gate pháp lý chạy trước. Mỗi ô ghi Đạt / Có điều kiện / Chưa đạt
kèm căn cứ ngắn. "Phía tổ chức thụ hưởng" = giá trị nhận được và khả năng tiếp nhận; "Phía dự án" =
năng lực, công sức và trợ giúp cần thêm. -->

**Gate pháp lý:** [Đạt — điền: mục đích hợp pháp, dữ liệu xử lý có căn cứ]

| Khía cạnh | Phía tổ chức thụ hưởng | Phía dự án | Đánh giá |
|---|---|---|---|
| Kinh tế | [điền: BO-01 24 → 2 giờ/tháng] | [điền: công sức, thu hồi vốn N tháng hoặc [Chưa xác nhận]] | [Đạt] |
| Vận hành | [điền: người dùng, thiết bị, mức thay đổi quy trình] | [điền: hạ tầng chuẩn công ty, người vận hành] | |
| Kỹ thuật | [điền: dữ liệu, hệ thống cần kết nối] | [điền: NN% vibecode; phần cần Technical Supporter] | |
| Kế hoạch | [điền: mốc mong muốn, thời gian tham gia nghiệm thu] | [điền: công sức, phase, người làm] | |
| Chính trị – xã hội | [điền: ảnh hưởng tới nhân viên, khách hàng, quy định] | [điền: dữ liệu cá nhân, bảo mật] | |

**Kết luận theo từng yêu cầu:**

| REQ | Phương án | Mức (A–E) | Kết luận | Điều kiện / việc cần điều chỉnh | Phase |
|---|---|---|---|---|---|
| REQ-01 | A | [A] | [Khả thi / Khả thi có điều kiện / Cần điều chỉnh] | [điền hoặc "—"] | [1] |

### 1.5 Phạm vi, phân phase và ước lượng

| Trong phạm vi Phase 1 | Phase sau | Ngoài phạm vi (đã xác nhận không cần) |
|---|---|---|
| [REQ-01, REQ-02] | [REQ-05] | [điền] |

- **Ước lượng sơ bộ:** Phase 1 [điền: N–M phiên vibecode ≈ X tuần / man-days]; toàn bộ [điền]. Mức tự tin: [Cao / Trung bình / Thấp].
- **Khả năng làm được bằng vibecode:** Phase 1 [NN%] · Toàn bộ [NN%] ([Xanh / Vàng / Đỏ]).
- **Phân công:** người yêu cầu cùng AI làm [điền]; Technical Supporter [điền]; đội phát triển [điền hoặc "Không có"].

## 2. Yêu cầu được lập tài liệu theo phiên bản

### 2.1 Quy tắc phiên bản

| Phiên bản | Ý nghĩa | Ai đổi |
|---|---|---|
| 0.x | Draft, đang khai thác và sửa | Người lập |
| 1.0 | **Verified**: Technical Supporter đã thẩm định, người yêu cầu đã đồng ý. Đầu vào của `generate-docs` | Technical Supporter |
| 1.1, 1.2… | Bổ sung hoặc thay đổi yêu cầu sau khi đã Verified. Mỗi lần đổi ghi dòng ở 2.4 và đi qua cách thay đổi ở 3.3 | Người lập, Technical Supporter thẩm định lại |
| 2.0 | Đổi phạm vi lớn (module mới, đối tượng người dùng mới) | Như trên, kèm phê duyệt lại Charter |

Trạng thái từng yêu cầu: `Đề xuất` · `Đã thống nhất` · `Thay đổi` (ghi phiên bản đổi) · `Hoãn` · `Bỏ` (giữ ID, ghi lý do).

### 2.2 Theo dõi yêu cầu (Requirement Tracking)

<!-- Hướng dẫn: điểm đầu của ma trận truy vết. Cột "Đặc tả trong BRD" do generate-docs điền khi sinh
BRD; từ đó theo dõi tiếp ở docs/TRACEABILITY.md. -->

| REQ | Có từ phiên bản | Đổi ở phiên bản | Trạng thái | Đặc tả trong BRD (BO, UC, FR, NFR) |
|---|---|---|---|---|
| REQ-01 | 0.1 | — | Đề xuất | [điền khi có BRD: UC-001, FR-001, FR-002] |

### 2.3 Giả định và câu hỏi còn mở

| ID | Nội dung | Loại | Liên quan | Người trả lời / xác nhận | Hạn | Chặn Phase 1? |
|---|---|---|---|---|---|---|
| A-01 | [điền] | Giả định | [REQ-01] | [điền] | | [Không] |
| Q-01 | [điền] | Câu hỏi | [REQ-03] | [điền] | [điền] | [Có] |

### 2.4 Lịch sử phiên bản

| Phiên bản | Ngày | Người sửa | Thay đổi | Yêu cầu bị ảnh hưởng |
|---|---|---|---|---|
| 0.1 | DD/MM/YYYY | [điền] | Bản Draft đầu tiên | REQ-01…REQ-0n |

## 3. Quan hệ hợp tác giữa tổ chức thụ hưởng và dự án

<!-- Hướng dẫn: dự án nội bộ dùng giá trị mặc định của chương trình vibecode (FDVC-D01) và chỉ ghi
chỗ khác. Mục đích: hai bên biết trước nói chuyện qua đâu, đổi yêu cầu thế nào, nhận gì, thử ra
sao, khi nào coi là xong. -->

### 3.1 Các bên và đầu mối

| Vai trò | Họ tên | Trách nhiệm chính | Quyền quyết định |
|---|---|---|---|
| Người yêu cầu (Product Owner) | [điền] | Cung cấp nghiệp vụ, dữ liệu mẫu, thử và nghiệm thu | Nghiệp vụ: làm gì, cho ai, ưu tiên |
| Technical Supporter | [điền] | Thẩm định, rà kỹ thuật, hỗ trợ hạng mục khó | Kỹ thuật, bảo mật, dữ liệu thật, chi phí hạ tầng |
| Người duyệt / Sponsor | [điền] | Phê duyệt phạm vi và nguồn lực | Phê duyệt Charter, nghiệm thu cuối |

### 3.2 Kênh thông tin liên lạc

| Kênh | Dùng cho | Tần suất / thời gian phản hồi |
|---|---|---|
| [điền: nhóm chat dự án] | Trao đổi hằng ngày, hỏi nhanh | [Phản hồi trong 1 ngày làm việc] |
| [điền: họp review] | Xem bản chạy thử, chốt quyết định | [Cuối mỗi phase hoặc mỗi 1–2 tuần] |
| Tài liệu trong `docs/` | Nguồn sự thật duy nhất của yêu cầu, quyết định, tiến độ | Cập nhật ngay khi có thay đổi |

### 3.3 Cách nêu yêu cầu và thay đổi yêu cầu

| Loại thay đổi | Ví dụ | Cách xử lý | Ai duyệt |
|---|---|---|---|
| Nhỏ | Đổi nhãn, thêm cột hiển thị, sửa lỗi | Nói trực tiếp trong phiên vibecode, ghi `BACKLOG.md` | Người yêu cầu |
| Vừa | Đổi một luồng trong chức năng đã có, thêm trường dữ liệu | Ghi `CHANGELOG.md` kèm ID chức năng, cập nhật ma trận truy vết | Người yêu cầu, báo Technical Supporter |
| Lớn | Chức năng hay module mới, vai trò mới, tích hợp mới, dữ liệu nhạy cảm | Thêm REQ mới, tăng phiên bản PROPOSAL, phân tích tác động trên `TRACEABILITY.md`, cập nhật BRD và Charter | Technical Supporter thẩm định, người duyệt phê duyệt |

- **Ai được nêu yêu cầu:** [điền: người yêu cầu và người được họ uỷ quyền; người dùng khác gửi qua người yêu cầu].
- **Nêu thế nào:** [điền: qua kênh 3.2, mô tả theo mẫu "ai — làm gì — để được gì"].

### 3.4 Cách chuyển giao và tiêu chí đánh giá

| Chuyển giao | Hình thức | Tiêu chí đánh giá |
|---|---|---|
| Bộ tài liệu thống nhất (Charter, BRD) | File trong `docs/` | Hai bên phê duyệt |
| Bản chạy thử từng chức năng | Chạy trên máy (Local) | Đạt mọi acceptance criteria của chức năng |
| Bản phát hành Phase 1 | Tên miền nội bộ trên Coolify | UAT đạt với từng vai trò; không còn lỗi mức Cao |
| Kết quả sau go-live | Số liệu đo MOV | Đạt chỉ số BO-xx tại thời điểm đo |

### 3.5 Cách kiểm thử và thông báo lỗi

- **Ai thử, ở đâu:** [điền: người yêu cầu và 1–2 người dùng mỗi vai trò, với dữ liệu thử đã ẩn danh, trên bản Local hoặc bản thử].
- **Báo lỗi gồm:** chức năng hoặc màn hình; các bước đã làm; kết quả mong đợi; kết quả thực tế; ảnh chụp màn hình; vai trò đang dùng.

| Mức lỗi | Ví dụ | Thời gian xử lý |
|---|---|---|
| Cao | Sai dữ liệu, sai quyền, không dùng được chức năng chính | Sửa trước khi phát hành; bản đang chạy: [trong 1 ngày làm việc] |
| Trung bình | Chức năng chạy nhưng sai một trường hợp | [Trong phase hiện tại] |
| Thấp | Giao diện, câu chữ | [Gom vào lần cập nhật kế tiếp] |

### 3.6 Kết thúc từng giai đoạn (nghiệm thu)

| Giai đoạn | Điều kiện kết thúc | Người xác nhận | Ghi nhận ở |
|---|---|---|---|
| 1. Proposal | PROPOSAL Verified | Technical Supporter, người yêu cầu | PROPOSAL §4 |
| 2. Agreement | Charter và BRD được phê duyệt | Người duyệt, Technical Supporter | Charter phần phê duyệt, BRD §7.6 |
| 3. Design | Technical Supporter duyệt `SYSTEM_DESIGN.md`; người yêu cầu duyệt `STYLE_DESIGN.md` | Technical Supporter, người yêu cầu | `GUIDE.md` Document Register |
| 4. Implementation | Mọi chức năng P0 đạt acceptance criteria | Người yêu cầu | `BACKLOG.md`, `TRACEABILITY.md` |
| 5. Release | UAT đạt, phát hành, AS-BUILT được xác nhận | Người yêu cầu, Technical Supporter | `releases/AS-BUILT-vX.Y.md` |

Không đạt điều kiện thì giai đoạn chưa kết thúc: ghi việc còn thiếu, người làm và hạn, rồi xác nhận lại.

## 4. Thẩm định và xác nhận

- [ ] Gate pháp lý Đạt.
- [ ] Mỗi yêu cầu đạt tiêu chí chất lượng (mạch lạc, nhất quán, kết quả và hậu quả rõ, SMART).
- [ ] Mỗi yêu cầu có phương án được chọn và kết luận khả thi; yêu cầu "Cần điều chỉnh" đã có phương án thay thế.
- [ ] Phạm vi Phase 1 và "Ngoài phạm vi" đã được người yêu cầu xác nhận.
- [ ] Phần 3 đã được hai bên đồng ý.
- [ ] Không còn câu hỏi chặn Phase 1, hoặc đã có người và hạn trả lời.

| Họ tên | Vai trò | Kết luận | Ngày |
|---|---|---|---|
| [điền] | Technical Supporter | Verified / Cần sửa (ghi lý do) | |
| [điền] | Người yêu cầu | Đồng ý | |
