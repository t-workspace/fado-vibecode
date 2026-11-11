# TRACEABILITY Template — ma trận truy vết sống của dự án

Cấu trúc theo FDVC-S05 §IX.5. File `docs/TRACEABILITY.md` do `generate-docs` tạo cùng BRD, rồi được cập nhật suốt vòng đời: `design-docs` điền cột Design, Task; AI agent điền Code, Test khi xong mỗi task; AS-BUILT điền Status khi phát hành. Đây là nơi đánh giá tác động khi người yêu cầu bổ sung yêu cầu mới.

Quy mô S: mục 1, 3, 4 (bỏ mục 2 tới trước khi phát hành). M, L: đủ bốn mục; L chia mục 1 theo module.

````markdown
---
title: TRACEABILITY — [Tên sản phẩm]
updated: [YYYY-MM-DD]
baseline: "BRD.md v[1.0], PROPOSAL.md v[1.0]"
standard: FDVC-S05
---

# TRACEABILITY — [Tên sản phẩm]

> Ma trận sống. `BRD.md` §7.4 là ảnh chụp tại phiên bản BRD; file này là bản đang dùng. Cột chưa tới giai đoạn để `—`; cột đã tới giai đoạn mà trống là thiếu vết, phải xử lý.

## 1. Ma trận xuôi (REQ → … → Test)

Mỗi AC một dòng. Status: `Đề xuất` · `Đã thống nhất` · `Đã thiết kế` · `Đang làm` · `Đạt` · `Thay đổi` · `Hoãn` · `Bỏ`.

| REQ | BO | UC | FR | BR | NFR | AC | Design | Task | Code / PR | Test | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| REQ-01 | BO-01 | UC-001 | FR-001 | BR-001 | — | AC-001 | — | — | — | — | Đã thống nhất |
| REQ-01 | BO-01 | UC-001 | FR-001 | BR-001 | — | AC-002 | — | — | — | — | Đã thống nhất |

REQ ngoài phạm vi Phase 1 (phase sau) vẫn có một dòng, các cột từ UC trở đi ghi `Phase N`, Status `Hoãn`.

## 2. Ma trận ngược (thành phần không có ID nguồn) [M]

| Thành phần | Loại | ID nguồn | Kết luận |
|---|---|---|---|
| — | | | |

## 3. Lịch sử thay đổi và phân tích tác động

| Ngày | Thay đổi | Loại | ID nguồn | Kiểu vết | Đặc tả bị tác động | Việc phải làm | Người duyệt | Phiên bản |
|---|---|---|---|---|---|---|---|---|
| [YYYY-MM-DD] | Tạo ma trận từ BRD v[1.0] | — | — | — | — | — | — | BRD 1.0 |

Loại: Nhỏ / Vừa / Lớn (PROPOSAL §3.3). Kiểu vết: Dependency, Refinement, Evolution, Overlap, Conflict (FDVC-S05 §VI).

## 4. Tóm tắt coverage

| Chỉ số | Số lượng |
|---|---|
| REQ trong phạm vi Phase 1 / có FR hoặc NFR | [n / n] |
| FR / có AC | [n / n] |
| AC / có test Pass | [0 / n] |
| Ô trống cần xử lý | [Không có] / [danh sách] |
````

## Ghi chú

- **Một AC một dòng** để cột Test và Status nói đúng từng tiêu chí. FR không có AC là lỗi của BRD: sửa BRD, đừng thêm dòng không có AC.
- **REQ loại Chất lượng** đi theo NFR: dòng có NFR-xxx, cột FR ghi `—`, AC là tiêu chí đo của NFR (nếu BRD có).
- **Không đánh lại ID.** Dòng bị bỏ giữ nguyên, Status `Bỏ`, ghi lý do ở mục 3.
- **Mục 4** cập nhật mỗi lần sửa file, để đầu phiên vibecode chỉ cần đọc mục này là biết còn thiếu gì.
