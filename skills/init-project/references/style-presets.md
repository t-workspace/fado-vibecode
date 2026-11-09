# Style Presets

Phong cách thiết kế theo loại hình sản phẩm. Mỗi preset là **điểm xuất phát chuyên nghiệp** đã được chọn sẵn; user chỉ cần chọn màu chủ đạo và xác nhận. Ghi kết quả vào `docs/STYLE.md` theo `assets/STYLE-TEMPLATE.md`.

Hệ màu dựa trên shadcn (CSS variables trong `app/globals.css`), base color `neutral` từ lệnh dựng. Giá trị OKLCH lấy từ bảng màu Tailwind 4. Khi đổi màu chủ đạo, đổi đồng bộ `--primary`, `--ring`, `--sidebar-primary`, `--chart-1` ở cả `:root` và `.dark`; `--primary-foreground` giữ `oklch(0.985 0 0)` trừ khi màu chủ đạo quá sáng.

## Mục lục
- Quy tắc chung (mọi loại)
- 1. ERP / phần mềm nghiệp vụ
- 2. CRM / quản lý khách hàng
- 3. CMS / quản lý nội dung
- 4. Dashboard & báo cáo
- 5. Quy trình duyệt & biểu mẫu nội bộ
- 6. Landing page / website giới thiệu
- 7. Thương mại điện tử
- 8. Đặt lịch
- 9. Đào tạo (LMS)
- Bảng màu tham chiếu

---

## Quy tắc chung (mọi loại)

- **Font:** Inter (có bộ `vietnamese`), số dùng `tabular-nums` trong bảng và báo cáo để cột số thẳng hàng.
- **Icon:** lucide, 16px trong bảng và nút nhỏ, 20px trong menu, 24px cho tiêu đề trang. Một ý nghĩa một icon trong toàn sản phẩm.
- **Định dạng Việt Nam:** ngày `dd/MM/yyyy`, giờ 24h, số `1.234.567`, tiền `1.234.567 ₫` (dùng `Intl.NumberFormat("vi-VN")`). Nhãn tiếng Việt dài hơn tiếng Anh khoảng 20–30%: chừa chỗ, đừng cắt chữ.
- **Màu ngữ nghĩa** cố định cho mọi preset: thành công xanh lá, cảnh báo hổ phách, lỗi/xoá đỏ (`--destructive`), thông tin xanh dương. Trạng thái nghiệp vụ (Nháp, Chờ duyệt, Đã duyệt, Từ chối) luôn hiển thị bằng `Badge` có màu **và** chữ, không chỉ bằng màu.
- **Bốn trạng thái của mọi danh sách và trang dữ liệu:** đang tải (`Skeleton`), trống (minh hoạ + nút hành động chính), lỗi (thông báo dễ hiểu + nút thử lại), có dữ liệu.
- **Phản hồi thao tác:** `sonner` toast cho lưu/xoá thành công; hành động không hoàn tác được (xoá, huỷ đơn) luôn có `AlertDialog` xác nhận, nút xác nhận màu `destructive`.
- **Tương phản** tối thiểu WCAG AA (4.5:1 cho chữ thường). Không dùng chữ xám nhạt trên nền trắng cho nội dung chính.
- **Responsive:** mọi màn hình dùng được ở 375px. Bảng rộng chuyển thành danh sách thẻ trên điện thoại hoặc cuộn ngang có cột đầu cố định.
- **Một hành động chính mỗi màn hình**, đặt cố định ở góc phải trên (desktop) hoặc thanh dưới (mobile).

---

## 1. ERP / phần mềm nghiệp vụ

*Dấu hiệu:* kho, mua bán, kế toán, nhân sự, nhiều module, nhiều phòng ban, nhập liệu cả ngày.

| Hạng mục | Quy ước |
|---|---|
| Hướng thiết kế | Hiệu quả, mật độ cao, ít trang trí. Người dùng thao tác hàng trăm lần mỗi ngày nên tốc độ và tính dễ quét quan trọng hơn vẻ đẹp |
| Bố cục | App shell: `Sidebar` thu gọn được, nhóm menu theo module; header có `Breadcrumb`, ô tìm kiếm nhanh, thông báo, menu tài khoản. Nội dung full-width |
| Mật độ | Compact: chữ thân 14px, hàng bảng 40px, khoảng cách lưới 4px |
| Màu chủ đạo | **Xanh dương đậm** (mặc định) · Chàm · Xanh lam xám |
| Radius | `0.375rem` |
| Chế độ tối | Tuỳ chọn, mặc định theo hệ thống |
| Component chính | `sidebar`, `breadcrumb`, `table` (+ TanStack Table khi cần sắp xếp/lọc), `tabs`, `sheet` (xem nhanh chi tiết), `dialog`, `form`, `select`, `command` (tìm nhanh), `badge`, `dropdown-menu`, `pagination` |
| Mẫu màn hình | Danh sách: thanh lọc + bảng + hành động hàng loạt. Chi tiết: tiêu đề + trạng thái + tabs (Thông tin / Lịch sử / Chứng từ). Form dài: chia section, nút Lưu cố định ở chân |
| Tránh | Card lớn bao từng dòng dữ liệu, ảnh minh hoạ trang trí, hiệu ứng chuyển động dài |

## 2. CRM / quản lý khách hàng

*Dấu hiệu:* khách hàng, lần liên hệ, chăm sóc, pipeline bán hàng, nhắc lịch.

| Hạng mục | Quy ước |
|---|---|
| Hướng thiết kế | Thân thiện, tập trung vào con người và dòng thời gian tương tác |
| Bố cục | App shell như ERP. Trang khách hàng: cột trái thông tin chính, cột phải timeline hoạt động. Pipeline dạng kanban theo giai đoạn |
| Mật độ | Vừa: chữ thân 14px, hàng bảng 44px |
| Màu chủ đạo | **Tím violet** (mặc định) · Xanh ngọc · Xanh dương |
| Radius | `0.5rem` |
| Chế độ tối | Tuỳ chọn |
| Component chính | `sidebar`, `table`, `card`, `avatar`, `badge`, `tabs`, `sheet`, `calendar`, `popover`, `command`, `hover-card` |
| Mẫu màn hình | Danh sách khách có bộ lọc "của tôi / của nhóm / tất cả" theo quyền. Timeline: icon theo loại liên hệ (gọi, gặp, email). Nhắc việc hiển thị ở trang chủ |
| Tránh | Ẩn số điện thoại/email sau nhiều lần bấm; người dùng cần gọi ngay |

## 3. CMS / quản lý nội dung

*Dấu hiệu:* bài viết, trang, ảnh, duyệt trước khi đăng, chuyên mục.

| Hạng mục | Quy ước |
|---|---|
| Hướng thiết kế | Sạch, nội dung là trung tâm; khu soạn thảo rộng, ít nhiễu |
| Bố cục | App shell. Soạn thảo: vùng nội dung chính + cột phải thuộc tính (trạng thái, chuyên mục, ảnh đại diện, lịch đăng). Có nút Xem trước |
| Mật độ | Vừa; vùng soạn thảo chữ 16px, dòng 1.7 |
| Màu chủ đạo | **Xanh lục bảo** (mặc định) · Xanh dương · Cam |
| Radius | `0.5rem` |
| Chế độ tối | Tuỳ chọn |
| Component chính | `sidebar`, `table`, `tabs`, `badge` (Nháp / Chờ duyệt / Đã đăng), `dialog`, `form`, `textarea`, `calendar`, `toggle-group`, `aspect-ratio` |
| Mẫu màn hình | Danh sách bài có lọc theo trạng thái và tác giả. Thư viện ảnh dạng lưới. Lịch sử phiên bản trong `sheet` |
| Tránh | Trình soạn thảo nhiều nút định dạng không dùng tới |

## 4. Dashboard & báo cáo

*Dấu hiệu:* ban giám đốc xem số liệu, biểu đồ, KPI, ít thao tác nhập.

| Hạng mục | Quy ước |
|---|---|
| Hướng thiết kế | Đọc nhanh trong 5 giây: con số quan trọng nhất to nhất, ở trên cùng bên trái |
| Bố cục | App shell gọn. Hàng KPI (3–4 thẻ) → biểu đồ chính → bảng chi tiết. Bộ lọc thời gian cố định ở đầu trang |
| Mật độ | Thoáng ở KPI, compact ở bảng |
| Màu chủ đạo | **Xanh lam xám** (mặc định) · Xanh dương · Chàm. Biểu đồ dùng `--chart-1…5`, tối đa 5 màu một biểu đồ |
| Radius | `0.5rem` |
| Chế độ tối | Khuyến khích (màn hình treo tường, xem buổi tối) |
| Component chính | `card`, `chart` (Recharts qua shadcn), `table`, `select`, `calendar` (khoảng ngày), `tabs`, `skeleton` |
| Mẫu màn hình | Thẻ KPI: con số + so sánh kỳ trước (mũi tên + %, xanh/đỏ) + sparkline. Mỗi biểu đồ có tiêu đề là một câu kết luận, không chỉ tên số liệu |
| Tránh | Biểu đồ tròn nhiều hơn 5 phần, biểu đồ 3D, trục y không bắt đầu từ 0 với biểu đồ cột |

## 5. Quy trình duyệt & biểu mẫu nội bộ

*Dấu hiệu:* đề nghị, nghỉ phép, tạm ứng, duyệt một hoặc nhiều cấp; người dùng là nhân viên, dùng nhiều trên điện thoại.

| Hạng mục | Quy ước |
|---|---|
| Hướng thiết kế | Đơn giản, làm xong trong 1 phút, dùng được bằng một tay |
| Bố cục | Mobile-first. Desktop: sidebar gọn hoặc top nav. Mobile: thanh điều hướng dưới (Tạo mới / Của tôi / Chờ tôi duyệt) |
| Mật độ | Thoáng: chữ thân 16px, nút cao 44px |
| Màu chủ đạo | **Xanh dương** (mặc định) · Xanh ngọc · Chàm |
| Radius | `0.625rem` |
| Chế độ tối | Không cần |
| Component chính | `form`, `input`, `select`, `calendar`, `textarea`, `card`, `badge`, `tabs`, `alert-dialog`, `drawer` (mobile) |
| Mẫu màn hình | Form một cột, nhóm theo bước. Chi tiết đề nghị: trạng thái nổi bật + dòng thời gian duyệt (ai, khi nào, ý kiến). Nút Duyệt/Từ chối cố định ở chân màn hình |
| Tránh | Form nhiều cột trên mobile, bắt nhập lại thông tin hệ thống đã biết (tên, phòng ban) |

## 6. Landing page / website giới thiệu

*Dấu hiệu:* giới thiệu công ty, sản phẩm, sự kiện, thu thập liên hệ; người xem bên ngoài.

| Hạng mục | Quy ước |
|---|---|
| Hướng thiết kế | Thương hiệu và chuyển đổi: mỗi section dẫn tới một lời kêu gọi hành động (CTA) |
| Bố cục | Header (logo + menu + CTA) → Hero (tiêu đề ≤ 10 từ, mô tả 1–2 câu, CTA, ảnh) → Lợi ích (3–4 cột) → Bằng chứng (khách hàng, số liệu, đánh giá) → CTA lặp lại → Footer. Container tối đa 1200px |
| Mật độ | Rất thoáng: khoảng cách section 96–128px desktop, 64px mobile; tiêu đề hero 48–60px |
| Màu chủ đạo | **Màu thương hiệu** nếu có. Không có: Chàm · Cam · Xanh lục bảo |
| Radius | `0.75rem` |
| Chế độ tối | Không cần, trừ khi thương hiệu tối |
| Component chính | `navigation-menu`, `button`, `card`, `accordion` (FAQ), `carousel`, `form` + `input` (liên hệ), `sheet` (menu mobile) |
| Mẫu màn hình | Ảnh dùng `next/image`, có `alt`. SEO: `metadata`, Open Graph, `sitemap.ts`, `robots.ts`. Form liên hệ có chống spam |
| Tránh | Slider tự chạy ở hero, chữ trên ảnh không có lớp phủ, nhiều hơn 2 CTA khác nhau |

## 7. Thương mại điện tử

*Dấu hiệu:* sản phẩm, giỏ hàng, đặt hàng, khuyến mãi, thanh toán (luôn cần Technical Supporter).

| Hạng mục | Quy ước |
|---|---|
| Hướng thiết kế | Tin cậy và rõ giá: ảnh sản phẩm lớn, giá và nút mua luôn thấy |
| Bố cục | Header có tìm kiếm + giỏ hàng. Danh mục: lọc bên trái + lưới sản phẩm. Chi tiết: ảnh trái, thông tin + mua phải. Thanh toán: một cột, ít bước |
| Mật độ | Vừa |
| Màu chủ đạo | **Màu thương hiệu**. Không có: Cam · Đỏ hồng · Xanh dương |
| Radius | `0.5rem` |
| Component chính | `card`, `carousel`, `badge` (giảm giá, hết hàng), `sheet` (giỏ hàng), `radio-group`, `form`, `separator` |
| Tránh | Ẩn phí vận chuyển tới bước cuối, bắt tạo tài khoản trước khi mua |

## 8. Đặt lịch

*Dấu hiệu:* lịch trống, giữ chỗ, đặt phòng, đặt hẹn.

| Hạng mục | Quy ước |
|---|---|
| Hướng thiết kế | Thấy ngay chỗ trống, đặt trong 3 bước |
| Bố cục | Lịch tuần/ngày là màn hình chính; ô trống/đã đặt phân biệt bằng màu + chữ. Đặt chỗ trong `sheet` hoặc `dialog` |
| Màu chủ đạo | **Xanh ngọc** (mặc định) · Xanh dương · Tím violet |
| Radius | `0.625rem` |
| Component chính | `calendar`, `toggle-group` (chọn khung giờ), `card`, `badge`, `sheet`, `form` |
| Tránh | Cho chọn khung giờ đã hết rồi mới báo lỗi |

## 9. Đào tạo (LMS)

*Dấu hiệu:* khoá học, học viên, bài học, bài kiểm tra, tiến độ.

| Hạng mục | Quy ước |
|---|---|
| Hướng thiết kế | Khích lệ và rõ tiến độ |
| Bố cục | Trang chủ học viên: khoá đang học + tiến độ. Trang học: danh sách bài bên trái, nội dung bên phải. Quản trị dùng app shell như ERP |
| Màu chủ đạo | **Chàm** (mặc định) · Cam · Xanh lục bảo |
| Radius | `0.75rem` |
| Component chính | `card`, `progress`, `accordion`, `tabs`, `radio-group` (trắc nghiệm), `badge`, `sidebar` |
| Tránh | Tiến độ chỉ hiển thị bằng phần trăm, không nói còn bao nhiêu bài |

---

## Bảng màu tham chiếu

Giá trị cho `--primary` (light dùng sắc độ 600–700, dark dùng 500 để đủ tương phản trên nền tối).

| Tên gọi với user | Cảm giác | Light `:root` | Dark `.dark` |
|---|---|---|---|
| Xanh dương | Tin cậy, phổ thông | `oklch(0.546 0.245 262.881)` | `oklch(0.623 0.214 259.815)` |
| Xanh dương đậm | Chuyên nghiệp, nghiêm túc | `oklch(0.488 0.243 264.376)` | `oklch(0.623 0.214 259.815)` |
| Chàm | Hiện đại, công nghệ | `oklch(0.511 0.262 276.966)` | `oklch(0.585 0.233 277.117)` |
| Xanh lam xám | Trung tính, số liệu | `oklch(0.5 0.134 242.749)` | `oklch(0.685 0.169 237.323)` |
| Xanh ngọc | Dịu, dịch vụ | `oklch(0.6 0.118 184.704)` | `oklch(0.704 0.14 182.503)` |
| Xanh lục bảo | Tăng trưởng, nội dung | `oklch(0.596 0.145 163.225)` | `oklch(0.696 0.17 162.48)` |
| Tím violet | Thân thiện, sáng tạo | `oklch(0.541 0.281 293.009)` | `oklch(0.606 0.25 292.717)` |
| Cam | Năng động, kêu gọi hành động | `oklch(0.646 0.222 41.116)` | `oklch(0.705 0.213 47.604)` |
| Đỏ hồng | Nổi bật, bán lẻ | `oklch(0.586 0.253 17.585)` | `oklch(0.645 0.246 16.439)` |

Màu ngữ nghĩa (khai báo thêm biến `--success`, `--warning`, `--info` trong `globals.css` và map vào `@theme inline`):

| Biến | Light | Dark |
|---|---|---|
| `--success` | `oklch(0.627 0.194 149.214)` | `oklch(0.723 0.219 149.579)` |
| `--warning` | `oklch(0.666 0.179 58.318)` | `oklch(0.769 0.188 70.08)` |
| `--info` | `oklch(0.546 0.245 262.881)` | `oklch(0.623 0.214 259.815)` |
| `--destructive` | giữ giá trị shadcn sinh sẵn | giữ giá trị shadcn sinh sẵn |

Màu thương hiệu do user đưa (mã hex): chuyển sang OKLCH, kiểm tra tương phản với chữ trắng ≥ 4.5:1; không đạt thì dùng sắc độ đậm hơn cho nút và giữ màu gốc cho logo, điểm nhấn.
