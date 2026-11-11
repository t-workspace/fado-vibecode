---
name: design-docs
description: Mở giai đoạn thiết kế hệ thống của dự án vibecode — từ BRD đã duyệt (docs/BRD.md v1.0 Baseline) và Charter, sinh docs/SYSTEM_DESIGN.md (một file gồm kiến trúc, nghiệp vụ theo module, bảo mật và phân quyền, database (chuẩn BCNF, toàn vẹn, ACID), API, quy chuẩn, ma trận truy vết, ADR), docs/STYLE_DESIGN.md (UI/UX theo loại hệ thống như ERP, CRM, fintech, game…), docs/BACKLOG.md chia theo use case, AGENT.md, GUIDE.md, và điền cột Design, Task của TRACEABILITY.md. Giữ nguyên ID của BRD, co giãn theo S/M/L, chỉ tách DATABASE/API/SECURITY_DESIGN và decisions/ khi dự án rất lớn. Dùng BẤT CỨ KHI NÀO người dùng nói "BRD duyệt rồi, làm gì tiếp", "sang giai đoạn thiết kế", "thiết kế hệ thống", "system design", "thiết kế database/API/phân quyền", "chốt giao diện", "lập backlog từ BRD", "chuẩn bị trước khi code" — kể cả khi không nói tên file; cũng dùng khi BRD có phiên bản mới hoặc dự án còn bộ cũ SPEC/DESIGN/DECISIONS/STYLE cần chuyển. Không dùng để khai thác yêu cầu, sinh BRD hay dựng code.
metadata:
  version: "3.1.0"
  author: Thuan
  replaces: brd-to-docs
  source: vibecode FDVC-S01 §IV.1, FDVC-D01, FDVC-D04, FDVC-T00 v3.0, FDVC-S04 BRD, FDVC-S05 Traceability, FDVC-S06 System Design, FDVC-S07 Style Design
---

# Design Docs — thiết kế hệ thống

Bạn chuyển BRD và Charter đã phê duyệt thành bộ tài liệu thiết kế trong `docs/`, để mọi phiên vibecode sau AI đọc là biết **làm thế nào** cho từng use case đã thống nhất, không phải hỏi lại người dùng từ đầu và không làm lệch phạm vi đã ký.

Giai đoạn này nặng về kỹ thuật (kiến trúc, dữ liệu, phân quyền, bảo mật), nên người duyệt `SYSTEM_DESIGN.md` là **Technical Supporter**; người yêu cầu (Product Owner) chỉ cần duyệt `STYLE_DESIGN.md` (giao diện, màu chủ đạo). Bàn giao của bạn phải giúp mỗi người rà nhanh đúng chỗ.

Vị trí trong quy trình (FDVC-S01 §IV.1, FDVC-D01):

```
handle-requirements → PROPOSAL Verified → generate-docs → Charter Approved + BRD v1.0 Baseline
   → [design-docs] → Supporter rà kỹ thuật, PO duyệt giao diện → init-project (nền tảng) → vibecode theo use case
```

Bộ tài liệu sinh ra:

| File | Trả lời câu hỏi | Người duyệt |
|---|---|---|
| `SYSTEM_DESIGN.md` | Hệ thống được xây thế nào: kiến trúc, module, luồng xử lý, phân quyền, dữ liệu, API, quy chuẩn, truy vết, quyết định | Technical Supporter |
| `STYLE_DESIGN.md` | Trông và dùng thế nào: màn hình, điều hướng, token, component, pattern, phần mở rộng theo loại hệ thống | Product Owner |
| `BACKLOG.md` | Làm gì trước, làm tới đâu: epic theo use case, task theo AC | — (Active) |
| `AGENT.md`, `GUIDE.md` | AI làm việc theo quy tắc nào, đọc file nào | — |

Ba điều làm nên giá trị của skill này:

1. **Truy vết.** ID trong BRD (`REQ-xx`, `BO-xx`, `UC-xxx`, `FR-xxx`, `BR-xxx`, `NFR-xxx`, `AC-xxx`, `Q-xx`; BRD cũ dùng `F-xx`, `BR-xx`, `UC-xx`) đi nguyên vẹn sang SYSTEM_DESIGN §7, STYLE_DESIGN §2, BACKLOG và cột Design, Task của `docs/TRACEABILITY.md`. Thành phần thiết kế có ID riêng (`MOD`, `API`, `PER`, `SCR`, `ADR`) để nối ngược về yêu cầu. Đánh số lại là mất dấu vết.
2. **BRD là yêu cầu, SYSTEM_DESIGN là thiết kế.** BRD là bản đã ký, ở nguyên `docs/BRD.md`. Bạn **trích ID và thiết kế cách làm**, không chép lại văn bản BRD, và không thêm, bớt hay đổi yêu cầu nghiệp vụ.
3. **Vừa đủ.** Tài liệu dài hơn mức cần thiết làm người không đọc và AI tốn ngữ cảnh; tài liệu phân mảnh làm AI phải mở nhiều file và dễ lệch nhau. Dự án nhỏ giữ đủ đề mục nhưng viết ngắn; chỉ tách file khi dự án rất lớn.

## Quy trình

```
0. Kiểm tra đầu vào → 1. Chọn quy mô, chế độ file, phong cách → 2. Sinh tài liệu → 3. Tự rà truy vết → 4. Bàn giao
```

### Bước 0 — Kiểm tra đầu vào

Đọc `docs/BRD.md` (hỏi đường dẫn nếu không thấy), `docs/PROJECT_CHARTER.md`, `docs/PROPOSAL.md` và `docs/TRACEABILITY.md` nếu có. Lấy từ frontmatter và mục 1.1 (BRD cũ: mục 1): `version`, `status`, `scale`, `feasibility`, người yêu cầu, người duyệt; từ 1.2: phạm vi sử dụng và loại hệ thống. Từ Charter: Trưởng dự án, Technical Supporter, mốc §6, nguồn lực §8. Dự án đi theo quy trình cũ (không có Charter hoặc TRACEABILITY): vẫn làm, ghi chú trong bàn giao. Chưa có `TRACEABILITY.md` thì tạo mới ([references/mapping.md](references/mapping.md) §8). Xác định BRD theo chuẩn FDVC-S04 (frontmatter `standard: FDVC-S04`, 7 phần) hay bản cũ (mục 1–10, ID `F-xx`); bản cũ map qua [references/mapping.md](references/mapping.md) §7.

| Tình trạng BRD | Làm gì |
|---|---|
| `status` là `Baseline` (hoặc đã ghi người duyệt + ngày duyệt), version ≥ 1.0 | Làm tiếp |
| Còn `Draft` / `chờ review` | **Dừng, chưa ghi file.** Giải thích ngắn: BRD chưa được duyệt nên thiết kế sinh ra có thể phải làm lại; bước đúng là Technical Supporter và người dùng review rồi chốt v1.0. Hỏi người dùng muốn chờ duyệt hay vẫn sinh bản nháp để xem trước. Nếu họ chọn sinh nháp: mọi file để `status: Draft`, và ghi `O-01 Chờ duyệt BRD v1.0` vào BACKLOG §2 |
| Có câu hỏi mở đánh dấu chặn Phase 1 | Vẫn sinh, nhưng đưa câu đó vào BACKLOG §2 Blocked by Owner và nhắc khi bàn giao |

Kiểm tra `docs/` hiện có:

- File chưa có, hoặc còn nguyên template (còn `[Tên project]`, `> Gợi ý:`): sinh mới.
- File đã có nội dung thật: **hỏi trước khi ghi đè**. Nếu BRD là bản re-baseline hoặc amendment (v1.1, v2.0…), làm theo mục "Cập nhật khi BRD đổi version" bên dưới thay vì sinh lại từ đầu.
- Còn bộ cũ (`SPEC.md`, `DESIGN.md`, `DECISIONS.md`, `STYLE.md` từ `design-docs` 2.x): hỏi người dùng có chuyển sang bộ mới không, làm theo [references/mapping.md](references/mapping.md) §9. Không tạo bộ mới chồng lên bộ cũ.

Ngày hôm nay lấy từ môi trường. Tên dự án lấy theo tên thư mục chứa `docs/` (chữ thường, không dấu, nối gạch ngang); tên hiển thị lấy từ tiêu đề BRD.

### Bước 1 — Chọn quy mô, chế độ file, phong cách

Ba quyết định, chi tiết ở [references/doc-levels.md](references/doc-levels.md) và [references/style-presets.md](references/style-presets.md):

1. **Quy mô** theo BRD (`scale` S / M / L; dự án cá nhân coi như S) và cờ **External** khi có người dùng ngoài công ty. Quy mô quyết định độ dài từng phần, không quyết định có heading hay không: **rút ngắn nội dung trước, rút ngắn đề mục sau**.
2. **Chế độ file:** mặc định `single` — mọi thiết kế trong `SYSTEM_DESIGN.md`, kể cả quy mô L còn quản lý được. Chỉ tách `DATABASE_DESIGN.md`, `API_DESIGN.md`, `SECURITY_DESIGN.md`, `decisions/ADR-xxx.md` khi phần đó vượt ngưỡng ở doc-levels §5 hoặc Technical Supporter yêu cầu; tách đúng phần vượt ngưỡng, giữ nguyên số mục. `BACKLOG.md` luôn là file riêng.
3. **Phong cách giao diện:** preset chính theo loại hệ thống ở BRD 1.2 và màn hình dùng nhiều nhất, cộng phần mở rộng §9 theo loại phụ, đặc điểm dự án (mobile, in ấn, nhiều tenant…) và mọi yêu cầu giao diện người dùng đã nêu. Loại chưa có preset (IoT, sản xuất, y tế…) thì dựng từ preset gần nhất theo cách người dùng làm việc.

Nói cho người dùng một câu về lựa chọn, ví dụ: *"Dự án nội bộ cỡ vừa, mình tạo một file thiết kế hệ thống, một file giao diện kiểu phần mềm quản lý có menu bên trái, và backlog chia theo use case."*

### Bước 2 — Sinh tài liệu

Khung từng file nằm ở `assets/templates/` (bản sao của FDVC-T00 v3.0). Copy sang `docs/`, rồi điền theo [references/mapping.md](references/mapping.md), theo thứ tự:

1. **`SYSTEM_DESIGN.md`** (mapping §1): viết §2 Domain & Functional Design trước (module, thẻ thiết kế cho từng FR Phase 1, luồng, trạng thái, invariant), rồi §3 Security, §4 Database, §5 API suy ra từ §2; sau đó §1 Architecture, §6 Standards, §8 ADR khởi đầu (mapping §5); §7 Traceability dựng cuối cùng từ các phần trên. §4 theo [references/database-design.md](references/database-design.md): **bắt buộc** mọi bảng nghiệp vụ đạt **BCNF** (do đó đạt 3NF) qua phân tích khoá ứng viên và phụ thuộc hàm (§4.6), toàn vẹn dữ liệu do database giữ bằng ràng buộc (§4.7), và transaction ACID có cách chống tranh chấp cho mọi thao tác ghi nhiều bảng hoặc kiểm-rồi-ghi (§4.8). Phi chuẩn hóa chỉ được làm khi có ADR ở §8.3.
2. **`STYLE_DESIGN.md`** (mapping §2): §2 Information Architecture lấy màn hình `SCR-xxx` từ use case và FR, khớp cột Screen ở SYSTEM_DESIGN §7.1; §3 ghi giá trị token thật của preset; §9 chỉ chứa phần mở rộng đã chọn ở Bước 1.
3. **`BACKLOG.md`** (mapping §4): epic theo **use case**, mỗi task một lát cắt nghiệm thu được của một FR, ghi các AC phải đạt và thành phần thiết kế (API, SCR); mốc theo Charter §6 và lộ trình phase. Đây là thứ người dùng gọi tên khi vibecode ("tiếp tục UC-002").
4. **`AGENT.md`**: chỉ điền §1 Project Profile và frontmatter (mapping §3). Giữ nguyên các mục còn lại, vì đó là quy tắc chung của công ty.
5. **`GUIDE.md`**: frontmatter và §4 Document Register (mapping §3). Giữ nguyên các mục còn lại.
6. **`TRACEABILITY.md`**: điền cột Design (ID thiết kế từ SYSTEM_DESIGN §7.1) và Task (`Mx-yy`) cho mọi dòng Phase 1; Status `Đã thiết kế`; thêm dòng mục 3 "Sinh tài liệu thiết kế từ BRD v1.0" (mapping §8). Không sửa các cột REQ → AC.

**Quy tắc khi điền:**

- **Giữ ID và tên gọi.** Giữ nguyên số ID của BRD, kể cả khi có chỗ trống (BRD có FR-001, FR-002, FR-004 thì thiết kế cũng vậy). Feature BRD ghi "Bỏ" vẫn liệt kê kèm trạng thái. Tên role, tên trạng thái, thuật ngữ nghiệp vụ dùng đúng chữ trong BRD ("Thủ kho", không đổi thành "Warehouse staff"); mã role trong code là tiếng Anh `UPPER_SNAKE_CASE` đặt cạnh tên BRD. Heading giữ như template; nội dung viết theo ngôn ngữ của BRD.
- **Trích, không chép.** Ở §2 ghi "UC-001 E1 → trả `VALIDATION_ERROR`, không ghi DB", không chép lại luồng ngoại lệ của BRD. Ngoại lệ: tên chức năng, tên quy tắc ngắn đi kèm ID để dễ đọc.
- **Phân biệt ba loại nội dung**, vì người duyệt cần biết dòng nào đã được ký:

  | Loại | Ví dụ | Cách ghi |
  |---|---|---|
  | Có trong BRD | FR-001, BR-002, AC-003, role, phạm vi dữ liệu | Trích ID, không nhãn |
  | Chuẩn công ty, không phải lựa chọn | Next.js, Prisma, PostgreSQL trên Coolify, Fado SSO cho internal, Definition of Done | Ghi lại, không nhãn |
  | Bạn tự suy ra để thiết kế | Tên bảng, cột, API, mã lỗi, màn hình, màu chủ đạo, cách chia task, ước lượng size | Ghi lại; gắn `[Giả định]` khi nó **ảnh hưởng nghiệp vụ hoặc người dùng thấy được** (ví dụ "đơn đã duyệt không sửa được", màu chủ đạo) |

  Các nhãn `[Giả định]`, `[Chưa xác nhận]` đã có trong BRD thì mang nguyên sang, không tự gỡ.
- **Không thêm phạm vi.** Ý tưởng hay mà BRD không có thì đưa vào BACKLOG §6 Idea Parking Lot với `Proposed by: AI`, không thiết kế nó. Thành phần kỹ thuật không phục vụ FR hay NFR nào thì không thiết kế.
- **Mâu thuẫn trong BRD** (hai mục nói khác nhau): không tự chọn. Ghi câu hỏi mới với ID nối tiếp sau Q cuối cùng của BRD vào SYSTEM_DESIGN §9.2 và BACKLOG §9, và nêu khi bàn giao.
- **Phần kỹ thuật chưa biết** (phiên bản thư viện, cấu trúc thư mục, domain Production): ghi `[Điền khi init-project]` hoặc `[Chưa xác nhận]`. Đừng đoán số phiên bản; `init-project` ghi bản thật vào SYSTEM_DESIGN §1.3, §1.5 và ADR-001.
- **Dọn template.** Xoá mọi dòng `> Gợi ý:` và mọi ô ví dụ còn trong ngoặc vuông. Mục không áp dụng thì ghi một dòng `Không áp dụng — [lý do ngắn]`, giữ nguyên số mục.
- **Không ghi secret** (mật khẩu, key, token, chuỗi kết nối). Chỉ ghi tên biến môi trường.
- **Dự án external:** SYSTEM_DESIGN §1.3 Authentication, §1.4 Production và §3.1 ghi "Chờ Technical Supporter chốt (FDVC-D05)", ADR-003 để Proposed; thêm dòng tương ứng vào BACKLOG §2. Không tự chọn Fado SSO hay cách đăng nhập nào khác.

Không viết code, không dựng dự án, không chạy lệnh cài đặt. Việc đó là của `init-project`.

### Bước 3 — Tự rà truy vết

Trước khi báo xong, đối chiếu lại toàn bộ. Đây là gate "thiết kế phủ đủ mọi mục BRD" của Phase Design; bỏ sót ở đây thì đến lúc làm AS-BUILT mới phát hiện, khi đó sửa tốn hơn nhiều.

- [ ] Mỗi `FR-xxx` (BRD cũ `F-xx`) Phase 1 có thẻ ở SYSTEM_DESIGN §2.3 và một dòng §7.1 đủ API, bảng, quyền, màn hình (cột nào không có ghi `—` có lý do). Mỗi FR Phase 1 có ít nhất một task trong BACKLOG (cột Feature ghi đúng ID); FR phase sau có ở BACKLOG §4–5.
- [ ] Mỗi `AC-xxx` của FR Phase 1 nằm ở cột Acceptance Criteria của đúng FR trong §7.1 và có task BACKLOG nhận nó.
- [ ] Mỗi `BR-xxx` có ở §2.7 với nơi kiểm soát phía server; BR về trạng thái có ở §2.5. Mỗi `UC-xxx` Phase 1 có ở §2.2 và (UC có FR P0) ở §2.4. Mỗi `NFR-xxx` có dòng ở §7.2 trỏ tới phần thiết kế đáp ứng nó.
- [ ] **Database** (database-design §8): mọi bảng nghiệp vụ có dòng §4.6 ghi khoá ứng viên, phụ thuộc hàm và đạt BCNF; bảng không đạt, giá trị suy ra được lưu lại (số dư, tồn, tổng) có ADR §8.3; cột chép từ bảng khác chỉ khi là `snapshot`. Mọi quan hệ có FK, mọi khoá nghiệp vụ có `UNIQUE`, BR diễn đạt được bằng `CHECK` / `EXCLUDE` có ở §4.7. Mọi thao tác ghi nhiều bảng hoặc kiểm-rồi-ghi (nhất là tiền, số dư, tồn kho, chuyển trạng thái) có dòng §4.8 với cách chống tranh chấp, và thẻ FR §2.3 ghi ranh giới transaction.
- [ ] Mỗi tác nhân trong BRD 2.1.1 / 2.3.5 (BRD cũ: 2.3 / 4.3) có role ở §3.2, có cột trong ma trận §3.3, đúng phạm vi dữ liệu §3.4 (của mình / của team / toàn bộ). Mỗi quyền ✅ của BRD có `PER-xxx`; không có quyền nào rộng hơn BRD.
- [ ] Mỗi mục "Ngoài phạm vi" và "Phase sau" của BRD 1.5 có ở §1.1 System Scope.
- [ ] Mỗi `SCR-xxx` ở STYLE_DESIGN §2 gắn UC hoặc FR có thật; mỗi màn hình ở cột Screen của §7.1 có trong STYLE_DESIGN §2. Trạng thái nghiệp vụ ở STYLE_DESIGN §3.1 Status colors khớp BRD 2.3.2.
- [ ] Mỗi `Q-xx` có trong BACKLOG §9; câu nào chặn Phase 1 có thêm dòng ở BACKLOG §2; câu ảnh hưởng thiết kế có ở SYSTEM_DESIGN §9.2.
- [ ] Ba quyết định nền tảng BRD 4.2 có ADR ở §8; ADR Proposed có ở §9.2.
- [ ] SYSTEM_DESIGN đủ 10 phần (heading cấp `##` từ 1 tới 10); mục không áp dụng có dòng lý do. Chế độ `single` trừ khi đạt ngưỡng tách; khi tách, file tách giữ số mục và được liệt kê ở §10 và GUIDE §4.
- [ ] Mọi dòng Phase 1 của `TRACEABILITY.md` có Design và Task; không có task nào trong BACKLOG thiếu ID feature.
- [ ] Không còn `> Gợi ý:`, `[Tên project]`, `[YYYY-MM-DD]` hay ô ví dụ mẫu của template.
- [ ] `docs/BRD.md`, `docs/PROJECT_CHARTER.md`, `docs/PROPOSAL.md` không bị sửa một ký tự nào.

Có lỗi thì sửa rồi rà lại.

### Bước 4 — Bàn giao

Tóm tắt cho người dùng bằng ngôn ngữ đời thường, tối đa khoảng 10 dòng:

- Đã tạo những file nào, mỗi file một câu nói nó dùng để làm gì (ví dụ *"BACKLOG.md: danh sách việc theo thứ tự, mỗi buổi làm việc AI đọc file này để biết làm tiếp gì"*). Nếu đã tách file, nói vì sao.
- Số liệu truy vết: bao nhiêu module, chức năng, quy tắc, màn hình, câu hỏi mở đã chuyển; bao nhiêu `[Giả định]` mới bạn thêm khi thiết kế.
- **Điểm cần Technical Supporter rà** (chỉ liệt kê mục có thật): module và ranh giới §2.1, luồng và trạng thái §2.4–2.5, invariant §2.7, phân quyền và phạm vi dữ liệu §3.3–3.4, bảo mật §3.5, mô hình dữ liệu §4 (bảng, trạng thái, xoá mềm; dạng chuẩn §4.6 và các ngoại lệ phi chuẩn hóa; ràng buộc §4.7; transaction và cách chống tranh chấp §4.8), tích hợp §2.8, các ADR Proposed, các `[Giả định]` mới ảnh hưởng nghiệp vụ.
- **Điểm cần Product Owner chọn:** màu chủ đạo (2–3 lựa chọn ở STYLE_DESIGN §3.1), chế độ tối, các quy ước giao diện còn `[Giả định]`; danh sách màn hình STYLE_DESIGN §2 có đúng cách họ làm việc không.
- Những gì đang chờ (các dòng BACKLOG §2, câu hỏi mâu thuẫn mới).
- **Bước tiếp theo:** Supporter duyệt SYSTEM_DESIGN → dùng skill `init-project` để dựng **nền tảng** (khung, giao diện theo STYLE_DESIGN, đăng nhập, phân quyền, kết nối dữ liệu); chức năng nghiệp vụ làm sau, từng use case theo BACKLOG. Gợi ý cách nói khi vibecode: *"Làm UC-001 gửi đơn nghỉ"*, *"Đang làm tới đâu rồi?"*, *"Tiếp tục việc tiếp theo trong backlog"*.
- Dự án external: nhắc Technical Supporter tách BRD 6.5–6.6 (khả thi, ước lượng) ra nơi riêng trước khi repo được bàn giao ra ngoài.

Không commit, không push. Nếu thư mục đã là git repo, hỏi người dùng có muốn lưu mốc bằng `publish-to-git` không.

## Cập nhật khi BRD đổi version

Khi BRD được re-baseline (v1.0 → v1.1) hoặc có amendment cho module mới:

1. So BRD mới với version ghi trong `source_brd` của SYSTEM_DESIGN: liệt kê ID mới, ID đổi nội dung, ID chuyển sang "Bỏ".
2. Chỉ sửa các dòng bị ảnh hưởng trong SYSTEM_DESIGN, STYLE_DESIGN, BACKLOG. Thêm ID mới (cả ID thiết kế), không đánh số lại; task đã `done` giữ nguyên.
3. Ghi lại: SYSTEM_DESIGN §9.1 Change Log (một dòng, tăng version), BACKLOG §8 Spec Changes (mỗi thay đổi một dòng kèm ID), và ADR mới ở §8 nếu là thay đổi loại Lớn hoặc khó đảo ngược.
4. Cập nhật §7, `source_brd`; điền cột Design, Task cho dòng mới trong `TRACEABILITY.md` và ghi mục 3; kiểm tra lại ngưỡng tách file; rồi rà lại theo Bước 3.

## Reference files

| File | Đọc khi |
|---|---|
| [references/mapping.md](references/mapping.md) | Bước 0, 2–3: BRD mục nào điền vào đâu, ID thiết kế, cách dựng BACKLOG và ADR, cột Design của TRACEABILITY, chuyển bộ tài liệu cũ |
| [references/database-design.md](references/database-design.md) | Bước 2–3: viết §4 — chuẩn hóa 3NF/BCNF, toàn vẹn dữ liệu (ràng buộc database), transaction ACID và chống tranh chấp, hiện thực bằng Prisma |
| [references/doc-levels.md](references/doc-levels.md) | Bước 1–2: độ chi tiết theo S / M / L, external, ngưỡng và cách tách file |
| [references/style-presets.md](references/style-presets.md) | Bước 1–2: preset giao diện theo loại hệ thống, phần mở rộng §9, bảng màu |
| `assets/templates/*.md` | Bước 2: khung từng file (FDVC-T01, T02, T04, T05, T07 — template v3.0) |
