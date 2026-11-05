---
project: "[Tên dự án]"
doc: BACKLOG
owner: "[Chủ dự án]"
created: "[YYYY-MM-DD]"
updated: "[YYYY-MM-DD]"
language: "[vi]"
template: "VC-T05 v1.0 — Thuan, 2026-11-05"
---

# BACKLOG — [Tên dự án]

> Gợi ý: dự án nhỏ hoặc hỗ trợ cá nhân chỉ cần bản ngắn dưới đây. Thay toàn bộ nội dung file bằng bản ngắn và bỏ các mục còn lại.
>
> ```markdown
> ## Đã làm
> - [x] Trang danh sách đơn hàng
> ## Đang làm
> - [ ] Lọc đơn theo trạng thái (chưa thử trên điện thoại)
> ## Sẽ làm
> - [ ] Xuất danh sách ra Excel
> ```

## 0. Cách dùng (How to use)

- **Đầu phiên:** đọc `GUIDE.md`, kiểm tra trạng thái mã nguồn, đọc mục 1 và 2.
- **Trong phiên:** đổi trạng thái task ngay khi bắt đầu và khi xong; điều chưa kiểm chứng ghi ngay dưới task.
- **Cuối mốc:** đạt Definition of Done (`DESIGN.md` mục 12), commit, cập nhật mục 1 và mục 7.

| Quy ước | Giá trị |
|---|---|
| Trạng thái | `todo` chưa làm · `doing` đang làm (ghi chú dở ở đâu) · `done` xong và đã kiểm chứng · `blocked` bị chặn (xem mục 2) |
| Ưu tiên | `P0` bắt buộc của giai đoạn · `P1` nên có · `P2` để sau được |
| Cỡ | `S` tối đa nửa ngày · `M` khoảng 1 ngày · `L` 2–3 ngày |

## 1. Tiếp tục từ đây (Resume Here)

- **Cập nhật lần cuối:** [YYYY-MM-DD], phiên [n].
- **Đang ở:** [Ví dụ: M0–M2 xong. Đang làm M3]
- **Đã kiểm chứng:** [Ví dụ: typecheck, lint, test (42 ca), build đều qua]
- **Chưa kiểm chứng:** [Ví dụ: trang Tổng quan với dữ liệu thật, cần đăng nhập (xem O-01)]
- **Việc kế tiếp:** [M3-01]

## 2. Chờ chủ dự án (Waiting on Owner)

| # | Việc | Ảnh hưởng | Cần trước |
|---|---|---|---|
| O-01 | [Đăng nhập một lần trong trình duyệt xem trước] | [AI không tự kiểm tra được giao diện sau đăng nhập] | [M2] |

## 3. Giai đoạn 1 (Phase 1)

Định nghĩa hoàn thành chung: `DESIGN.md` mục 12.

### Epic M0 — Khởi tạo dự án

| ID | Task | Chức năng | Ưu tiên | Cỡ | Phụ thuộc | Trạng thái |
|---|---|---|---|---|---|---|
| M0-01 | Dựng khung dự án bằng `init-web` | — | P0 | S | — | todo |
| M0-02 | Thiết lập cơ sở dữ liệu thử và migration đầu tiên | — | P0 | S | M0-01 | todo |

### Epic M1 — [Tên epic]

| ID | Task | Chức năng | Ưu tiên | Cỡ | Phụ thuộc | Trạng thái |
|---|---|---|---|---|---|---|
| M1-01 | [Mô tả task] | [F-01] | P0 | M | M0-02 | todo |

## 4. Giai đoạn 2 (Phase 2)

> Gợi ý: chỉ gom theo epic, chưa chia task, để biết hướng đi mà chưa tốn công.

- [Epic: mô tả ngắn]

## 5. Giai đoạn 3 (Phase 3)

- [Epic: mô tả ngắn]

## 6. Ý tưởng chưa xếp giai đoạn (Idea Parking Lot)

| Ý tưởng | Người đề xuất | Lý do | Ghi chú |
|---|---|---|---|
| [Thêm biểu đồ thống kê] | [AI] | [Quản lý muốn xem xu hướng] | [Chờ chủ dự án xếp giai đoạn] |

## 7. Nhật ký phiên (Session Log)

| Phiên | Ngày | Việc đã làm | Commit |
|---|---|---|---|
| 1 | [YYYY-MM-DD] | [Dựng khung dự án, thiết lập cơ sở dữ liệu thử] | [feat(init): scaffold project] |

## 8. Thay đổi so với bản gốc (Changes from Original Spec)

| Ngày | Thay đổi | Lý do | Quyết định |
|---|---|---|---|
| [YYYY-MM-DD] | [Mô tả] | [Lý do] | [D-xxx] |

## 9. Câu hỏi mở (Open Questions)

| Mã | Câu hỏi | Giả định mặc định | Trạng thái |
|---|---|---|---|
| Q-01 | [Dừng chờ duyệt sau mỗi mốc hay làm một mạch?] | [Dừng chờ duyệt sau mỗi mốc] | [Mở] |
