---
project: "[Tên project]"
doc: STYLE
version: "0.1"
status: "[Draft / Approved]"
owner: "[Product Owner]"
created: "[YYYY-MM-DD]"
updated: "[YYYY-MM-DD]"
language: "[vi]"
template: "FDVC-T07 v1.0 — Thuan, 2026-11-06"
---

# STYLE GUIDE — [Tên project]

> Gợi ý: skill `init-project` điền file này khi khởi tạo, dựa trên loại hình sản phẩm. AI đọc file này **trước mọi thay đổi giao diện**. Muốn đổi phong cách: sửa file này trước, rồi mới sửa code. Giá trị chưa được Product Owner xác nhận gắn `[Giả định]`.

## 1. Design Direction

| Item | Value |
|---|---|
| Product type | [ERP / CRM / CMS / Dashboard / Quy trình duyệt / Landing page / Thương mại điện tử / Đặt lịch / LMS] |
| Preset | [Tên preset trong `style-presets.md`] |
| Đối tượng dùng chính | [VD: nhân viên kho, thao tác cả ngày trên máy tính] |
| Thiết bị chính | [Desktop / Mobile / Cả hai] |
| Từ khoá phong cách | [VD: hiệu quả, mật độ cao, ít trang trí] |

## 2. Color Tokens

Định nghĩa trong `app/globals.css` (`:root` và `.dark`). Không dùng mã màu trực tiếp trong component; luôn dùng token (`bg-primary`, `text-muted-foreground`…).

| Token | Light | Dark | Dùng cho |
|---|---|---|---|
| `--primary` | [oklch(...)] | [oklch(...)] | Nút chính, link, mục menu đang chọn |
| `--ring` | = primary | = primary | Viền focus |
| `--sidebar-primary` | = primary | = primary | Mục đang chọn trong sidebar |
| `--success` | [oklch(...)] | [oklch(...)] | Hoàn thành, đã duyệt |
| `--warning` | [oklch(...)] | [oklch(...)] | Chờ xử lý, sắp hết hạn |
| `--info` | [oklch(...)] | [oklch(...)] | Thông tin, đang xử lý |
| `--destructive` | shadcn mặc định | shadcn mặc định | Xoá, từ chối, lỗi |
| `--chart-1…5` | [...] | [...] | Biểu đồ |

- **Màu thương hiệu:** [mã hex gốc nếu có] — [dùng cho logo / điểm nhấn]
- **Base color:** neutral
- **Chế độ tối:** [Có, theo hệ thống / Không]

**Trạng thái nghiệp vụ** (luôn Badge có chữ, không chỉ màu):

| Trạng thái | Màu | Badge variant |
|---|---|---|
| [Nháp] | muted | `secondary` |
| [Chờ duyệt] | warning | [custom `warning`] |
| [Đã duyệt] | success | [custom `success`] |
| [Từ chối] | destructive | `destructive` |

## 3. Typography

| Item | Value |
|---|---|
| Font | Inter (subset `latin`, `vietnamese`), mono: Geist Mono |
| Chữ thân | [14px compact / 16px thoáng] |
| Tiêu đề trang | [24px, font-semibold] |
| Tiêu đề section | [18px, font-semibold] |
| Chữ phụ | [12–13px, `text-muted-foreground`] |
| Số trong bảng | `tabular-nums`, căn phải |

## 4. Layout

| Item | Value |
|---|---|
| App shell | [Sidebar thu gọn được + header có breadcrumb / Top nav / Header landing] |
| Độ rộng nội dung | [Full-width / tối đa 1200px] |
| Lưới khoảng cách | [4px / 8px] |
| Radius | `--radius: [0.375rem]` |
| Mật độ | [Compact / Vừa / Thoáng] — hàng bảng [40px], nút [36px / 44px] |
| Breakpoint | Mobile < 768px, tablet 768–1279px, desktop ≥ 1280px |

**Sitemap / menu chính:** [Trang chủ → Module A (Danh sách, Tạo mới) → Module B → Báo cáo → Cài đặt]

## 5. Components

Component shadcn đã cài và quy ước dùng:

| Component | Quy ước |
|---|---|
| [Button] | [Một nút `default` (primary) mỗi màn hình; còn lại `outline` / `ghost`] |
| [Table] | [Header dính khi cuộn; hàng loạt dùng checkbox cột đầu] |
| [Form] | [Nhãn phía trên ô; lỗi hiện dưới ô, màu destructive] |
| [Dialog / Sheet] | [Dialog cho xác nhận và form ngắn; Sheet cho xem nhanh chi tiết] |
| [Toast] | [`sonner`, góc dưới phải, 4 giây] |

## 6. Patterns

| Pattern | Quy ước |
|---|---|
| Trang danh sách | [Tiêu đề + nút chính → thanh lọc → bảng → phân trang] |
| Trang chi tiết | [Tiêu đề + trạng thái + hành động → tabs] |
| Form | [Một cột trên mobile; chia section; nút Lưu cố định ở chân] |
| Đang tải | Skeleton đúng hình nội dung |
| Trống | [Icon lucide + một câu + nút hành động chính] |
| Lỗi | [Câu dễ hiểu + nút Thử lại; không hiện lỗi kỹ thuật] |
| Xác nhận nguy hiểm | `AlertDialog`, nút xác nhận `destructive` |

## 7. Icons & Formatting

- Icon: lucide — [16px] trong bảng/nút nhỏ, [20px] menu, [24px] tiêu đề.
- Ngày `dd/MM/yyyy`, giờ 24h, số `1.234.567`, tiền `1.234.567 ₫`.

## 8. Accessibility

- Tương phản chữ ≥ 4.5:1; focus luôn thấy (`ring`).
- Mọi icon-only button có `aria-label`; ảnh có `alt`.
- Dùng được bằng bàn phím cho luồng chính.

## 9. Do / Don't

| Nên | Không nên |
|---|---|
| [...] | [...] |

## Revision History

| Version | Date | Author | Changes |
|---|---|---|---|
| 0.1 | [YYYY-MM-DD] | init-project | Bản đầu theo preset [tên] |
