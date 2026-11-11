# Mapping BRD → Project Docs

Số mục BRD theo chuẩn FDVC-S04 (template của skill `generate-docs`, `references/brd-template.md`: 7 phần, frontmatter `standard: FDVC-S04`). BRD bản cũ (template v1, ID `F-xx`, mục 1–10) map qua bảng ở §5. Số mục đích theo template FDVC-T00 v1.1 trong `assets/templates/`.

## Mục lục
1. Mapping từng file
2. Cách dựng BACKLOG và DECISIONS
3. Mẫu Appendix A — BRD Coverage
4. Bảng quy đổi giá trị
5. BRD bản cũ (template v1)
6. `TRACEABILITY.md` — cột Design, Task

---

## 1. Mapping từng file

### 1.1 `SPEC.md`

Frontmatter: `project` = tên hiển thị trong BRD; `version: "1.0"` khi BRD là Baseline (Draft thì `0.1`); `status: Approved` khi BRD là Baseline, ngược lại `Draft`; `owner` = người yêu cầu BRD; `author: design-docs`; `domain` suy từ loại hệ thống; `users_scope` từ BRD 1.2 Hồ sơ dự án. Thêm một dòng `source_brd: "BRD.md v1.0 — duyệt [ngày] bởi [người duyệt]"` để lần cập nhật sau biết đã sinh từ bản nào.

| BRD | SPEC | Ghi chú |
|---|---|---|
| 1.2 Business Background; 1.3 Business Objectives | §1 Goal statement, Business value | Product type lấy từ 1.2 Hồ sơ dự án |
| 1.6 AS-IS | §2 As-is process | Giữ thứ tự bước, người làm, công cụ |
| 1.7 Pain Points | §2 Pain points | Giữ ID `PP-xx` và số liệu |
| 1.2 Lý do thực hiện; 1.8 TO-BE; 1.9 Gap; 1.1 Mốc thời gian | §2 Business driver | Gap đóng bằng "Đổi quy trình" hoặc "Ngoài phạm vi" ghi rõ, không biến thành feature |
| 2.1.1 Actors + 2.3.5 Authorization | §3 User Roles | Một tác nhân một dòng; cột Data visibility lấy từ cột "Phạm vi dữ liệu" 2.1.1; Primary device từ NFR Compatibility (4.1) |
| 1.2 Loại hệ thống | §4 Product category | |
| 1.5 Trong phạm vi + 2.3.1 (Phase 1, P0) | §4 In-scope Phase 1 | Liệt kê ID |
| 1.5 Phase sau, Lộ trình phase | §4 Future phases | |
| 1.5 Ngoài phạm vi | §4 Out-of-scope | Chép đủ, đây là hàng rào chống làm thêm |
| 6.2 Constraints | §4 Known limitations | Không có thì "Không có" |
| 2.2 Use Case UC-xxx | §5 Use Cases | Bảng ngắn: actor, action, outcome. Ngay dưới bảng, mỗi UC chép tiền điều kiện, hậu điều kiện, luồng chính, luồng thay thế, ngoại lệ |
| 2.3.1 + Phần 5 | §6 Functional Requirements | Cột Description = mô tả BRD; cột Acceptance criteria = các `AC-xxx` của FR đó, mỗi AC ghi ID kèm Then rút gọn, ví dụ "AC-002: vượt ngày phép → chặn, báo còn 2 ngày" |
| 2.3.4 System Behavior | §6 | Mỗi phản hồi, thông báo gắn vào FR-xxx liên quan |
| 2.3.2 Workflow | §7 State Machine | |
| Phần 3 BR-xxx | §7 Calculations & Constraints | Rule = Description + Condition + Expected Behavior; Exception và cột "Áp dụng cho" ghi vào cuối cột Rule, ví dụ "(ngoại lệ: nghỉ không lương; FR-001)" |
| 2.2.2 Exception Flow | §7 Exceptions & Edge Cases | Giữ cả phản hồi của hệ thống và trạng thái dữ liệu sau lỗi |
| 2.3.3 Input / Output; 2.3.6 Data Handling | §8 Data Requirements | Cột Sample: chỉ dùng dữ liệu mẫu đã ẩn danh trong BRD; không có thì bỏ trống |
| 4.2 Lưu tệp; NFR Security (dữ liệu nhạy cảm); 4.3 Dữ liệu cũ | §8 ba dòng cuối | |
| 7.1 Glossary, 7.2 Abbreviations | §9 Domain Glossary | Chỉ thuật ngữ có nghĩa riêng; không có thì "Không áp dụng" |
| Phần 4 NFR-xxx; 4.2 Đăng nhập; 2.1.2 External Systems | §10 Non-functional | Giữ ID `NFR-xxx`; Authentication theo quy đổi ở §4 file này |
| 1.3 BO-xx | §11 Success Metrics | Dạng "từ X xuống Y", giữ ID `BO-xx` |
| 6.1 Giả định; 7.3 Câu hỏi | §12 Open Questions & Assumptions | Q-xx giữ ID, Type = Question; A-xx giữ ID, Type = Assumption |
| 7.6 Lịch sử phiên bản | Revision History | Một dòng: "1.0 — sinh từ BRD v1.0 bằng design-docs" |
| 7.4 Traceability Matrix | Appendix A — BRD Coverage | Thêm cuối file, xem §3 |

### 1.2 `DESIGN.md`

DESIGN là phần **suy ra**, nên đây là nơi phần lớn các `[Giả định]` mới xuất hiện. Viết đủ để `init-project` và phiên vibecode đầu dùng được, không cần chi tiết như đặc tả API.

| Mục | Nguồn | Cách điền |
|---|---|---|
| §1 Architecture | BRD 1.2, 4.2, 2.1.2 | Sơ đồ chuẩn công ty; bỏ khối storage hoặc SSO nếu BRD 4.2 nói không cần |
| §2 Technology Stack | Chuẩn công ty | Cột Version ghi `[Điền khi init-project]`; Authentication và File storage theo BRD 4.2 |
| §3 Project Structure | — | `[Điền khi init-project]` |
| §4 Database Design | SPEC §8, §7 State Machine; BRD 2.3.6 | Một entity một bảng; tên bảng tiếng Anh số nhiều, snake_case; luôn có `users`. Cột status lấy đúng tập trạng thái BRD 2.3.2; xoá mềm, lưu lịch sử theo 2.3.6 |
| §5 API Specification | SPEC §6 + §3 | Một dòng cho mỗi thao tác ghi của feature P0; Allowed roles lấy từ ma trận 2.3.5. Server actions thì ghi tên action thay cho path |
| §6 Auth & RBAC | BRD 2.3.5, 2.1.1, 4.2 | Ma trận chép từ BRD 2.3.5, thêm phạm vi dữ liệu trong ngoặc ("✅ (team)"). Internal: strategy "1 Internal Fado SSO". External: "Chờ Technical Supporter chốt (FDVC-D05)" |
| §7 File Storage | BRD 4.2, 2.3.3 | Không lưu tệp → "Không áp dụng". Có → loại, dung lượng tối đa, ai xem, ai xoá; storage RustFS |
| §8 Integrations | BRD 2.1.2 | Mỗi hệ thống một mục: dữ liệu, chiều, tần suất, xử lý khi hệ thống ngoài lỗi (lấy từ BRD; không có thì `[Giả định]`) |
| §9 UI/UX | BRD 1.2, 2.2, NFR Usability và Compatibility | Product type & preset: tên preset dự kiến (ERP, CRM, CMS, dashboard…) kèm "chốt ở STYLE.md bởi init-project". Sitemap: một màn hình chính cho mỗi nhóm feature. Main User Flows: một dòng cho mỗi UC-xxx |
| §10 Security | BRD NFR Security, 2.3.6 | Dữ liệu nhạy cảm, audit log theo BRD; không nêu thì đề xuất mặc định và gắn `[Giả định]` |
| §11 Environments | Chuẩn công ty | Local: Supabase hosted; Production: PostgreSQL trên Coolify qua `deploy-coolify` (internal). External: "Chờ Technical Supporter" |
| §12 Testing & DoD | BRD Phần 5, SPEC §6 | Key test cases: mỗi `AC-xxx` của FR P0 là một test case, giữ ID AC (Given → dữ liệu chuẩn bị, When → thao tác, Then → kết quả kiểm). Giữ nguyên Definition of Done của template |

### 1.3 `AGENT.md` §1 Project Profile

| Field | Nguồn |
|---|---|
| Project name | Tên hiển thị BRD |
| Product Owner | Người yêu cầu (BRD 1.1; Charter §9) |
| Technical Supporter | Charter §9; không có Charter thì người duyệt kỹ thuật ở BRD 1.1 / 7.6; không thấy thì `[Chưa xác nhận]` |
| Product type | BRD 1.2 Hồ sơ dự án |
| Target users | BRD 1.2 Phạm vi sử dụng |
| Feasibility level | % khả năng làm được (BRD 1.1, frontmatter `feasibility`) + level quy đổi ở §4 |
| Documentation level | Kết quả Bước 1 |
| Owner technical proficiency | Mặc định `Non-technical [Giả định]` trừ khi BRD nói khác |
| Communication & documentation language | Ngôn ngữ BRD |
| UI languages | BRD NFR Usability; không nêu thì "Tiếng Việt [Giả định]" |

### 1.4 `GUIDE.md` §4 Document Register

| File | Status khi BRD là Baseline |
|---|---|
| `BRD.md` | Thêm dòng đầu: Baseline, version BRD, approver theo BRD |
| `SPEC.md` | Approved (vì nội dung đến từ BRD đã ký) |
| `DESIGN.md` | Draft — chờ init-project bổ sung; approver Supporter |
| `STYLE.md` | "Chờ init-project" |
| `BACKLOG.md`, `DECISIONS.md` | Active (bỏ dòng DECISIONS nếu không sinh file này) |

---

## 2. Cách dựng BACKLOG và DECISIONS

### 2.1 `BACKLOG.md` (Full)

**§1 Resume Here:** Last updated = hôm nay, session 0; Current status = "Đã có tài liệu từ BRD v1.0, chưa dựng code"; Verified = "Tài liệu đã đối chiếu đủ ID với BRD"; Next task = `M0-01`.

**§2 Blocked by Owner:** mỗi Q-xx chặn Phase 1 một dòng (`O-01…`), cộng các mục chờ quyết định khác (BRD Draft, external chờ Supporter). Không có thì ghi một dòng "Không có".

**§3 Phase 1 — Epic M0 Project Setup** luôn có, tối thiểu:

| ID | Task | Feature | Priority | Size | Depends on |
|---|---|---|---|---|---|
| M0-01 | Dựng dự án bằng `init-project`, chốt `STYLE.md` | — | P0 | S | — |
| M0-02 | Tạo dev database, migration đầu tiên theo DESIGN §4, seed user thử cho từng role | — | P0 | S | M0-01 |
| M0-03 | Đăng nhập và phân quyền theo DESIGN §6 | — | P0 | M | M0-01 |
| M0-04 | Tạo repo GitLab, push commit đầu | — | P0 | S | M0-01 |

Bỏ M0-02 nếu BRD không lưu dữ liệu; M0-03 nếu không cần đăng nhập. External: M0-02, M0-03 để `blocked`, ghi lý do.

**Các epic tiếp theo (M1, M2…) — theo use case:** mỗi epic là một UC (hoặc nhóm UC liên quan, L thì nhóm theo module của BRD 2.3.1), tên epic ghi UC, ví dụ "M1 — UC-001 Gửi đơn nghỉ". Thứ tự: UC chứa FR P0 trước; UC mà UC khác phụ thuộc (danh mục, dữ liệu gốc) làm trước. Mỗi FR tách 1–3 task theo lát cắt nghiệm thu được (ví dụ "màn hình danh sách + tạo mới", "luồng duyệt"), không tách theo tầng kỹ thuật ("làm API", "làm UI"). Cột Feature ghi đúng ID của BRD (`FR-xxx`, BRD cũ `F-xx`); mô tả task ghi các AC phải đạt, ví dụ "Gửi đơn + chặn vượt ngày phép (AC-001, AC-002; BR-001)". Task chỉ `done` khi các AC đó đạt. Size dùng thang S / M / L của template; khi BRD 6.6 có ước lượng theo feature thì bám theo đó. Mốc của các epic khớp Charter §6.

Một epic cuối Phase 1 cho UAT và chuẩn bị phát hành: "Chạy pre-release check (P-10), UAT với từng role".

**§4–5 Phase 2, 3:** từ BRD 1.5 Lộ trình phase hoặc feature có Phase > 1; chỉ ghi epic, chưa tách task.

**§6 Idea Parking Lot:** ý tưởng của AI trong lúc sinh tài liệu, nếu có. Không có thì để bảng trống một dòng "—".

**§7 Session Log:** một dòng session 0: "Sinh tài liệu dự án từ BRD v1.0 (design-docs)".

**§8 Spec Changes:** để trống (chỉ dùng khi BRD đổi version).

**§9 Open Questions:** chép đủ Q-xx của BRD, cột Default assumption lấy từ cột "Ảnh hưởng nếu chưa rõ" hoặc giả định liên quan; Status = Open.

**Lite (Personal):** Done / In Progress / To Do; To Do liệt kê task theo thứ tự trên, mỗi dòng kèm ID feature.

### 2.2 `DECISIONS.md` (M, L)

Index và các ADR khởi đầu:

| ID | Decision | Status |
|---|---|---|
| D-001 | Dependency list | Proposed — giữ như template, `init-project` điền bản thật |
| D-002 | Cách lưu dữ liệu (BRD 4.2) | Accepted — đã chốt khi duyệt BRD |
| D-003 | Cách đăng nhập (BRD 4.2) | Accepted (internal) / Proposed, Needs Owner Approval (external) |
| D-004 | Lưu ảnh, tệp (BRD 4.2) | Accepted |
| D-005… | Mỗi quyết định đáng kể khác đã ghi trong BRD (tích hợp, phân phase, rủi ro lớn ở 6.4 có hướng xử lý, ràng buộc ở 6.2) | Accepted |

Context của D-002…D-004 trích lý do ở BRD; Rejected alternatives lấy từ các lựa chọn trong bảng BRD 4.2 mà không được chọn. Không tạo ADR cho quyết định BRD không nhắc tới.

Quy mô S không có `DECISIONS.md`: ghi ba quyết định nền tảng thành ba dòng trong DESIGN §1, dưới sơ đồ.

---

## 3. Mẫu Appendix A — BRD Coverage

Đặt cuối `SPEC.md`, sau Revision History. Dùng để kiểm tra gate Phase 3 và làm gốc cho RTM của AS-BUILT. Dựng từ BRD 7.4 Traceability Matrix, cộng các mục BRD không phải FR.

```markdown
## Appendix A. BRD Coverage

Nguồn: `docs/BRD.md` v1.0 (Baseline, [ngày duyệt]).

| BRD | Nội dung | Ở đâu trong docs/ | Ghi chú |
|---|---|---|---|
| 1.3 | BO-01…BO-02 | SPEC §1, §11 | |
| 1.6–1.9 | AS-IS, pain points, TO-BE, gap | SPEC §2 | G-03 đóng bằng đổi quy trình, không có feature |
| 2.1.1, 2.3.5 | Tác nhân, phân quyền | SPEC §3; DESIGN §6 | 3 role |
| 2.2 | UC-001…UC-004 | SPEC §5; DESIGN §9 | |
| 2.3.1 | FR-001…FR-006 | SPEC §6; BACKLOG M1–M3 | FR-006 Phase 2 → BACKLOG §4 |
| Phần 3 | BR-001…BR-004 | SPEC §7 | |
| Phần 4 | NFR-001…NFR-007 | SPEC §10 | |
| Phần 5 | AC-001…AC-014 | SPEC §6; DESIGN §12 | |
| 2.1.2 | Tích hợp | — | Không áp dụng: BRD ghi không tích hợp |
| 6.6 | Ước lượng | BACKLOG (Size) | |
| 7.3 | Q-01…Q-03 | SPEC §12; BACKLOG §9, Q-02 → §2 O-01 | |
```

Mỗi mục có trong BRD là một dòng (mục bị bỏ theo quy mô thì không cần dòng).

---

## 4. Bảng quy đổi giá trị

| BRD | Tài liệu dự án |
|---|---|
| Phạm vi sử dụng: Nội bộ / Bên ngoài | `users_scope`: Internal / External; Target users tương ứng |
| Khả năng làm được: NN% · Xanh / Vàng / Đỏ (bản cũ chỉ có màu: giữ màu) | Feasibility level: NN% — 1 Green / 2 Yellow / 3 Red |
| Đăng nhập: Fado SSO | Authentication: Internal Fado SSO (strategy 1) |
| Đăng nhập: Tự đăng ký | "Người dùng ngoài công ty: phần này mức D (đội phát triển làm chính, FDVC-D05 §5); Technical Supporter chốt người làm trước khi build" |
| Đăng nhập: Không cần | Authentication: Không cần; bỏ M0-03 |
| Lưu dữ liệu: Không | Bỏ DESIGN §4 (ghi "Không áp dụng"), bỏ M0-02 |
| Ưu tiên P0 / P1 / P2 | Giữ nguyên |
| Trạng thái feature "Bỏ — lý do" | SPEC §6 giữ dòng, Priority ghi "Bỏ", không tạo task |

---

## 5. BRD bản cũ (template v1)

Nhận biết: không có frontmatter `standard: FDVC-S04`, mục đánh số 1–10 ("4.1 Danh sách chức năng"), ID dạng `F-01`, `BR-01`, `UC-01`. Map mục cũ sang mục tương đương dưới đây rồi dùng các bảng ở §1–3.

| BRD cũ | Tương đương FDVC-S04 |
|---|---|
| 1 Thông tin chung | 1.1 |
| 2.1 Mục tiêu | 1.2, 1.3 |
| 2.2 Chỉ số thành công | 1.3 |
| 2.3 Người dùng | 1.4, 2.1.1 |
| 2.4 Hồ sơ dự án | 1.2 |
| 2.5 Phạm vi | 1.5 |
| 3.1 Quy trình hiện tại | 1.6 |
| 3.2 Vấn đề | 1.7 |
| 3.3 Kỳ vọng | 1.8 |
| 4.1 Danh sách chức năng + acceptance criteria | 2.3.1 + Phần 5 |
| 4.2 Luồng UC-xx | 2.2 |
| 4.3 Phân quyền | 2.3.5 (phạm vi dữ liệu như 2.1.1) |
| 4.4 Quy tắc BR-xx; trạng thái | Phần 3; 2.3.2 |
| 4.5 Dữ liệu vào & ra | 2.3.3 |
| 4.6 Thông báo | 2.3.4 |
| 5 Ba quyết định nền tảng | 4.2 |
| 6.0 Tóm tắt; 6.2–6.4 | 4.1 |
| 6.1 Tích hợp | 2.1.2 |
| 6.5 Dữ liệu cũ | 4.3 |
| 7.0 Đánh giá khả thi | 6.5 |
| 7.1 Ước lượng | 6.6 |
| 7.2 Rủi ro | 6.4 |
| 7.3 Giả định | 6.1 |
| 8 Câu hỏi còn mở | 7.3 |
| 9 Lộ trình phase | 1.5 |
| 10 Lịch sử phiên bản | 7.6 |

Với BRD cũ:
- Giữ nguyên ID cũ (`F-01`, `BR-01`, `UC-01`); không đổi sang `FR-001` và không tự sinh `AC-xxx`.
- Acceptance criteria dạng "Khi …, thì …" chép nguyên văn vào SPEC §6; F-xx không phải P0 mà BRD không có criteria thì ghi "Theo mô tả". DESIGN §12: mỗi F-xx P0 ít nhất một case đúng và một case sai, lấy từ acceptance criteria và BR-xx.
- Giả định ở 7.3 chưa có ID: đánh `A-01, A-02…` khi đưa vào SPEC §12.
- Appendix A ghi số mục theo BRD cũ.
- Nhắc trong bàn giao: lần re-baseline tới nên viết lại BRD theo FDVC-S04.

---

## 6. `TRACEABILITY.md` — cột Design, Task

Với mỗi dòng Phase 1 của mục 1 (mỗi AC một dòng):

| Cột | Điền | Ví dụ |
|---|---|---|
| Design | Bảng dữ liệu (DESIGN §4), action / API (§5), màn hình (§9) phục vụ AC đó | `leave_requests`; action `submitLeave`; `/leave/new` |
| Task | ID task BACKLOG thực hiện AC | `M1-01` |
| Code / PR, Test | Để `—`; AI agent điền khi xong task | |
| Status | `Đã thiết kế` | |

Dòng phase sau giữ nguyên. Thêm một dòng mục 3: "Sinh tài liệu thiết kế từ BRD v1.0". Cập nhật mục 4. Thiết kế lộ ra một thành phần không phục vụ AC nào (ví dụ bảng `audit_logs` cho NFR bảo mật): ghi vào mục 2 Ma trận ngược với ID nguồn là NFR tương ứng; không có nguồn thì không thiết kế nó.
