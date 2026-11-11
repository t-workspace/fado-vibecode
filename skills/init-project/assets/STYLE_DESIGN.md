---
project: "[Tên project]"
doc: STYLE_DESIGN
version: "0.1"
status: "[Draft / Approved]"
product_category: "[Loại hệ thống — BRD 1.2]"
preset: "[Preset chính] + [phần mở rộng §9]"
owner: "[Product Owner — email]"
reviewer: "[Technical Supporter]"
source_brd: "BRD.md v[1.0]"
created: "[YYYY-MM-DD]"
updated: "[YYYY-MM-DD]"
language: "[vi]"
template: "FDVC-T07 v2.0 — Thuan, 2026-11-11"
standard: FDVC-S07
---

# UI/UX & STYLE DESIGN — [Tên project]

> Gợi ý: quy ước trải nghiệm và giao diện của dự án. Skill `design-docs` sinh bản đầu theo loại hệ thống; `init-project` áp dụng token vào code. AI đọc file này **trước mọi thay đổi giao diện**; muốn đổi phong cách thì sửa file này trước, rồi mới sửa code. Phần 1–8 là lõi, có ở mọi dự án; Phần 9 chỉ chứa phần mở rộng hợp với loại hệ thống và yêu cầu riêng của người dùng. Giá trị chưa được Product Owner xác nhận gắn `[Giả định]`.

## 1. Design Direction

| Item | Value |
|---|---|
| Product category | [VD: ERP rút gọn — quản lý kho] |
| Preset · extensions | [VD: ERP / phần mềm nghiệp vụ · §9.1 Data-dense back-office, §9.2 Print & export] |
| Primary users & context of use | [VD: thủ kho thao tác cả ngày trên máy tính để bàn] |
| Primary devices | [Desktop / Mobile / Cả hai — NFR Compatibility] |
| Brand assets | [Màu, logo, font thương hiệu / Không có — dùng preset] |
| Style keywords | [VD: hiệu quả, mật độ cao, ít trang trí] |
| Design principles | [1. Một hành động chính mỗi màn hình · 2. … · 3. …] |

## 2. Information Architecture

- **Navigation model:** [Sidebar nhóm theo module / Bottom navigation trên mobile / Top navigation]
- **Sitemap:** [Đăng nhập → Tổng quan → Module A (Danh sách, Tạo mới) → Báo cáo → Quản trị]

**Screen inventory**

| ID | Screen | Route | Roles | Use case · function | Primary action |
|---|---|---|---|---|---|
| SCR-001 | [Danh sách đơn của tôi] | [`/leave`] | [STAFF] | [UC-001 · FR-003] | [Tạo đơn] |

**Main user flows**

| Use case | Flow |
|---|---|
| [UC-001] | [SCR-001 → SCR-002 (form) → thông báo thành công → SCR-001] |

## 3. Design Tokens

Định nghĩa trong `app/globals.css` (`:root` và `.dark`). Component chỉ dùng token (`bg-primary`, `text-muted-foreground`…), không dùng mã màu trực tiếp.

### 3.1 Color

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--primary` | [oklch(...)] | [oklch(...)] | Nút chính, link, mục menu đang chọn |
| `--ring`, `--sidebar-primary` | = primary | = primary | Viền focus, mục sidebar đang chọn |
| `--success` | [oklch(...)] | [oklch(...)] | Hoàn thành, đã duyệt |
| `--warning` | [oklch(...)] | [oklch(...)] | Chờ xử lý, sắp hết hạn |
| `--info` | [oklch(...)] | [oklch(...)] | Thông tin, đang xử lý |
| `--destructive` | shadcn mặc định | shadcn mặc định | Xoá, từ chối, lỗi |
| `--chart-1…5` | [...] | [...] | Biểu đồ |

- **Primary color:** [Tên màu] `[Giả định]` — lựa chọn khác: [màu 2], [màu 3]
- **Brand color:** [mã hex gốc / Không có] · **Base color:** neutral · **Dark mode:** [Có, theo hệ thống / Không]

**Status colors** — trạng thái nghiệp vụ (BRD 2.3.2) luôn hiển thị bằng Badge có chữ, không chỉ bằng màu:

| Status | Token | Badge variant |
|---|---|---|
| [Nháp] | muted | `secondary` |
| [Chờ duyệt] | warning | [custom `warning`] |
| [Đã duyệt] | success | [custom `success`] |
| [Từ chối] | destructive | `destructive` |

### 3.2 Typography

| Item | Value |
|---|---|
| Font family | Inter (subset `latin`, `vietnamese`); mono: Geist Mono |
| Body text | [14px compact / 16px thoáng] |
| Page title · section title | [24px semibold · 18px semibold] |
| Caption | [12–13px, `text-muted-foreground`] |
| Numbers | `tabular-nums`, căn phải trong bảng |

### 3.3 Spacing, Radius & Elevation

| Item | Value |
|---|---|
| Spacing scale | [Bội số 4px] |
| Radius | `--radius: [0.5rem]` |
| Elevation | [Bóng đổ chỉ dùng cho popover, dropdown, dialog; card dùng viền] |

### 3.4 Motion

[Chuyển động 150–200ms, ease-out, chỉ để báo thay đổi trạng thái; tôn trọng `prefers-reduced-motion`]

## 4. Layout & Responsive

| Item | Value |
|---|---|
| App shell | [Sidebar thu gọn được + header có breadcrumb / Top navigation / Header landing] |
| Content width | [Full-width / tối đa 1200px] |
| Density | [Compact / Vừa / Thoáng] — hàng bảng [40px], nút [36px / 44px] |
| Breakpoints | Mobile < 768px · Tablet 768–1279px · Desktop ≥ 1280px |
| Responsive behavior | [Bảng rộng chuyển thành danh sách thẻ trên mobile; hành động chính ở thanh dưới] |

## 5. Components

Thư viện: shadcn/ui (Base UI). Chỉ thêm component khi màn hình cần; component tự viết đặt trong `components/`.

| Component | Usage convention |
|---|---|
| [Button] | [Một nút `default` mỗi màn hình; còn lại `outline` / `ghost`] |
| [Table] | [Header dính khi cuộn; chọn nhiều bằng checkbox ở cột đầu] |
| [Form] | [Nhãn phía trên ô; lỗi hiện dưới ô, màu destructive] |
| [Dialog / Sheet] | [Dialog cho xác nhận và form ngắn; Sheet cho xem nhanh chi tiết] |
| [Toast] | [`sonner`, góc dưới phải, 4 giây] |

## 6. Interaction Patterns

| Pattern | Convention |
|---|---|
| List page | [Tiêu đề + nút chính → thanh lọc → bảng → phân trang] |
| Detail page | [Tiêu đề + trạng thái + hành động → tabs] |
| Form | [Một cột trên mobile; chia section; nút Lưu cố định ở chân] |
| Search & filter | [Ô tìm kiếm có debounce; bộ lọc giữ trên URL] |
| Loading | Skeleton đúng hình nội dung |
| Empty | [Icon + một câu + nút hành động chính] |
| Error | [Câu dễ hiểu + nút Thử lại; không hiện lỗi kỹ thuật] |
| Destructive action | `AlertDialog` xác nhận, nút xác nhận `destructive` |
| Feedback & notification | [Toast cho kết quả thao tác; thông báo trong ứng dụng theo BRD 2.3.4] |

## 7. Content & Formatting

- **Voice & tone:** [Xưng "bạn", câu ngắn; nhãn nút là động từ: "Gửi đơn", "Duyệt"]
- **Locale vi-VN:** ngày `dd/MM/yyyy`, giờ 24h, số `1.234.567`, tiền `1.234.567 ₫` (`Intl.NumberFormat("vi-VN")`)
- **UI languages:** [Tiếng Việt / Tiếng Việt và tiếng Anh qua i18n] — nhãn tiếng Việt dài hơn tiếng Anh khoảng 20–30%, chừa chỗ, không cắt chữ
- **Error messages:** nói điều gì xảy ra và người dùng cần làm gì

## 8. Accessibility

- Mục tiêu WCAG 2.2 mức AA: tương phản chữ ≥ 4.5:1, chữ lớn và thành phần giao diện ≥ 3:1.
- Focus luôn nhìn thấy (`ring`); luồng chính dùng được bằng bàn phím.
- Vùng chạm trên mobile ≥ 44×44px; icon-only button có `aria-label`; ảnh có `alt`; không truyền đạt thông tin chỉ bằng màu.

## 9. Domain Extensions

> Gợi ý: chọn phần mở rộng theo loại hệ thống trong `style-presets.md` của skill; hệ thống kết hợp nhiều loại thì thêm nhiều mục. Yêu cầu riêng của người dùng (VD "giống Notion", in phiếu khổ A5, màn hình kiosk) thêm thành mục riêng. Không có thì ghi `Không áp dụng — [lý do]`.

### 9.1 [Tên phần mở rộng]

| Item | Convention |
|---|---|
| [...] | [...] |

## 10. Do / Don't

| Do | Don't |
|---|---|
| [...] | [...] |

## Change Log

| Version | Date | Description | Author |
|---|---|---|---|
| 0.1 | [YYYY-MM-DD] | Bản đầu theo preset [tên] | design-docs |
