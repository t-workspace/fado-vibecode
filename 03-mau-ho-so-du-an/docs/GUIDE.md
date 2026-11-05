---
project: "[Tên dự án]"
doc: GUIDE
version: "1.0"
owner: "[Chủ dự án]"
created: "[YYYY-MM-DD]"
updated: "[YYYY-MM-DD]"
language: "[vi]"
template: "VC-T02 v1.0 — Thuan, 2026-11-05"
---

# GUIDE — Hướng dẫn đọc hồ sơ dự án (Reading Guide)

## 1. Thứ tự đọc đầu phiên (dành cho AI)

1. `docs/AGENT.md`: quy tắc làm việc.
2. `docs/BACKLOG.md` mục 1–2: hiện trạng, việc đang chờ.
3. `docs/SPEC.md`: nghiệp vụ, phạm vi.
4. `docs/DESIGN.md`: thiết kế kỹ thuật và giao diện.
5. `docs/DECISIONS.md` phần mục lục: các quyết định đã chốt (nếu có file này).

## 2. Đọc theo loại việc

| Việc | Đọc thêm |
|---|---|
| Thêm tính năng | `SPEC.md` mục 4–8; `DESIGN.md` mục 4–6, 9; task trong `BACKLOG.md` |
| Sửa lỗi | `DESIGN.md` phần liên quan; `DECISIONS.md`; nhật ký phiên trong `BACKLOG.md` |
| Đổi giao diện | `DESIGN.md` mục 9 |
| Dữ liệu, phân quyền | `SPEC.md` mục 3, 7, 8; `DESIGN.md` mục 4, 6 |
| Tích hợp hệ thống ngoài | `DESIGN.md` mục 8; `INTEGRATIONS.md` nếu có |
| Kiểm thử, phát hành | `DESIGN.md` mục 11–12; `BACKLOG.md` mục 2 |

## 3. Dành cho chủ dự án

| Khi nào | Đọc gì |
|---|---|
| Đầu mỗi phiên | `BACKLOG.md` mục 1 "Tiếp tục từ đây" và mục 2 "Chờ chủ dự án" |
| Duyệt yêu cầu | Toàn bộ `SPEC.md` |
| AI xin quyết định | `DECISIONS.md`: các mục "Đề xuất" và "Cần chủ dự án xác nhận" |
| Trước khi phát hành | `DESIGN.md` mục 12 (Definition of Done), `BACKLOG.md` |

## 4. Danh mục tài liệu của dự án

> Gợi ý: thêm dòng khi dự án có tài liệu bổ sung (`DATABASE.md`, `API.md`, `INTEGRATIONS.md`, `UAT.md`…).

| File | Mục đích | Trạng thái | Phiên bản | Người duyệt |
|---|---|---|---|---|
| `SPEC.md` | Đặc tả nghiệp vụ | [Nháp / Chờ duyệt / Đã duyệt] | [0.1] | [Chủ dự án] |
| `DESIGN.md` | Thiết kế | [Nháp / Đã duyệt] | [0.1] | [Supporter] |
| `BACKLOG.md` | Tiến độ | Đang dùng | — | — |
| `DECISIONS.md` | Nhật ký quyết định | Đang dùng | — | [Chủ dự án] |

## 5. Quy ước

- Nhãn: `[Giả định]` là nội dung tự suy ra, chưa xác nhận; `[Chưa xác nhận]` là thông tin còn thiếu.
- Mã định danh: `UC-xx` tình huống sử dụng, `F-xx` chức năng, `BR-xx` quy tắc nghiệp vụ, `Mx-yy` task, `O-xx` việc chờ chủ dự án, `Q-xx` câu hỏi mở, `D-xxx` quyết định.
- Không ghi bí mật (mật khẩu, khoá, token, chuỗi kết nối) vào bất kỳ file nào trong `docs/`.
