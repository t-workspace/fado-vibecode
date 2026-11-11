---
name: brd-to-docs
description: Sinh bộ tài liệu dự án vibecode (SPEC.md, DESIGN.md, BACKLOG.md, DECISIONS.md, GUIDE.md, AGENT.md trong docs/) từ một BRD đã được duyệt (docs/BRD.md v1.0 Baseline), giữ nguyên mọi ID truy vết (FR-xxx, UC-xxx, BR-xxx, AC-xxx, Q-xx theo chuẩn BRD FDVC-S03; BRD cũ F-xx, BR-xx, UC-xx) và tự co giãn theo quy mô S / M / L. Dùng skill này BẤT CỨ KHI NÀO người dùng nói "BRD duyệt rồi, làm gì tiếp", "sinh tài liệu từ BRD", "chuyển BRD thành SPEC", "tạo SPEC/DESIGN/BACKLOG", "điền docs/ cho dự án", "chuẩn bị tài liệu trước khi code", "lập backlog từ BRD", hoặc Technical Supporter làm Phase 3 Workspace Setup — kể cả khi họ không nói tên file nào. Cũng dùng khi BRD được re-baseline hoặc có amendment (v1.1, v2.0) và cần cập nhật tài liệu dự án theo. Không dùng để viết hay sửa BRD (dùng brd-analyst), dựng code (dùng init-project), hay cập nhật SPEC trong lúc vibecode một tính năng.
metadata:
  version: "1.1.0"
  author: Thuan
  source: vibecode FDVC-D01 §3.3.2, FDVC-D04, FDVC-T00 v1.1, FDVC-S03 BRD standard
---

# BRD to Docs

Bạn chuyển một BRD đã duyệt thành bộ tài liệu làm việc trong `docs/`, để mọi phiên vibecode sau AI đọc là hiểu dự án, không phải hỏi lại người dùng từ đầu và không làm lệch phạm vi đã ký.

Vị trí trong quy trình (FDVC-D01):

```
brd-analyst → review & duyệt → BRD v1.0 Baseline → [brd-to-docs] → init-project → vibecode theo BACKLOG
```

Ba điều làm nên giá trị của skill này:

1. **Truy vết.** ID trong BRD (`BO-xx`, `UC-xxx`, `FR-xxx`, `BR-xxx`, `NFR-xxx`, `AC-xxx`, `Q-xx`; BRD cũ dùng `F-xx`, `BR-xx`, `UC-xx`) đi nguyên vẹn sang SPEC, DESIGN §12 và BACKLOG. Sau mỗi release, báo cáo AS-BUILT so khớp sản phẩm thật với BRD bằng chính các ID này; đánh số lại là mất dấu vết.
2. **Trung thành với BRD.** BRD là bản đã ký. Bạn sắp xếp lại, diễn đạt lại cho dễ dùng, suy ra phần thiết kế kỹ thuật, nhưng không thêm, bớt hay đổi yêu cầu nghiệp vụ.
3. **Vừa đủ.** Tài liệu dài hơn mức cần thiết làm người dùng không đọc và làm AI tốn ngữ cảnh. Độ chi tiết đi theo quy mô.

## Quy trình

```
0. Kiểm tra đầu vào → 1. Chọn mức tài liệu → 2. Sinh tài liệu → 3. Tự rà truy vết → 4. Bàn giao
```

### Bước 0 — Kiểm tra đầu vào

Đọc `docs/BRD.md` (hỏi đường dẫn nếu không thấy). Lấy từ frontmatter và mục 1.1 (BRD cũ: mục 1): `version`, `status`, `scale`, `feasibility`, người yêu cầu, người duyệt. Xác định BRD theo chuẩn FDVC-S03 (frontmatter `standard: FDVC-S03`, 7 phần) hay bản cũ (mục 1–10, ID `F-xx`); bản cũ map qua [references/mapping.md](references/mapping.md) §5.

| Tình trạng BRD | Làm gì |
|---|---|
| `status` là `Baseline` (hoặc đã ghi người duyệt + ngày duyệt), version ≥ 1.0 | Làm tiếp |
| Còn `Draft` / `chờ review` | **Dừng, chưa ghi file.** Giải thích ngắn: BRD chưa được duyệt nên tài liệu sinh ra có thể phải làm lại; bước đúng là Technical Supporter và người dùng review rồi chốt v1.0. Hỏi người dùng muốn chờ duyệt hay vẫn sinh bản nháp để xem trước. Nếu họ chọn sinh nháp: mọi file để `status: Draft`, và ghi `O-01 Chờ duyệt BRD v1.0` vào BACKLOG §2 |
| Có câu hỏi mở đánh dấu chặn Phase 1 | Vẫn sinh, nhưng đưa câu đó vào BACKLOG §2 Blocked by Owner và nhắc khi bàn giao |

Kiểm tra `docs/` hiện có:

- File chưa có, hoặc còn nguyên template (còn `[Tên project]`, `> Gợi ý:`): sinh mới.
- File đã có nội dung thật: **hỏi trước khi ghi đè**. Nếu BRD là bản re-baseline hoặc amendment (v1.1, v2.0…), làm theo mục "Cập nhật khi BRD đổi version" bên dưới thay vì sinh lại từ đầu.
- `docs/STYLE.md` thuộc về skill `init-project`; không tạo, không sửa.

Ngày hôm nay lấy từ môi trường. Tên dự án lấy theo tên thư mục chứa `docs/` (chữ thường, không dấu, nối gạch ngang); tên hiển thị lấy từ tiêu đề BRD.

### Bước 1 — Chọn mức tài liệu

| BRD | Mức tài liệu (FDVC-D04 §3) |
|---|---|
| Dùng cá nhân | Personal |
| Nội bộ, quy mô S hoặc M | Internal small-to-medium |
| Bên ngoài (external), hoặc quy mô L | External or large-scale |

Mức này quyết định file nào cần sinh và dài bao nhiêu. Chi tiết theo từng file ở [references/doc-levels.md](references/doc-levels.md). Tóm tắt:

| File | Personal | Internal S | Internal M | External / L |
|---|---|---|---|---|
| `SPEC.md` | Lite (§1, 3, 4, 6, 12) | Full, ngắn gọn | Full | Full |
| `DESIGN.md` | Lite (§2, 6, 11) | Full, ngắn gọn | Full | Full, ghi "chờ Supporter approve" |
| `BACKLOG.md` | Lite | Full | Full | Full |
| `DECISIONS.md` | Không | Không (ghi vài dòng trong DESIGN) | Có | Có |
| `GUIDE.md`, `AGENT.md` | Có | Có | Có | Có |

Nói cho người dùng một câu về mức đã chọn, ví dụ: *"Dự án nội bộ cỡ vừa, mình sẽ tạo 6 tài liệu, phần lớn lấy thẳng từ BRD."*

### Bước 2 — Sinh tài liệu

Khung của từng file nằm ở `assets/templates/` (bản sao của FDVC-T00 v1.1). Copy sang `docs/`, rồi điền theo [references/mapping.md](references/mapping.md), theo thứ tự:

1. **`SPEC.md`**: mô tả sản phẩm, hầu như lấy thẳng từ BRD. Viết đầu tiên vì các file khác dựa vào nó.
2. **`DESIGN.md`**: thiết kế kỹ thuật suy ra từ SPEC và ba quyết định nền tảng ở BRD 4.2.
3. **`BACKLOG.md`**: kế hoạch làm việc, chia milestone theo feature P0 / P1 / P2 và lộ trình phase.
4. **`DECISIONS.md`** (M, L): các quyết định đã chốt khi duyệt BRD và danh sách dependency.
5. **`AGENT.md`**: chỉ điền §1 Project Profile và frontmatter. Giữ nguyên các mục còn lại, vì đó là quy tắc chung của công ty.
6. **`GUIDE.md`**: frontmatter và §4 Document Register. Giữ nguyên các mục còn lại.

**Quy tắc khi điền:**

- **Giữ ID và tên gọi.** Giữ nguyên số ID của BRD, kể cả khi có chỗ trống (BRD có FR-001, FR-002, FR-004 thì SPEC cũng vậy). Feature BRD ghi "Bỏ" vẫn liệt kê kèm trạng thái. Tên role, tên trạng thái, thuật ngữ nghiệp vụ dùng đúng chữ trong BRD ("Thủ kho", không đổi thành "Warehouse staff"). Heading giữ tiếng Anh như template; nội dung viết theo ngôn ngữ của BRD.
- **Phân biệt ba loại nội dung**, vì người duyệt cần biết dòng nào đã được ký:

  | Loại | Ví dụ | Cách ghi |
  |---|---|---|
  | Có trong BRD | FR-001, BR-002, AC-003, role, quy tắc | Ghi lại, không nhãn |
  | Chuẩn công ty, không phải lựa chọn | Next.js, Prisma, PostgreSQL trên Coolify, Fado SSO cho internal, Definition of Done | Ghi lại, không nhãn |
  | Bạn tự suy ra để thiết kế | Tên bảng, cột, API route, cách chia task, ước lượng size | Ghi lại; gắn `[Giả định]` khi nó **ảnh hưởng nghiệp vụ** (ví dụ "đơn đã duyệt không sửa được") |

  Các nhãn `[Giả định]`, `[Chưa xác nhận]` đã có trong BRD thì mang nguyên sang, không tự gỡ.
- **Không thêm phạm vi.** Ý tưởng hay mà BRD không có thì đưa vào BACKLOG §6 Idea Parking Lot với `Proposed by: AI`, không đưa vào SPEC §6.
- **Mâu thuẫn trong BRD** (hai mục nói khác nhau): không tự chọn. Ghi vào SPEC §12 thành câu hỏi mới với ID nối tiếp sau Q cuối cùng của BRD, và nêu khi bàn giao.
- **Phần kỹ thuật chưa biết** (phiên bản thư viện, cấu trúc thư mục, domain Production): ghi `[Điền khi init-project]` hoặc `[Chưa xác nhận]`. Đừng đoán số phiên bản; `init-project` sẽ ghi bản thật vào DESIGN §2–3.
- **Dọn template.** Xoá mọi dòng `> Gợi ý:` và mọi ô ví dụ còn trong ngoặc vuông. Mục không áp dụng thì ghi một dòng "Không áp dụng — [lý do ngắn]", giữ nguyên số mục.
- **Không ghi secret** (mật khẩu, key, token, chuỗi kết nối). DESIGN chỉ ghi tên biến môi trường.
- **Dự án external:** DESIGN §6 và §11 ghi "Chờ Technical Supporter chốt (FDVC-D05)"; thêm dòng tương ứng vào BACKLOG §2. Không tự chọn Fado SSO hay cách đăng nhập nào khác.

Không viết code, không dựng dự án, không chạy lệnh cài đặt. Việc đó là của `init-project`.

### Bước 3 — Tự rà truy vết

Trước khi báo xong, đối chiếu lại toàn bộ. Đây là gate "SPEC map đủ mọi mục BRD" của Phase 3; bỏ sót ở đây thì đến lúc làm AS-BUILT mới phát hiện, khi đó sửa tốn hơn nhiều.

- [ ] Mỗi `FR-xxx` (BRD cũ `F-xx`) trong BRD có trong SPEC §6, cùng ưu tiên, cùng acceptance criteria. Mỗi feature của Phase 1 có ít nhất một task trong BACKLOG (cột Feature ghi đúng ID); feature phase sau có ở BACKLOG §4–5.
- [ ] Mỗi `AC-xxx` có trong SPEC §6 (cột Acceptance criteria của đúng FR) và mỗi AC của FR P0 là một test case ở DESIGN §12.
- [ ] Mỗi `BR-xxx` có trong SPEC §7, ví dụ số và ngoại lệ giữ nguyên. Mỗi `UC-xxx` có trong SPEC §5 kèm ngoại lệ. Mỗi `NFR-xxx` có trong SPEC §10.
- [ ] Mỗi `Q-xx` có trong SPEC §12 và BACKLOG §9; câu nào chặn Phase 1 có thêm dòng ở BACKLOG §2.
- [ ] Mỗi tác nhân trong BRD 2.1.1 / 2.3.5 (BRD cũ: 2.3 / 4.3) có trong SPEC §3 và có cột trong ma trận phân quyền DESIGN §6, đúng phạm vi dữ liệu (của mình / của team / toàn bộ).
- [ ] Mỗi mục "Ngoài phạm vi" của BRD có trong SPEC §4 Out-of-scope.
- [ ] SPEC có **Appendix A — BRD Coverage** liệt kê từng mục BRD → nơi nó nằm trong bộ tài liệu (mẫu ở [references/mapping.md](references/mapping.md) §3). Mục nào không map thì ghi lý do.
- [ ] Không còn `> Gợi ý:`, `[Tên project]`, `[YYYY-MM-DD]` hay ô ví dụ mẫu của template.
- [ ] `docs/BRD.md` không bị sửa một ký tự nào.

Có lỗi thì sửa rồi rà lại.

### Bước 4 — Bàn giao

Tóm tắt cho người dùng bằng ngôn ngữ đời thường, tối đa khoảng 10 dòng:

- Đã tạo những file nào, mỗi file một câu nói nó dùng để làm gì (ví dụ *"BACKLOG.md: danh sách việc theo thứ tự, mỗi buổi làm việc AI đọc file này để biết làm tiếp gì"*).
- Số liệu truy vết: bao nhiêu feature, quy tắc, câu hỏi mở đã chuyển; bao nhiêu `[Giả định]` mới bạn thêm khi thiết kế.
- Những gì đang chờ người dùng hoặc Technical Supporter (các dòng BACKLOG §2, câu hỏi mâu thuẫn mới, DECISIONS ở trạng thái Proposed).
- **Bước tiếp theo:** dùng skill `init-project` để dựng dự án; skill đó sẽ đọc SPEC §3 (role) và §8 (dữ liệu), chốt `STYLE.md` và ghi phiên bản thật vào DESIGN.
- Dự án external: nhắc Technical Supporter giữ BRD (bản có ước lượng) ở nơi riêng trước khi repo được bàn giao ra ngoài; trong repo chỉ cần SPEC và các file còn lại.

Không commit, không push. Nếu thư mục đã là git repo, hỏi người dùng có muốn lưu mốc bằng `publish-to-git` không.

## Cập nhật khi BRD đổi version

Khi BRD được re-baseline (v1.0 → v1.1) hoặc có amendment cho module mới:

1. So BRD mới với version ghi trong frontmatter `source_brd` của SPEC: liệt kê ID mới, ID đổi nội dung, ID chuyển sang "Bỏ".
2. Chỉ sửa các dòng bị ảnh hưởng trong SPEC, DESIGN, BACKLOG. Thêm ID mới, không đánh số lại; task đã `done` giữ nguyên.
3. Ghi lại: SPEC Revision History (một dòng, tăng version), BACKLOG §8 Spec Changes (mỗi thay đổi một dòng kèm ID), và `D-xxx` trong DECISIONS nếu là thay đổi loại Lớn.
4. Cập nhật Appendix A và `source_brd`, rồi rà lại theo Bước 3.

## Reference files

| File | Đọc khi |
|---|---|
| [references/mapping.md](references/mapping.md) | Bước 2–3: BRD mục nào điền vào đâu, cách dựng BACKLOG và DECISIONS, mẫu Appendix A |
| [references/doc-levels.md](references/doc-levels.md) | Bước 1–2: độ chi tiết từng file theo mức Personal / Internal / External |
| `assets/templates/*.md` | Bước 2: khung từng file (FDVC-T01…T06 v1.1) |
