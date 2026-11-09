# Mapping BRD → Project Docs

Số mục BRD theo template của `brd-analyst` (`references/brd-template.md`). Số mục đích theo template FDVC-T00 v1.1 trong `assets/templates/`.

## Mục lục
1. Mapping từng file
2. Cách dựng BACKLOG và DECISIONS
3. Mẫu Appendix A — BRD Coverage
4. Bảng quy đổi giá trị

---

## 1. Mapping từng file

### 1.1 `SPEC.md`

Frontmatter: `project` = tên hiển thị trong BRD; `version: "1.0"` khi BRD là Baseline (Draft thì `0.1`); `status: Approved` khi BRD là Baseline, ngược lại `Draft`; `owner` = người yêu cầu BRD; `author: brd-to-docs`; `domain` suy từ loại hệ thống; `users_scope` từ BRD 2.4. Thêm một dòng `source_brd: "BRD.md v1.0 — duyệt [ngày] bởi [người duyệt]"` để lần cập nhật sau biết đã sinh từ bản nào.

| BRD | SPEC | Ghi chú |
|---|---|---|
| 2.1 Mục tiêu | §1 Goal statement, Business value | Product type lấy từ 2.4 |
| 3.1 Quy trình hiện tại | §2 As-is process | S: BRD gộp một đoạn, tách ra nếu được |
| 3.2 Vấn đề | §2 Pain points | Giữ số liệu |
| 3.3 Kỳ vọng; 1 Mốc thời gian | §2 Business driver | |
| 2.3 Người dùng + 4.3 phạm vi dữ liệu | §3 User Roles | Một role một dòng; cột Data visibility lấy từ bảng phạm vi 4.3; Primary device từ 6.0 / 6.4 |
| 2.4 Loại hệ thống | §4 Product category | |
| 2.5 Trong phạm vi + 4.1 (Phase 1, P0) | §4 In-scope Phase 1 | Liệt kê ID |
| 2.5 Phase sau; 9 Lộ trình | §4 Future phases | |
| 2.5 Ngoài phạm vi | §4 Out-of-scope | Chép đủ, đây là hàng rào chống làm thêm |
| 6.x giới hạn đã nêu | §4 Known limitations | Không có thì "Không có" |
| 4.2 Luồng UC-xx | §5 Use Cases | Bảng ngắn: actor, action, outcome. Các bước chi tiết và ngoại lệ đặt ngay dưới bảng theo từng UC |
| 4.1 + acceptance criteria | §6 Functional Requirements | Cột Description = mô tả BRD; Acceptance criteria = nguyên văn; F-xx không phải P0 mà BRD không có criteria thì ghi "Theo mô tả" |
| 4.6 Thông báo | §6 | Mỗi thông báo gắn vào F-xx liên quan; BRD liệt kê thông báo thành chức năng riêng thì giữ ID đó |
| 4.4 Trạng thái | §7 State Machine | |
| 4.4 BR-xx | §7 Calculations & Constraints | Cột "Áp dụng cho" của BRD ghi vào cuối cột Rule, ví dụ "(F-03)" |
| 4.2 Ngoại lệ | §7 Exceptions & Edge Cases | |
| 4.5 Dữ liệu | §8 Data Requirements | Cột Sample: chỉ dùng dữ liệu mẫu đã ẩn danh trong BRD; không có thì bỏ trống |
| 5 Lưu tệp; 6.2 Dữ liệu nhạy cảm; 6.5 Dữ liệu cũ | §8 ba dòng cuối | |
| Thuật ngữ nghiệp vụ trong toàn BRD | §9 Domain Glossary | Chỉ thuật ngữ có nghĩa riêng; không có thì "Không áp dụng" |
| 6.0–6.5; 5 Đăng nhập | §10 Non-functional | Authentication theo quy đổi ở §4 file này |
| 2.2 Chỉ số thành công | §11 Success Metrics | Dạng "từ X xuống Y" |
| 7.3 Giả định; 8 Câu hỏi | §12 Open Questions & Assumptions | Q-xx giữ ID, Type = Question; mỗi giả định một dòng Type = Assumption, ID tiếp nối `A-01, A-02…` |
| 10 Lịch sử phiên bản | Revision History | Một dòng: "1.0 — sinh từ BRD v1.0 bằng brd-to-docs" |
| — | Appendix A — BRD Coverage | Thêm cuối file, xem §3 |

### 1.2 `DESIGN.md`

DESIGN là phần **suy ra**, nên đây là nơi phần lớn các `[Giả định]` mới xuất hiện. Viết đủ để `init-project` và phiên vibecode đầu dùng được, không cần chi tiết như đặc tả API.

| Mục | Nguồn | Cách điền |
|---|---|---|
| §1 Architecture | BRD 2.4, 5, 6.1 | Sơ đồ chuẩn công ty; bỏ khối storage hoặc SSO nếu BRD mục 5 nói không cần |
| §2 Technology Stack | Chuẩn công ty | Cột Version ghi `[Điền khi init-project]`; Authentication và File storage theo BRD 5 |
| §3 Project Structure | — | `[Điền khi init-project]` |
| §4 Database Design | SPEC §8, §7 State Machine | Một entity một bảng; tên bảng tiếng Anh số nhiều, snake_case; luôn có `users`. Cột status lấy đúng tập trạng thái BRD |
| §5 API Specification | SPEC §6 + §3 | Một dòng cho mỗi thao tác ghi của feature P0; Allowed roles lấy từ ma trận 4.3. Server actions thì ghi tên action thay cho path |
| §6 Auth & RBAC | BRD 4.3, 5 | Ma trận chép từ BRD 4.3, thêm phạm vi dữ liệu trong ngoặc ("✅ (team)"). Internal: strategy "1 Internal Fado SSO". External: "Chờ Technical Supporter chốt (FDVC-D05)" |
| §7 File Storage | BRD 5, 4.5 | Không lưu tệp → "Không áp dụng". Có → loại, dung lượng tối đa, ai xem, ai xoá; storage RustFS |
| §8 Integrations | BRD 6.1 | Mỗi hệ thống một mục: dữ liệu, chiều, tần suất, xử lý khi hệ thống ngoài lỗi `[Giả định]` |
| §9 UI/UX | BRD 2.4, 4.2, 6.4 | Product type & preset: tên preset dự kiến (ERP, CRM, CMS, dashboard…) kèm "chốt ở STYLE.md bởi init-project". Sitemap: một màn hình chính cho mỗi nhóm feature. Main User Flows: một dòng cho mỗi UC-xx |
| §10 Security | BRD 6.2 | Dữ liệu nhạy cảm, audit log theo BRD; không nêu thì đề xuất mặc định và gắn `[Giả định]` |
| §11 Environments | Chuẩn công ty | Local: Supabase hosted; Production: PostgreSQL trên Coolify qua `deploy-coolify` (internal). External: "Chờ Technical Supporter" |
| §12 Testing & DoD | SPEC §6 | Key test cases: mỗi F-xx P0 ít nhất một case đúng và một case sai, lấy từ acceptance criteria và BR-xx. Giữ nguyên Definition of Done của template |

### 1.3 `AGENT.md` §1 Project Profile

| Field | Nguồn |
|---|---|
| Project name | Tên hiển thị BRD |
| Product Owner | Người yêu cầu (BRD mục 1) |
| Technical Supporter | Người duyệt kỹ thuật ở BRD mục 1 / mục 10; không thấy thì `[Chưa xác nhận]` |
| Product type | BRD 2.4 |
| Target users | BRD 2.4 Phạm vi sử dụng |
| Feasibility level | % khả năng làm được (BRD mục 1, frontmatter `feasibility`) + level quy đổi ở §4 |
| Documentation level | Kết quả Bước 1 |
| Owner technical proficiency | Mặc định `Non-technical [Giả định]` trừ khi BRD nói khác |
| Communication & documentation language | Ngôn ngữ BRD |
| UI languages | BRD 6.4; không nêu thì "Tiếng Việt [Giả định]" |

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

**Các epic tiếp theo (M1, M2…):** gom feature Phase 1 theo module của BRD 4.1 (L) hoặc theo nhóm việc liên quan (S, M). Thứ tự: P0 trước P1; feature mà feature khác phụ thuộc (danh mục, dữ liệu gốc) làm trước. Mỗi feature tách 1–3 task theo lát cắt có thể nghiệm thu được (ví dụ "màn hình danh sách + tạo mới", "luồng duyệt"), không tách theo tầng kỹ thuật ("làm API", "làm UI"). Cột Feature ghi F-xx; task thực thi một BR thì ghi thêm vào tên task, ví dụ "Chặn xuất kho vượt tồn (BR-02)". Size dùng thang S / M / L của template; khi BRD 7.1 có ước lượng theo feature thì bám theo đó.

Một epic cuối Phase 1 cho UAT và chuẩn bị phát hành: "Chạy pre-release check (P-10), UAT với từng role".

**§4–5 Phase 2, 3:** từ BRD 9 hoặc feature có Phase > 1; chỉ ghi epic, chưa tách task.

**§6 Idea Parking Lot:** ý tưởng của AI trong lúc sinh tài liệu, nếu có. Không có thì để bảng trống một dòng "—".

**§7 Session Log:** một dòng session 0: "Sinh tài liệu dự án từ BRD v1.0 (brd-to-docs)".

**§8 Spec Changes:** để trống (chỉ dùng khi BRD đổi version).

**§9 Open Questions:** chép đủ Q-xx của BRD, cột Default assumption lấy từ cột "Ảnh hưởng nếu chưa rõ" hoặc giả định liên quan; Status = Open.

**Lite (Personal):** Done / In Progress / To Do; To Do liệt kê task theo thứ tự trên, mỗi dòng kèm F-xx.

### 2.2 `DECISIONS.md` (M, L)

Index và các ADR khởi đầu:

| ID | Decision | Status |
|---|---|---|
| D-001 | Dependency list | Proposed — giữ như template, `init-project` điền bản thật |
| D-002 | Cách lưu dữ liệu (BRD 5) | Accepted — đã chốt khi duyệt BRD |
| D-003 | Cách đăng nhập (BRD 5) | Accepted (internal) / Proposed, Needs Owner Approval (external) |
| D-004 | Lưu ảnh, tệp (BRD 5) | Accepted |
| D-005… | Mỗi quyết định đáng kể khác đã ghi trong BRD (tích hợp, phân phase, rủi ro lớn ở 7.2 có hướng xử lý) | Accepted |

Context của D-002…D-004 trích lý do ở BRD; Rejected alternatives lấy từ các lựa chọn trong bảng BRD mục 5 mà không được chọn. Không tạo ADR cho quyết định BRD không nhắc tới.

Quy mô S không có `DECISIONS.md`: ghi ba quyết định nền tảng thành ba dòng trong DESIGN §1, dưới sơ đồ.

---

## 3. Mẫu Appendix A — BRD Coverage

Đặt cuối `SPEC.md`, sau Revision History. Dùng để kiểm tra gate Phase 3 và làm gốc cho RTM của AS-BUILT.

```markdown
## Appendix A. BRD Coverage

Nguồn: `docs/BRD.md` v1.0 (Baseline, [ngày duyệt]).

| BRD | Nội dung | Ở đâu trong docs/ | Ghi chú |
|---|---|---|---|
| 2.1 | Mục tiêu | SPEC §1 | |
| 2.3, 4.3 | Người dùng, phân quyền | SPEC §3; DESIGN §6 | 3 role |
| 4.1 | F-01…F-06 | SPEC §6; BACKLOG M1–M3 | F-06 Phase 2 → BACKLOG §4 |
| 4.4 | BR-01…BR-04 | SPEC §7 | |
| 6.1 | Tích hợp | — | Không áp dụng: BRD ghi không tích hợp |
| 7.1 | Ước lượng | BACKLOG (Size) | |
| 8 | Q-01…Q-03 | SPEC §12; BACKLOG §9, Q-02 → §2 O-01 | |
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
