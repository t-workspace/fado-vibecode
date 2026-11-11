---
title: Style Design — Thiết kế UI/UX và giao diện (chuẩn)
doc_id: FDVC-S07
audience: Technical Supporter, designer, developer, người yêu cầu (Product Owner), AI agent
author: Thuan
version: 1.0
created: 2026-11-11
updated: 2026-11-11
status: Released
language: vi
related: [FDVC-S04 BRD, FDVC-S06 System Design, FDVC-T07 Style Design template, FDVC-D04 Documentation Standard, FDVC-G03 Project Init]
---

# STYLE DESIGN — THIẾT KẾ UI/UX VÀ GIAO DIỆN

## I. Overview & Scope

`STYLE_DESIGN.md` là tài liệu **UI/UX & Style Design** của dự án: quy ước trải nghiệm và giao diện (cấu trúc màn hình, design token, bố cục, component, pattern, nội dung, accessibility) để mọi phiên vibecode làm giao diện nhất quán. Tài liệu này là chuẩn; mẫu để điền là **FDVC-T07** ([templates/project-docs/docs/STYLE_DESIGN.md](../../templates/project-docs/docs/STYLE_DESIGN.md)), do skill `design-docs` sinh cùng `SYSTEM_DESIGN.md` (FDVC-S06) và skill `init-project` áp dụng vào code.

| Câu hỏi | Trả lời ở |
|---|---|
| Hệ thống làm gì, quy tắc nào | `BRD.md` |
| Xây thế nào (dữ liệu, API, phân quyền) | `SYSTEM_DESIGN.md` |
| **Trông và dùng thế nào** (màn hình, điều hướng, màu, chữ, component, cách hiển thị) | `STYLE_DESIGN.md` |

`STYLE_DESIGN.md` thay cho `STYLE.md` cũ. Khác biệt chính: sinh ở chặng 3 Design (trước khi dựng code, người yêu cầu duyệt), có thêm Information Architecture (danh sách màn hình `SCR-xxx`), và có phần mở rộng theo loại hệ thống.

## II. Principles — Nguyên tắc

1. **Sửa tài liệu trước, sửa code sau.** AI đọc file này trước mọi thay đổi giao diện; muốn đổi phong cách thì sửa `STYLE_DESIGN.md` trước.
2. **Token-first.** Màu, chữ, khoảng cách, radius là design token định nghĩa một nơi (`app/globals.css`); component chỉ dùng token, không dùng mã màu trực tiếp.
3. **Cấu trúc trước, thẩm mỹ sau.** Danh sách màn hình và luồng người dùng (§2) gắn với use case của BRD; mỗi màn hình có một hành động chính.
4. **Lõi cố định, phần mở rộng linh hoạt.** §1–8 có ở mọi dự án; §9 chỉ chứa quy ước riêng của loại hệ thống và yêu cầu của người dùng.
5. **Accessibility là mặc định.** Mục tiêu WCAG 2.2 mức AA; trạng thái luôn có chữ, không chỉ bằng màu.
6. **Định dạng Việt Nam.** Ngày `dd/MM/yyyy`, giờ 24h, số `1.234.567`, tiền `1.234.567 ₫`; nhãn tiếng Việt dài hơn tiếng Anh 20–30%.
7. **Giả định phải nhìn thấy được.** Giá trị người yêu cầu chưa xác nhận (màu chủ đạo, chế độ tối) gắn `[Giả định]`, kèm 2–3 lựa chọn khác.

## III. Structure — Cấu trúc

| Phần | Nội dung | Nguồn |
|---|---|---|
| 1. Design Direction | Loại hệ thống, preset, người dùng và bối cảnh dùng, thiết bị, thương hiệu, từ khoá phong cách, nguyên tắc thiết kế | BRD 1.2, 2.1.1, NFR Usability, Compatibility |
| 2. Information Architecture | Mô hình điều hướng, sitemap, danh sách màn hình `SCR-xxx`, luồng người dùng chính | BRD 2.2, 2.3.1, 2.3.5 |
| 3. Design Tokens | Color (chủ đạo, ngữ nghĩa, trạng thái nghiệp vụ), typography, spacing, radius, elevation, motion | Preset, bảng màu |
| 4. Layout & Responsive | App shell, độ rộng nội dung, mật độ, breakpoint, cách co giãn | Preset, thiết bị chính |
| 5. Components | Thư viện (shadcn/ui), quy ước dùng từng component, component tự viết | Preset |
| 6. Interaction Patterns | Danh sách, chi tiết, form, tìm kiếm và lọc, loading, empty, error, thao tác nguy hiểm, phản hồi | Preset, BRD 2.3.4 |
| 7. Content & Formatting | Giọng văn, định dạng locale, ngôn ngữ giao diện, câu báo lỗi | NFR Usability, BRD 7.1 |
| 8. Accessibility | Tương phản, focus, bàn phím, vùng chạm, nhãn | WCAG 2.2 AA |
| 9. Domain Extensions | Quy ước riêng theo loại hệ thống và yêu cầu riêng | §IV |
| 10. Do / Don't | Điều nên và không nên | Preset |

## IV. Choosing Preset & Extensions — Chọn preset và phần mở rộng

1. **Xác định loại hệ thống** từ BRD 1.2 và cách người dùng làm việc ở màn hình dùng nhiều nhất. Hệ thống kết hợp nhiều loại: lấy loại của màn hình dùng nhiều nhất làm **preset chính**, loại còn lại thành phần mở rộng.
2. **Preset chính** cho §1–8 điểm xuất phát (hướng thiết kế, bố cục, mật độ, màu, radius, component, mẫu màn hình).
3. **§9 Domain Extensions** gồm: phần mở rộng của preset chính, của loại phụ, phần mở rộng dùng chung hợp với dự án, và mỗi yêu cầu riêng của người dùng thành một mục (ví dụ "giống Notion", in phiếu khổ A5, màn hình kiosk).

| Loại hệ thống | Preset | Phần mở rộng §9 điển hình |
|---|---|---|
| ERP, phần mềm nghiệp vụ, kho, kế toán, nhân sự | ERP — mật độ cao, sidebar theo module | Data-dense back-office (bảng, thao tác hàng loạt, phím tắt, chứng từ nhiều dòng); Print & export |
| CRM, chăm sóc khách hàng | CRM — timeline, kanban | Pipeline & activity |
| CMS, nội dung | CMS — vùng soạn thảo rộng | Editorial |
| Dashboard, báo cáo | Dashboard — KPI, biểu đồ | Data visualization |
| Quy trình duyệt, biểu mẫu nội bộ | Approval — mobile-first | Approval workflow; Mobile & field use |
| Landing page, website giới thiệu | Landing — thương hiệu, chuyển đổi | Marketing & SEO |
| Thương mại điện tử | Commerce — ảnh lớn, giá rõ | Commerce; giao dịch của Fintech cho phần thanh toán |
| Đặt lịch | Scheduling — lịch trống | Scheduling |
| Đào tạo (LMS) | LMS — tiến độ | Learning |
| Tài chính, ngân hàng, thanh toán | Fintech — tin cậy, không bất ngờ | Financial transactions (hiển thị số tiền, che dữ liệu, xác nhận giao dịch, trạng thái, phiên làm việc, thông điệp pháp lý) |
| Game | Game — theo art direction | Game UI & art direction (HUD, input, game feel, game states, performance budget, asset pipeline) |

**Phần mở rộng dùng chung:** Mobile & field use · Print & export · Multi-tenant & white-label · Notification center · Kiosk / TV display · Multi-language · Sensitive personal data.

**Loại chưa có preset** (IoT, sản xuất, y tế, logistics thời gian thực…): lấy preset gần nhất theo **cách người dùng làm việc**, không theo tên ngành (nhập liệu dày → ERP; theo dõi số liệu → Dashboard; thao tác hiện trường → Approval + Mobile; giao dịch tiền → Fintech); ghi ở §1 "Preset gần nhất: […], điều chỉnh: […]"; thêm một mục §9 mang tên miền nghiệp vụ, mỗi dòng là một quy ước rút từ BRD, gắn `[Giả định]` khi suy ra.

Chi tiết từng preset, phần mở rộng và bảng màu OKLCH ở `references/style-presets.md` của skill `design-docs`.

**Game và nền tảng không phải web app:** engine và nền tảng do Technical Supporter chốt; token ở §3 áp dụng cho giao diện ngoài màn chơi (menu, cài đặt, bảng xếp hạng), trong màn chơi theo art direction ở §9.

## V. Section Guide — Hướng dẫn từng phần

- **§1 Design Direction:** người dùng chính và bối cảnh dùng lấy từ tác nhân dùng nhiều nhất (ví dụ "thủ kho thao tác cả ngày trên máy tính để bàn"); thương hiệu chỉ ghi khi người dùng đã đưa; 3–5 nguyên tắc thiết kế đo được bằng hành vi ("làm xong trong 1 phút", "một hành động chính mỗi màn hình").
- **§2 Information Architecture:** mỗi màn hình chính một `SCR-xxx` gắn UC / FR và role được vào (theo ma trận quyền `SYSTEM_DESIGN.md` §3.3); màn hình phase sau không liệt kê; mỗi UC một dòng Main user flows. Cột Screen ở `SYSTEM_DESIGN.md` §7.1 phải khớp danh sách này.
- **§3 Design Tokens:** ghi giá trị thật (OKLCH) của token, không ghi "màu xanh"; Status colors khớp tập trạng thái BRD 2.3.2, mỗi trạng thái có token và Badge variant.
- **§4 Layout & Responsive:** mọi màn hình dùng được ở 375px; bảng rộng chuyển thành danh sách thẻ hoặc cuộn ngang có cột đầu cố định.
- **§5 Components:** chỉ liệt kê component dự án dùng; component tự viết ghi chỗ đặt.
- **§6 Interaction Patterns:** mọi danh sách và trang dữ liệu có đủ bốn trạng thái loading, empty, error, có dữ liệu; thao tác không hoàn tác được luôn có hộp xác nhận.
- **§7 Content & Formatting:** thuật ngữ hiển thị dùng đúng chữ BRD; câu báo lỗi nói điều gì xảy ra và người dùng cần làm gì.
- **§8 Accessibility:** tương phản chữ ≥ 4.5:1, chữ lớn và thành phần giao diện ≥ 3:1; focus nhìn thấy; vùng chạm mobile ≥ 44×44px; icon-only button có `aria-label`.
- **§9 Domain Extensions:** mỗi phần mở rộng là một bảng `Item | Convention`, chỉ giữ dòng áp dụng được cho dự án, không chép cả danh sách gợi ý.
- **§10 Do / Don't:** 3–6 dòng, lấy từ mục "Tránh" của preset và lỗi đã gặp.

## VI. Scaling — Co giãn theo quy mô

| Quy mô | Cách viết |
|---|---|
| S | §1–8 ngắn (mỗi bảng vài dòng), §9 một phần mở rộng, mỗi mục 3–5 dòng |
| M | Đủ lõi; §9 các phần mở rộng liên quan |
| L | Đủ; §2 nhóm theo module; nhiều phần mở rộng; wireframe hoặc ảnh màn hình mẫu khi cần |

Giữ đủ đề mục ở mọi quy mô; mục không áp dụng ghi `Không áp dụng — [lý do]`. `STYLE_DESIGN.md` không tách file.

## VII. Review & Change — Duyệt và thay đổi

- **Người yêu cầu duyệt:** phong cách, màu chủ đạo, danh sách màn hình có đúng cách họ làm việc không. Nếu họ chưa chọn màu ở chặng 3, `init-project` hỏi lại bằng đúng 2–3 lựa chọn đã ghi ở §3.1.
- **Technical Supporter kiểm:** khả thi với stack (component có sẵn, hiệu năng, accessibility), khớp `SYSTEM_DESIGN.md` §7.1.
- **Trạng thái:** `Draft` → `Approved`. Sau Approved, đổi phong cách: sửa file, thêm một dòng Change Log, rồi mới sửa code; đổi lớn (bố cục, điều hướng) hỏi người yêu cầu trước.

## VIII. From Document to Code — Từ tài liệu tới code

| Phần | Hiện thực ở | Ai |
|---|---|---|
| §3 Design Tokens | `app/globals.css` (`:root`, `.dark`), `--radius`, `@theme inline` | `init-project` |
| §4 Layout | App shell, `app/layout.tsx` | `init-project` |
| §5 Components | `pnpm dlx shadcn@latest add …`; component tự viết trong `components/` | `init-project`, rồi AI agent theo use case |
| §2 Information Architecture | Menu, trang tổng quan, trang "sắp có" cho màn hình chưa làm | `init-project` |
| §6–8 | Từng màn hình khi vibecode use case | AI agent |

## Appendix A. Terminology — Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Design system | Bộ quy chuẩn giao diện dùng chung: token, component, pattern, hướng dẫn dùng |
| Design token | Giá trị thiết kế có tên (màu, cỡ chữ, khoảng cách, radius) dùng thay cho giá trị cứng |
| Information Architecture (IA) | Cách tổ chức màn hình, điều hướng và nội dung |
| Sitemap, user flow | Sơ đồ các màn hình; chuỗi màn hình người dùng đi qua để làm một việc |
| App shell | Khung cố định của ứng dụng: sidebar / header / thanh điều hướng |
| Density | Mật độ hiển thị: chiều cao hàng, cỡ chữ, khoảng cách |
| Empty / loading / error state | Giao diện khi chưa có dữ liệu / đang tải / gặp lỗi |
| WCAG 2.2 AA | Mức tuân thủ tiêu chuẩn tiếp cận nội dung web của W3C thường được yêu cầu |
| Art direction | Định hướng hình ảnh tổng thể (phong cách, mood, bảng màu) — dùng cho game, landing page |
| HUD | Lớp thông tin luôn hiển thị trong màn chơi (điểm, máu, thời gian) |

## Appendix B. References

- W3C Web Content Accessibility Guidelines (WCAG) 2.2.
- shadcn/ui và Tailwind CSS (theming bằng CSS variables).
- FDVC-S06 System Design, FDVC-S04 BRD, FDVC-T07 Style Design template, FDVC-G03 Project Init; `references/style-presets.md` của skill `design-docs`.

## Changelog

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-11 | Thuan | Bản phát hành đầu tiên: chuẩn UI/UX & Style Design (thay STYLE), lõi 10 phần, chọn preset và phần mở rộng theo loại hệ thống (thêm fintech, game, loại chưa có preset), co giãn theo quy mô, duyệt và thay đổi, từ tài liệu tới code, thuật ngữ |
