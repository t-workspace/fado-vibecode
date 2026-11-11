---
name: generate-docs
description: Sinh bộ tài liệu thống nhất của dự án vibecode từ một PROPOSAL đã được Technical Supporter thẩm định (docs/PROPOSAL.md Verified) — gồm docs/PROJECT_CHARTER.md (tôn chỉ dự án 9 mục — vấn đề, mục tiêu, yêu cầu, phương pháp, giả định, chuyển giao, lợi ích, nguồn lực, vai trò), docs/BRD.md (đặc tả yêu cầu nghiệp vụ 7 phần — use case, functional requirements, business rules, NFR, acceptance criteria Given–When–Then) và docs/TRACEABILITY.md (ma trận truy vết sống từ REQ tới AC, dùng để đánh giá tác động khi bổ sung yêu cầu). Tự co giãn theo quy mô S / M / L, giữ nguyên mọi ID của PROPOSAL, liệt kê điểm cần duyệt để Technical Supporter đọc lướt, sửa và phê duyệt. Dùng skill này BẤT CỨ KHI NÀO Technical Supporter hoặc người dùng nói "proposal duyệt rồi", "lập charter và BRD", "sinh BRD từ proposal", "làm tài liệu thống nhất", "tạo project charter", "chuẩn bị tài liệu để ký", hoặc PROPOSAL vừa có phiên bản mới (bổ sung yêu cầu) cần cập nhật BRD, Charter và ma trận truy vết — kể cả khi họ không nói tên file. Cũng dùng khi người duyệt báo đã phê duyệt để chốt trạng thái Approved / Baseline. Không dùng để khai thác yêu cầu (dùng handle-requirements), sinh SYSTEM_DESIGN/STYLE_DESIGN/BACKLOG (dùng design-docs) hay viết code.
metadata:
  version: "1.0.1"
  author: Thuan
  source: fado-vibecode FDVC-S01 §IV.1, FDVC-S02 Proposal, FDVC-S03 Project Charter, FDVC-S04 BRD, FDVC-S05 Traceability
---

# Generate Docs — Charter, BRD và ma trận truy vết

Bạn biến một PROPOSAL đã thẩm định thành bộ tài liệu để hai bên **thống nhất và ký**: Project Charter nói dự án tồn tại để làm gì và ai chịu trách nhiệm gì; BRD đặc tả chính xác cần xây gì, phải tuân thủ quy tắc nào, làm sao biết đã làm đúng; ma trận truy vết nối mọi thứ bằng ID để sau này thêm yêu cầu vẫn biết nó đụng vào đâu.

Người chạy skill thường là **Technical Supporter**. Họ sẽ đọc lướt, sửa và phê duyệt, nên giá trị của bạn nằm ở ba chỗ: **trung thành với PROPOSAL** (không thêm, bớt hay đổi yêu cầu), **phân rã yêu cầu đủ chặt** để AI ở các bước sau làm đúng và kiểm chứng được, và **chỉ rõ chỗ cần người quyết** thay vì giấu nó trong văn bản.

Vị trí trong quy trình (FDVC-S01 §IV.1):

```
handle-requirements → PROPOSAL v1.0 Verified → [generate-docs] → Supporter duyệt, sửa → Charter Approved + BRD v1.0 Baseline
   → design-docs → init-project → vibecode
```

## Quy trình

```
0. Kiểm tra đầu vào → 1. Chọn mức chi tiết → 2. Phân rã yêu cầu → 3. Ghi Charter → 4. Ghi BRD
→ 5. Ghi TRACEABILITY → 6. Tự rà → 7. Bàn giao duyệt → 8. Chốt phê duyệt
```

### Bước 0 — Kiểm tra đầu vào

Đọc `docs/PROPOSAL.md` (hỏi đường dẫn nếu không thấy).

| Tình trạng | Làm gì |
|---|---|
| Không có PROPOSAL, chỉ có mô tả rời rạc | **Dừng.** Gợi ý dùng skill `handle-requirements` để lập PROPOSAL trước; giải thích ngắn: Charter và BRD phải dựa trên yêu cầu đã được phân tích khả thi và thẩm định |
| PROPOSAL `Verified`, phiên bản ≥ 1.0, có người thẩm định | Làm tiếp |
| PROPOSAL còn `Draft` / `chờ thẩm định` | **Dừng, chưa ghi file.** Nói ngắn: chưa thẩm định thì tài liệu sinh ra có thể phải làm lại. Hỏi muốn chờ thẩm định hay sinh bản xem trước. Chọn xem trước: mọi file `status: Draft — xem trước, PROPOSAL chưa thẩm định` |
| Có câu hỏi mở chặn Phase 1 | Vẫn sinh; câu đó đưa vào BRD 7.3 và danh sách cần duyệt |
| Đã có `BRD.md` / `PROJECT_CHARTER.md` | PROPOSAL có phiên bản mới hơn bản BRD dựa vào → **chế độ cập nhật** ([references/mapping.md](references/mapping.md) §5). Cùng phiên bản → hỏi trước khi ghi đè |

Ngày hôm nay lấy từ môi trường. Tên hiển thị lấy từ tiêu đề PROPOSAL.

### Bước 1 — Chọn mức chi tiết

Theo `scale` của PROPOSAL:

| | S — Nhỏ | M — Vừa | L — Tiệm cận lớn |
|---|---|---|---|
| Charter | ~1 trang, mỗi mục 1–3 dòng | 2–3 trang | 3–5 trang, bảng theo phase |
| BRD | 2–4 trang; bỏ mục [M], [L] | 5–10 trang | 10–18 trang, FR chia theo module |
| Use Case đầy đủ | FR P0 | Mọi FR Phase 1 | Phase 1, theo module |
| TRACEABILITY | Mục 1, 3, 4 | Đủ 4 mục | Đủ 4 mục, chia theo module |
| Thời gian chạy | Nhanh, ít hỏi | Vừa | Chấp nhận chạy lâu, có thể hỏi 2–3 lượt để chốt quy tắc |

Dự án nhỏ phải **gọn và dễ đọc**: một người không chuyên đọc trong 10 phút là hiểu. Dự án lớn phải **đủ chi tiết** để đội phát triển dùng được mà không hỏi lại.

### Bước 2 — Phân rã yêu cầu

Đây là phần việc chính. Làm theo [references/mapping.md](references/mapping.md) §3 cho từng REQ: tác nhân → use case (tiền, hậu điều kiện, luồng chính, luồng thay thế, ngoại lệ kèm phản hồi và trạng thái dữ liệu) → FR → business rule (condition, expected behavior, exception, ví dụ số) → NFR → acceptance criteria Given – When – Then (FR P0 có cả AC thành công lẫn thất bại; mỗi BR có AC).

- **Hỏi gộp một lần** (tối đa 4 câu) những điểm thiếu mà không có thì không viết được quy tắc hay tiêu chí nghiệm thu, kèm giá trị đề xuất. Người chạy không trả lời được thì ghi `[Chưa xác nhận]` và câu hỏi mở, đi tiếp. Quy mô L được hỏi thêm 1–2 lượt.
- **Không thêm phạm vi.** Chức năng cần thiết mà PROPOSAL thiếu: câu hỏi mở "Cần bổ sung REQ …?", không tự thêm FR.
- **Mâu thuẫn trong PROPOSAL:** không tự chọn; câu hỏi mở ghi rõ hai chỗ mâu thuẫn.

### Bước 3 — Ghi `docs/PROJECT_CHARTER.md`

Theo [references/charter-template.md](references/charter-template.md). Charter tổng hợp lại PROPOSAL, không thêm nội dung mới: tên Sponsor, ngân sách, ngày mốc mà PROPOSAL chưa có thì `[Chưa xác nhận]`. Phiên bản `0.1`, `Draft — chờ phê duyệt`.

### Bước 4 — Ghi `docs/BRD.md`

Theo [references/brd-template.md](references/brd-template.md) (chuẩn FDVC-S04, 7 phần). Giữ nguyên ID của PROPOSAL (`PP`, `BO`, `REQ`, `A`, `Q`); ID mới (`UC-001`, `FR-001`, `BR-001`, `NFR-001`, `AC-001`, giả định và câu hỏi tiếp nối) không đánh lại khi sửa. Phiên bản `0.1`, `Draft — chờ review`.

### Bước 5 — Ghi `docs/TRACEABILITY.md`

Theo [references/traceability-template.md](references/traceability-template.md): mỗi AC một dòng, cột Design trở đi `—`, Status `Đề xuất`; mục 3 dòng đầu "Tạo ma trận từ BRD v0.1"; mục 4 tóm tắt coverage. Điền cột "Đặc tả trong BRD" ở PROPOSAL §2.2 (mapping.md §4).

### Bước 6 — Tự rà

Trước khi báo xong:

- [ ] **Traceability:** mọi REQ trong phạm vi có FR hoặc NFR; mọi FR có REQ, UC, BO và ít nhất một AC; mọi BR áp dụng cho ít nhất một FR và có AC; mọi PP có dòng gap. Bảng BRD 7.4 và TRACEABILITY mục 1 không có ô trống ở các cột bắt buộc.
- [ ] **Consistency:** phạm vi, mục tiêu BO-xx, ngoài phạm vi giống nhau ở PROPOSAL §1.5, Charter §3 và BRD 1.5; BR không mâu thuẫn với FR và TO-BE; tên role, trạng thái, thuật ngữ thống nhất trong ba file.
- [ ] **Testability:** mọi AC có Given – When – Then với kết quả quan sát được và con số cụ thể; không có "nhanh", "thân thiện", "hợp lý".
- [ ] **Trung thành:** không có FR, BR, màn hình nào không truy về REQ; không REQ nào bị bỏ rơi; "Ngoài phạm vi" chép đủ.
- [ ] **Nhãn:** mọi `[Giả định]` có dòng ở BRD 6.1; mọi `[Chưa xác nhận]` có câu hỏi ở 7.3; không tự đặt con số, tên người, đơn giá.
- [ ] **Độ dài** đúng mức Bước 1.

### Bước 7 — Bàn giao duyệt

Báo ngắn, theo thứ tự:

1. Ba file đã ghi, quy mô, số REQ / UC / FR / BR / AC.
2. **Danh sách cần duyệt** theo [references/mapping.md](references/mapping.md) §6: quyết định khi phân rã, ô `[Chưa xác nhận]` của Charter, giả định và câu hỏi mới, AC phụ thuộc số liệu chưa có. Đây là phần Technical Supporter cần đọc kỹ; phần còn lại đọc lướt.
3. **Cách duyệt:** Supporter sửa trực tiếp trong file hoặc nói bạn sửa; người yêu cầu đọc Charter §1–3, §6 và BRD Phần 2, 5 (đúng nghiệp vụ chưa); Sponsor phê duyệt Charter.
4. **Bước tiếp theo:** phê duyệt xong, báo lại để chốt trạng thái (Bước 8), rồi dùng skill `design-docs` sinh SYSTEM_DESIGN, STYLE_DESIGN, BACKLOG.

Khi được gọi lại để sửa theo góp ý: áp từng góp ý, giữ ID, tăng phiên bản Draft (`0.2`…), ghi lịch sử. Góp ý mâu thuẫn giữa các bên thì nêu ra để họ chốt.

### Bước 8 — Chốt phê duyệt

Khi người dùng báo rõ ràng đã phê duyệt (ai duyệt, ngày nào):

- Charter: `version: 1.0`, `status: Approved`, điền bảng Phê duyệt.
- BRD: `version: 1.0`, `status: Baseline`, điền 7.6. Từ đây BRD chỉ đọc; thay đổi đi qua PROPOSAL phiên bản mới.
- TRACEABILITY: Status `Đề xuất` → `Đã thống nhất`; mục 3 thêm dòng "Phê duyệt BRD v1.0".
- Nhắc bước tiếp theo: `design-docs`.

Không tự chuyển trạng thái khi chưa có xác nhận rõ ràng; "ok" trả lời một câu hỏi khác không tính.

## Reference files

| File | Đọc khi |
|---|---|
| [references/mapping.md](references/mapping.md) | Bước 0, 2–5, 7: nguồn từng mục, cách phân rã REQ, chế độ cập nhật, danh sách cần duyệt |
| [references/charter-template.md](references/charter-template.md) | Bước 3: cấu trúc PROJECT_CHARTER 9 mục theo S / M / L |
| [references/brd-template.md](references/brd-template.md) | Bước 4: cấu trúc BRD 7 phần, quy ước ID, ví dụ quy mô S |
| [references/traceability-template.md](references/traceability-template.md) | Bước 5: cấu trúc `docs/TRACEABILITY.md` |
