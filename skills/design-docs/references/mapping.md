# Mapping BRD → Design Docs

Số mục BRD theo chuẩn FDVC-S04 (template của skill `generate-docs`, `references/brd-template.md`: 7 phần, frontmatter `standard: FDVC-S04`). BRD bản cũ (template v1, ID `F-xx`, mục 1–10) map qua bảng ở §7. Số mục đích theo template trong `assets/templates/`.

## Mục lục
1. `SYSTEM_DESIGN.md`
2. `STYLE_DESIGN.md`
3. `AGENT.md` §1, `GUIDE.md` §4
4. `BACKLOG.md`
5. ADR khởi đầu (§8)
6. Bảng quy đổi giá trị
7. BRD bản cũ (template v1)
8. `TRACEABILITY.md` — cột Design, Task
9. Dự án đang dùng bộ tài liệu cũ (SPEC, DESIGN, DECISIONS, STYLE)

---

## 1. `SYSTEM_DESIGN.md`

BRD là nguồn yêu cầu; SYSTEM_DESIGN là nơi thiết kế. **Trích ID, không chép văn bản BRD**: người và AI đọc yêu cầu ở BRD, đọc cách làm ở SYSTEM_DESIGN. Phần lớn `[Giả định]` mới xuất hiện ở đây vì đây là phần suy ra.

Frontmatter: `project` = tên hiển thị trong BRD; `version: "1.0"`, `status: In Review` khi BRD là Baseline (BRD Draft thì `0.1`, `Draft`); `scale`, `users_scope` từ BRD; `doc_mode: single` trừ khi đạt ngưỡng tách ([doc-levels.md](doc-levels.md) §5); `owner` = Technical Supporter; `author: design-docs`; `source_brd: "BRD.md v1.0 — duyệt [ngày] bởi [người duyệt]"` để lần cập nhật sau biết đã sinh từ bản nào.

### Quy ước ID thiết kế

| ID | Đối tượng | Mục |
|---|---|---|
| `MOD-xx` | Module / phân hệ (`MOD-00` Identity nếu có đăng nhập) | §2.1 |
| `API-xxx` | Endpoint hoặc server action | §5.3 |
| `PER-xxx` | Một quyền: resource × action | §3.3 |
| `SCR-xxx` | Màn hình | `STYLE_DESIGN.md` §2 |
| `ADR-xxx` | Quyết định thiết kế | §8 |

Bảng database gọi bằng tên (`snake_case`, số nhiều); domain event gọi bằng tên `PascalCase` thì quá khứ (`LeaveRequestApproved`). Không đặt ID cho thứ không cần truy vết.

### Từng phần

| Mục | Nguồn | Cách điền |
|---|---|---|
| 1.1 System Overview | BRD 1.2, 1.3, 1.5, 2.1.1, 2.1.2 | Purpose một câu kèm BO-xx; sơ đồ ngữ cảnh gồm tác nhân, Fado SSO (nếu có), hệ thống ngoài; Scope liệt kê UC/MOD Phase 1, chép đủ "Ngoài phạm vi" và "Phase sau" của BRD 1.5 (hàng rào chống làm thêm) |
| 1.2 Architecture Design | Chuẩn công ty, BRD 4.2 | Modular monolith Next.js; bỏ khối storage / SSO khỏi sơ đồ nếu BRD 4.2 nói không cần; L thêm module theo BRD 2.1.3 |
| 1.3 Technology Stack | Chuẩn công ty, BRD 4.2 | Cột Version `[Điền khi init-project]`; Authentication, File storage theo BRD 4.2 |
| 1.4 Infrastructure | Chuẩn công ty | Development: Supabase hosted; Production: PostgreSQL + RustFS trên Coolify qua `deploy-coolify` (internal). Staging "Không dùng" với S, M nội bộ. External: "Chờ Technical Supporter chốt" |
| 1.5 Source Code Organization | — | `[Điền khi init-project]`; package layout theo chuẩn |
| 2.1 Module Overview | BRD 2.1.3, 2.3.1 (L chia module), 1.5 | S, M: thường một module nghiệp vụ + MOD-00 Identity. Boundaries lấy từ "Ngoài phạm vi" |
| 2.2 Actors & Use Cases | BRD 2.1.1, 2.2.1 | Tên tác nhân đúng chữ BRD; System role là mã `UPPER_SNAKE_CASE` tiếng Anh; scope từ cột "Xem được dữ liệu của" |
| 2.3 Functional Specifications | BRD 2.3.1, 2.3.3, 2.3.4, Phần 3, Phần 5 | Một thẻ mỗi FR Phase 1 (kể cả P1, P2 nếu Phase 1). Entry point = SCR + API; Processing logic là các bước server, nêu BR kiểm ở bước nào; Expected behavior = danh sách AC. FR "Bỏ" ghi một dòng `FR-xxx — Bỏ ([lý do BRD])`, không thiết kế |
| 2.4 Business Workflow | BRD 2.2.2 | Sequence diagram cho UC có FR P0 (S: UC chính); bảng Main / Alternative / Exception trích mã bước của BRD (A1, E1) và ghi cách hệ thống xử lý, mã lỗi, dữ liệu sau lỗi |
| 2.5 State Management | BRD 2.3.2, Phần 3 | Tập trạng thái đúng như BRD (nhãn tiếng Việt kèm giá trị lưu); guard là BR-xxx |
| 2.6 Domain Model | BRD 2.3.3, 2.3.6, 2.3.4 | Entity từ dữ liệu chính; value object chỉ khi có quy tắc riêng (khoảng ngày, số tiền); domain event từ thông báo của 2.3.4 |
| 2.7 Business Invariants | Phần 3, 2.3.3 | Mỗi BR-xxx một dòng: kiểm ở đâu (action, transaction, ràng buộc DB — BR nào database diễn đạt được thì ghi ràng buộc ở §4.7), mã lỗi và câu báo (lấy từ Expected Behavior của BR). Thêm validation rule từ cột Ràng buộc 2.3.3 |
| 2.8 Module Integration | BRD 2.1.2, 6.3 | Mỗi hệ thống ngoài một dòng: dữ liệu, chiều, tần suất, xử lý khi lỗi (BRD không nói thì `[Giả định]`). Không tích hợp: chỉ dòng nội bộ hoặc "Không áp dụng" |
| 3.1 Authentication | BRD 4.2, 2.1.1 | Internal: Fado SSO theo FDVC-D05. Tự đăng ký / external: "Chờ Technical Supporter chốt (FDVC-D05)". Không cần: "Không áp dụng — BRD 4.2" |
| 3.2–3.4 Authorization | BRD 2.3.5, 2.1.1 | Role từ tác nhân, thêm `ADMIN` khi cần quản trị người dùng. Ma trận: mỗi dòng 2.3.5 thành một hoặc vài `PER-xxx` theo resource × action; scope theo §6 file này |
| 3.5 Security Policies | NFR Security, 2.3.6, 6.2 | Dữ liệu nhạy cảm, audit log, yêu cầu pháp lý theo BRD; không nêu thì đề xuất mặc định và gắn `[Giả định]` |
| 4 Database Design | §2.6, §2.5; BRD 2.3.3, 2.3.6, 4.3 | Theo `database-design.md`. Bắt đầu một entity một bảng; luôn có `users`; cột status là enum đúng tập trạng thái 2.3.2; xoá mềm và lịch sử theo 2.3.6; index cho truy vấn danh sách chính và NFR Performance. §4.6: khoá ứng viên từ cột "duy nhất" của 2.3.3, phụ thuộc hàm từ BR dạng "mỗi X chỉ có một Y", tách bảng tới BCNF. §4.7: ràng buộc 2.3.3 (bắt buộc, duy nhất, khoảng giá trị) thành NOT NULL, UNIQUE, CHECK; BR không trùng thời gian thành EXCLUDE. §4.8: mỗi FR ghi nhiều bảng hoặc có BR kiểm-rồi-ghi (số dư, tồn, hạn mức, chuyển trạng thái). Giá trị BR định nghĩa bằng công thức ("tồn = tổng nhập − tổng xuất") mà thiết kế lưu lại: ADR §8.3. Không lưu dữ liệu: "Không áp dụng — BRD 4.2" |
| 5 API Design | §2.3, §3.3 | Một dòng 5.3 cho mỗi thao tác ghi của FR Phase 1 và mỗi truy vấn có lọc quyền; route handler cho tích hợp và tải tệp; luôn có `GET /api/health` |
| 6 Engineering Standards | Chuẩn công ty | Giữ dòng mặc định; thêm điểm riêng chỉ khi BRD hoặc thiết kế đòi hỏi (VD tiền tệ, múi giờ, đa ngôn ngữ) |
| 7.1 Functional Traceability | §2–§5, `STYLE_DESIGN.md` §2 | Mỗi FR Phase 1 một dòng; cột nào không có ghi `—` |
| 7.2 BRD Coverage | Toàn bộ BRD | Mỗi mục BRD có nội dung là một dòng (mục bị bỏ theo quy mô thì không cần). Mục không có thiết kế tương ứng ghi lý do, ví dụ "1.6–1.9 AS-IS, TO-BE, Gap — nghiệp vụ, không cần thiết kế; G-03 đóng bằng đổi quy trình" |
| 8 Design Decisions | BRD 4.2, 6.2, 6.4, 2.1.2 | Theo §5 file này |
| 9.1 Change Log | — | Một dòng: "1.0 — sinh từ BRD v1.0 bằng design-docs" |
| 9.2 Open Issues | BRD 7.3, 6.1; mâu thuẫn tìm thấy | Chỉ mục ảnh hưởng thiết kế: Q-xx liên quan, ADR Proposed, `[Giả định]` mới ảnh hưởng nghiệp vụ, câu hỏi mâu thuẫn mới (ID nối tiếp Q cuối của BRD) |
| 10 References | — | Charter, BRD, TRACEABILITY, STYLE_DESIGN, BACKLOG; file tách nếu có |

---

## 2. `STYLE_DESIGN.md`

Preset và phần mở rộng chọn theo [style-presets.md](style-presets.md) mục "Cách chọn preset và phần mở rộng".

| Mục | Nguồn | Cách điền |
|---|---|---|
| Frontmatter | BRD 1.2 | `product_category` = loại hệ thống; `preset` = preset chính + phần mở rộng; `owner` = người yêu cầu (Product Owner); `status: Draft` |
| §1 Design Direction | BRD 1.2, 1.4, 2.1.1, NFR Usability, Compatibility; yêu cầu người dùng | Người dùng chính và bối cảnh dùng từ tác nhân dùng nhiều nhất; thiết bị từ NFR Compatibility; brand chỉ ghi khi người dùng đã đưa |
| §2 Information Architecture | BRD 2.2.1, 2.3.1, 2.3.5 | Mỗi màn hình chính một `SCR-xxx` gắn UC/FR và role được vào (theo ma trận quyền); sitemap nhóm theo module; mỗi UC một dòng Main user flows. Màn hình phase sau không liệt kê |
| §3 Design Tokens | Preset + bảng màu tham chiếu | Ghi giá trị OKLCH thật của màu chủ đạo mặc định, gắn `[Giả định]`, kèm 2–3 lựa chọn khác; Status colors theo tập trạng thái BRD 2.3.2 |
| §4–6 | Preset | Mật độ, bố cục, component, pattern theo preset; điều chỉnh theo thiết bị chính |
| §7 Content & Formatting | NFR Usability, 7.1 Glossary | Ngôn ngữ giao diện, định dạng; thuật ngữ hiển thị dùng đúng chữ BRD |
| §8 Accessibility | Chuẩn chung; NFR Usability | Giữ mặc định; thêm yêu cầu riêng nếu BRD nêu |
| §9 Domain Extensions | Preset chính, loại phụ, phần mở rộng dùng chung, yêu cầu người dùng | Mỗi phần mở rộng một mục 9.x; chỉ giữ dòng áp dụng được cho dự án |
| §10 Do / Don't | Mục "Tránh" của preset, quy tắc chung | 3–6 dòng |

---

## 3. `AGENT.md` §1, `GUIDE.md` §4

**`AGENT.md` §1 Project Profile** — chỉ điền §1 và frontmatter, giữ nguyên các mục khác (quy tắc chung của công ty).

| Field | Nguồn |
|---|---|
| Project name | Tên hiển thị BRD |
| Product Owner | Người yêu cầu (BRD 1.1; Charter §9) |
| Technical Supporter | Charter §9; không có Charter thì người duyệt kỹ thuật ở BRD 1.1 / 7.6; không thấy thì `[Chưa xác nhận]` |
| Product type | BRD 1.2 Hồ sơ dự án |
| Target users | BRD 1.2 Phạm vi sử dụng |
| Feasibility level | % khả năng làm được (BRD 1.1, frontmatter `feasibility`) + level quy đổi ở §6 |
| Documentation level | Quy mô S / M / L, thêm "External" nếu có; ghi "split" nếu tách file |
| Owner technical proficiency | Mặc định `Non-technical [Giả định]` trừ khi BRD nói khác |
| Communication & documentation language | Ngôn ngữ BRD |
| UI languages | BRD NFR Usability; không nêu thì "Tiếng Việt [Giả định]" |

**`GUIDE.md` §4 Document Register** — frontmatter và §4, giữ nguyên các mục khác.

| File | Status khi BRD là Baseline |
|---|---|
| `PROPOSAL.md`, `PROJECT_CHARTER.md`, `BRD.md` | Theo trạng thái thật của từng file |
| `SYSTEM_DESIGN.md` | In Review — chờ Technical Supporter duyệt; approver Technical Supporter |
| `STYLE_DESIGN.md` | Draft — Product Owner chọn màu và duyệt; `init-project` áp dụng |
| `BACKLOG.md`, `TRACEABILITY.md` | Active |
| File tách (nếu có) | Như `SYSTEM_DESIGN.md`; thêm một dòng mỗi file |

---

## 4. `BACKLOG.md`

**§1 Resume Here:** Last updated = hôm nay, session 0; Current status = "Đã có tài liệu thiết kế từ BRD v1.0, chưa dựng code"; Verified = "Tài liệu đã đối chiếu đủ ID với BRD"; Next task = `M0-01`.

**§2 Blocked by Owner:** mỗi Q-xx chặn Phase 1 một dòng (`O-01…`), cộng các mục chờ quyết định khác (BRD Draft, external chờ Technical Supporter, ADR Proposed chặn việc dựng). Không có thì ghi một dòng "Không có".

**§3 Phase 1 — Epic M0 Project Setup** luôn có, tối thiểu:

| ID | Task | Feature | Priority | Size | Depends on |
|---|---|---|---|---|---|
| M0-01 | Dựng dự án bằng `init-project`, áp dụng `STYLE_DESIGN.md` | — | P0 | S | — |
| M0-02 | Tạo dev database, migration đầu tiên (bảng người dùng theo `SYSTEM_DESIGN.md` §4), seed user thử cho từng role | — | P0 | S | M0-01 |
| M0-03 | Đăng nhập và phân quyền theo `SYSTEM_DESIGN.md` §3 | — | P0 | M | M0-01 |
| M0-04 | Tạo repo GitLab, push commit đầu | — | P0 | S | M0-01 |

Bỏ M0-02 nếu BRD không lưu dữ liệu; M0-03 nếu không cần đăng nhập. External: M0-02, M0-03 để `blocked`, ghi lý do.

**Các epic tiếp theo (M1, M2…) — theo use case:** mỗi epic là một UC (hoặc nhóm UC liên quan; L nhóm theo module §2.1), tên epic ghi UC, ví dụ "M1 — UC-001 Gửi đơn nghỉ". Thứ tự: UC chứa FR P0 trước; UC mà UC khác phụ thuộc (danh mục, dữ liệu gốc) làm trước. Mỗi FR tách 1–3 task theo lát cắt nghiệm thu được (ví dụ "màn hình danh sách + tạo mới", "luồng duyệt"), không tách theo tầng kỹ thuật ("làm API", "làm UI"). Cột Feature ghi đúng ID của BRD (`FR-xxx`, BRD cũ `F-xx`); mô tả task ghi các AC phải đạt và thành phần thiết kế, ví dụ "Gửi đơn + chặn vượt ngày phép (AC-001, AC-002; BR-001; API-001, SCR-002)". Task đầu tiên dùng một bảng nghiệp vụ thì kèm migration của bảng đó. Task chỉ `done` khi các AC đó đạt. Size dùng thang S / M / L của template; khi BRD 6.6 có ước lượng theo feature thì bám theo đó. Mốc của các epic khớp Charter §6.

Một epic cuối Phase 1 cho UAT và chuẩn bị phát hành: "Chạy `pre-release-check`, UAT với từng role".

**§4–5 Phase 2, 3:** từ BRD 1.5 Lộ trình phase hoặc FR có Phase > 1; chỉ ghi epic, chưa tách task.

**§6 Idea Parking Lot:** ý tưởng của AI trong lúc thiết kế (`Proposed by: AI`), nếu có. Không có thì một dòng "—".

**§7 Session Log:** một dòng session 0: "Sinh tài liệu thiết kế từ BRD v1.0 (design-docs)".

**§8 Spec Changes:** để trống (chỉ dùng khi BRD đổi version).

**§9 Open Questions:** chép đủ Q-xx của BRD, cột Default assumption lấy từ cột "Ảnh hưởng nếu chưa rõ" hoặc giả định liên quan; Status = Open. Câu hỏi mâu thuẫn mới cũng ghi ở đây.

**Lite (chỉ dự án cá nhân, khi người dùng yêu cầu):** Done / In Progress / To Do; To Do liệt kê task theo thứ tự trên, mỗi dòng kèm ID feature.

---

## 5. ADR khởi đầu (§8)

| ID | Decision | Mục | Status |
|---|---|---|---|
| ADR-001 | Dependency list | 8.2 | Proposed — `init-project` điền bản thật |
| ADR-002 | Cách lưu dữ liệu (BRD 4.2) | 8.3 | Accepted — đã chốt khi duyệt BRD |
| ADR-003 | Cách đăng nhập (BRD 4.2) | 8.1 | Accepted (internal) / Proposed, cần Technical Supporter (external, tự đăng ký) |
| ADR-004 | Lưu ảnh, tệp (BRD 4.2) | 8.1 | Accepted |
| ADR-005… | Mỗi quyết định đáng kể khác đã có trong BRD: tích hợp (2.1.2), phân phase (1.5), ràng buộc (6.2), rủi ro lớn có hướng xử lý (6.4) | 8.1–8.5 theo loại | Accepted |
| ADR-0xx | Quyết định thiết kế mới bạn đưa ra mà khó đảo ngược (VD xoá mềm, cách tính số dư) | 8.3 / 8.5 | Proposed |

Context của ADR-002…004 trích lý do ở BRD; Rejected alternatives lấy từ các lựa chọn trong bảng BRD 4.2 không được chọn. Không tạo ADR cho quyết định nhỏ, dễ đảo ngược. Quy mô S: dạng rút gọn, mỗi ý một dòng.

---

## 6. Bảng quy đổi giá trị

| BRD | Tài liệu thiết kế |
|---|---|
| Phạm vi sử dụng: Nội bộ / Bên ngoài | `users_scope`: Internal / External |
| Khả năng làm được: NN% · Xanh / Vàng / Đỏ (bản cũ chỉ có màu: giữ màu) | Feasibility level: NN% — 1 Green / 2 Yellow / 3 Red |
| Xem được dữ liệu của: Chỉ của mình / Của team / Toàn bộ | Scope: User / Owner · Department · Global (Organization khi có nhiều công ty, chi nhánh) |
| Đăng nhập: Fado SSO | §3.1 Fado SSO (OIDC, BFF); ADR-003 Accepted |
| Đăng nhập: Tự đăng ký | "Người dùng ngoài công ty: phần này mức D (đội phát triển làm chính, FDVC-D05 §5); Technical Supporter chốt trước khi build"; ADR-003 Proposed |
| Đăng nhập: Không cần | §3.1 "Không áp dụng — BRD 4.2"; bỏ M0-03 |
| Lưu dữ liệu: Không | Phần 4 "Không áp dụng — BRD 4.2"; bỏ M0-02 |
| Ưu tiên P0 / P1 / P2 | Giữ nguyên |
| Trạng thái feature "Bỏ — lý do" | §2.3 một dòng "Bỏ", không thiết kế, không tạo task |

---

## 7. BRD bản cũ (template v1)

Nhận biết: không có frontmatter `standard: FDVC-S04`, mục đánh số 1–10 ("4.1 Danh sách chức năng"), ID dạng `F-01`, `BR-01`, `UC-01`. Map mục cũ sang mục tương đương dưới đây rồi dùng các bảng ở §1–5.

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
- Acceptance criteria dạng "Khi …, thì …" không có ID: ở §2.3 Expected behavior và §7.1 ghi "Theo acceptance criteria của F-xx (BRD 4.1)". F-xx P0 phải có ít nhất một case đúng và một case sai trong §6.9 hoặc mô tả task BACKLOG, lấy từ acceptance criteria và BR-xx.
- Giả định ở 7.3 chưa có ID: đánh `A-01, A-02…` khi đưa vào §9.2 hoặc BACKLOG §9.
- §7.2 BRD Coverage ghi số mục theo BRD cũ.
- Nhắc trong bàn giao: lần re-baseline tới nên viết lại BRD theo FDVC-S04.

---

## 8. `TRACEABILITY.md` — cột Design, Task

Với mỗi dòng Phase 1 của mục 1 (mỗi AC một dòng):

| Cột | Điền | Ví dụ |
|---|---|---|
| Design | Thành phần thiết kế phục vụ AC đó, lấy từ §7.1: API, bảng, quyền, màn hình | `API-001`, `leave_requests`, `PER-001`, `SCR-002` |
| Task | ID task BACKLOG thực hiện AC | `M1-01` |
| Code / PR, Test | Để `—`; AI agent điền khi xong task | |
| Status | `Đã thiết kế` | |

Dòng phase sau giữ nguyên. Thêm một dòng mục 3: "Sinh tài liệu thiết kế từ BRD v1.0". Cập nhật mục 4. Thiết kế lộ ra một thành phần không phục vụ AC nào (ví dụ bảng `audit_logs` cho NFR bảo mật): ghi vào mục 2 Ma trận ngược với ID nguồn là NFR tương ứng; không có nguồn thì không thiết kế nó. Chưa có `TRACEABILITY.md`: tạo mới theo cấu trúc FDVC-S05 §IX.5 từ BRD 7.4 (BRD cũ: mỗi feature `F-xx` và mỗi acceptance criteria một dòng, cột REQ ghi `—`).

---

## 9. Dự án đang dùng bộ tài liệu cũ (SPEC, DESIGN, DECISIONS, STYLE)

Dự án sinh bằng `design-docs` 2.x có `SPEC.md`, `DESIGN.md`, `DECISIONS.md`, `STYLE.md`. Hỏi người dùng có chuyển sang bộ mới không; không chuyển thì giữ bộ cũ, không trộn hai bộ. Nếu chuyển:

| File cũ | Sang | Ghi chú |
|---|---|---|
| `DESIGN.md` §1–3, 11 | `SYSTEM_DESIGN.md` §1 | §2 Stack giữ phiên bản thật đã ghi |
| `DESIGN.md` §4 | §4 | |
| `DESIGN.md` §5 | §5.3 | Đánh `API-xxx` theo thứ tự dòng |
| `DESIGN.md` §6, 10 | §3 | Đánh `PER-xxx` cho từng dòng ma trận |
| `DESIGN.md` §7–8 | §2.8, §8 | |
| `DESIGN.md` §9 | `STYLE_DESIGN.md` §2 | Sitemap, user flow |
| `DESIGN.md` §12 | §6.9 | |
| `DECISIONS.md` | §8 | `D-xxx` đổi thành `ADR-xxx` giữ nguyên số; ghi bảng đối chiếu ở §9.1 |
| `STYLE.md` | `STYLE_DESIGN.md` §1, 3–8 | Giá trị đã chốt giữ nguyên, không chọn lại preset |
| `SPEC.md` | Không chuyển | Yêu cầu đã ở BRD. Nội dung SPEC lệch BRD (ghi ở BACKLOG §8 Spec Changes) phải được xử lý như thay đổi yêu cầu trước khi bỏ SPEC; hỏi Technical Supporter |

Cập nhật `AGENT.md`, `GUIDE.md` lên template mới (giữ §1 Project Profile), cột Design của `TRACEABILITY.md` sang ID mới. Chỉ xoá file cũ khi người dùng đồng ý (git vẫn giữ lịch sử).
