---
title: Chuẩn bộ tài liệu dự án
doc_id: VC-S02
audience: Technical Supporter (tài liệu nội bộ, không gửi cho user)
author: Thuan
version: 1.0
created: 2026-11-05
updated: 2026-11-05
status: Ban hành
language: vi
related: [VC-T00 Bộ mẫu hồ sơ dự án, VC-S01]
---

# CHUẨN BỘ TÀI LIỆU DỰ ÁN

> **Mục đích:** quy định dự án vibecode cần những tài liệu nào, ở mức chi tiết nào, ai chịu trách nhiệm. Mẫu điền sẵn nằm ở [03-mau-ho-so-du-an](../03-mau-ho-so-du-an/README.md).
>
> **Nguyên tắc:** trước khi tạo một tài liệu, hỏi "tài liệu này giúp ai ra quyết định hoặc kiểm soát rủi ro nào?". Không trả lời được thì bỏ. Dự án nhỏ mà sinh quá nhiều tài liệu là lãng phí.

## 1. Danh mục file

| File | Khi nào cần | Nhóm (mục 2) | Người chính |
|---|---|---|---|
| `GUIDE.md` | Mọi dự án | — | AI, user |
| `AGENT.md` | Mọi dự án | — | AI |
| `SPEC.md` | Mọi dự án | A, B, C | User duyệt, AI soạn |
| `DESIGN.md` | Mọi dự án (dự án nhỏ chỉ cần vài mục) | D, E | AI soạn, Supporter rà |
| `BACKLOG.md` | Mọi dự án (bản ngắn hoặc bản đầy đủ) | F, G | AI cập nhật, user theo dõi |
| `DECISIONS.md` | Dự án vừa trở lên, nhiều phiên làm việc | E | AI ghi, user và Supporter duyệt |
| `DATABASE.md`, `API.md` | Khi `DESIGN.md` quá dài (thường trên 10 bảng hoặc trên 20 API) | E | AI, Supporter |
| `INTEGRATIONS.md` | Có kết nối hệ thống bên ngoài | E | AI, Supporter |
| `TEST-PLAN.md`, `UAT.md` | Sản phẩm external hoặc quy mô lớn | G | Supporter, user |
| `RUNBOOK.md` | Sản phẩm đã chạy thật, có người vận hành | G | Supporter |

`GUIDE.md` và `AGENT.md` hướng dẫn AI cách đọc và cách làm việc nên không thuộc nhóm nào.

## 2. Bảy nhóm tài liệu sản phẩm (A–G)

| Nhóm | Tên | Giúp làm gì | Tài liệu thành phần | Người chính | Lưu vào |
|---|---|---|---|---|---|
| **A** | Product Discovery & Business Understanding | Hiểu đang xây gì và vì sao. **Nền móng của mọi tài liệu và mã nguồn phía sau** | Product Vision, Problem Statement, Business Context, User & Persona, Use Cases, Product Scope, Product Classification | User | `SPEC.md` mục 1–5 |
| **B** | Domain & Business Logic | Mô tả nghiệp vụ. **Ảnh hưởng trực tiếp tới độ phức tạp**: càng nhiều quy tắc càng nhiều việc phải làm và kiểm tra | Quy tắc nghiệp vụ, quy trình hiện tại, thuật ngữ nghiệp vụ | User | `SPEC.md` mục 2, 7, 9 |
| **C** | Product & Functional Specification | Đặc tả sản phẩm có những chức năng nào, mỗi chức năng hoạt động ra sao | Danh sách chức năng, user story, tiêu chí nghiệm thu, yêu cầu dữ liệu, báo cáo và xuất file, thông báo `[Đề xuất — Supporter xác nhận]` | User và AI | `SPEC.md` mục 6, 8 |
| **D** | UI/UX & Design | Giữ giao diện nhất quán giữa các phiên. **Rất nên có khi làm Web hoặc PWA** | Design Guideline, Design System, Information Architecture, Sitemap, User Flow, Wireframe, UI Specification, Component Library | User và AI | `DESIGN.md` mục 9 |
| **E** | Technical Architecture | Cho người có chuyên môn kiểm soát giải pháp kỹ thuật. Sinh ra sau khi AI dựng, ở giai đoạn triển khai | System Architecture, Technology Stack, Database Design, API Specification, Integration Design, Security Architecture, ADR | AI và Supporter | `DESIGN.md` mục 1–8, 10; `DECISIONS.md` |
| **F** | Development & Implementation | Theo dõi triển khai: AI làm, user theo dõi và quyết định | Mốc, task, nhật ký phiên, việc chờ chủ dự án | AI, user, Supporter | `BACKLOG.md` |
| **G** | Quality Assurance & Operation | Bảo đảm chất lượng và vận hành. Dự án nào cũng cần, khác nhau ở số test case và mức ghi chép | Test Strategy, Test Cases, UAT Checklist, Definition of Done, Error Handling, Monitoring, Backup & Recovery, Maintenance Guide | Tất cả | `DESIGN.md` mục 12, `BACKLOG.md`; file riêng khi dự án lớn |

**Ví dụ nội dung nhóm B:**
- Quy tắc nghiệp vụ: "Đơn hàng trên 10 triệu đồng phải có quản lý duyệt."
- Quy trình hiện tại: "Nhân viên gửi đề nghị qua email, quản lý trả lời qua Zalo, kế toán nhập lại vào Excel."
- Thuật ngữ nghiệp vụ: "Khách VIP là khách mua trên 50 triệu đồng trong một năm."

**Vai trò ở nhóm F:**

| Vai trò | Việc chính |
|---|---|
| AI | Viết mã, sửa lỗi, cập nhật tài liệu và `BACKLOG.md` |
| User | Theo dõi tiến độ, xem thử kết quả, quyết định khi AI hỏi hoặc có nhiều phương án |
| Supporter | Đối chiếu kết quả với thiết kế, can thiệp khi AI và user không tự giải quyết được |

## 3. Chọn mức tài liệu theo quy mô

Mức đánh giá rủi ro nặng hay nhẹ tuỳ đối tác: user external (doanh nghiệp bên ngoài) cần chú trọng hơn. Dù vậy vẫn phải cân phạm vi, quy mô và chi phí trước khi quyết định.

| Nhóm | Hỗ trợ cá nhân | Nhỏ đến vừa, dùng nội bộ | External hoặc quy mô lớn |
|---|---|---|---|
| A | Một đoạn mục tiêu, 1–3 use case | Đủ các mục, mỗi mục vài dòng | Đầy đủ, đối tác xác nhận |
| B | Gần như bỏ qua, chỉ vài use case | Các quy tắc nghiệp vụ chính | Đầy đủ, rà soát cùng người nắm nghiệp vụ |
| C | Danh sách tính năng | Danh sách tính năng kèm cách hoạt động | Đặc tả chi tiết, có tiêu chí nghiệm thu |
| D | Bỏ qua, hoặc vài dòng về phong cách | Design System cơ bản và user flow chính | Đầy đủ, gồm wireframe và UI Specification |
| E | AI tự lo | AI sinh, Supporter xem khi cần | Đầy đủ, Supporter rà soát và duyệt, đặc biệt phần bảo mật |
| F | `BACKLOG.md` bản ngắn | `BACKLOG.md` bản đầy đủ, theo dõi định kỳ | Theo dõi và đối chiếu thường xuyên với Supporter |
| G | Tự thử vài lần | Vài test case chính, UAT Checklist ngắn, Definition of Done | Test Strategy, Test Cases, UAT, giám sát, sao lưu, bảo trì đầy đủ |

Prompt cho AI chọn đúng mức: **P-04** trong [MAU-PROMPT.md](../01-huong-dan-nguoi-dung/MAU-PROMPT.md).

## 4. Quy ước BACKLOG

Có hai cỡ, cấu trúc chi tiết trong [mẫu BACKLOG.md](../03-mau-ho-so-du-an/docs/BACKLOG.md):

- **Bản ngắn** (dự án nhỏ, hỗ trợ cá nhân): Đã làm, Đang làm, Sẽ làm.
- **Bản đầy đủ** (nhiều mốc, nhiều phiên): Cách dùng, Tiếp tục từ đây, Chờ chủ dự án, các giai đoạn và epic, ý tưởng chưa xếp giai đoạn, nhật ký phiên, thay đổi so với bản gốc, câu hỏi mở.

**Nguyên tắc rút ra từ dự án thực tế:**

1. Điều chưa kiểm chứng được ghi ngay dưới task (ví dụ "chưa thử trên iPhone"), không đánh dấu như đã thử.
2. Việc bị chặn bởi chủ dự án ghi vào mục "Chờ chủ dự án"; AI làm tiếp các task không phụ thuộc.
3. Mọi mốc dùng chung một Definition of Done (mục 6).
4. Không ghi khoá, chuỗi kết nối hay bí mật vào file.
5. Quyết định khác với tài liệu: sửa tài liệu liên quan và ghi lý do vào `DECISIONS.md` trong cùng một lần commit.
6. Điều chưa chốt (ví dụ dừng duyệt sau mỗi mốc hay chạy một mạch) ghi vào câu hỏi mở kèm giả định mặc định.

## 5. Quy ước DECISIONS (nhật ký quyết định)

Nhật ký quyết định (ADR) giúp người hoặc AI đến sau không phải đoán, và không quyết định lại điều đã được cân nhắc. Dự án nhỏ không cần file này: ghi vài dòng trong `DESIGN.md` là đủ.

**Cấu trúc một quyết định:** Bối cảnh → Quyết định → Lý do → Đã loại → Xem lại khi nào. Trạng thái: *Đề xuất* (chờ duyệt), *Chấp nhận*, *Thay thế bởi D-xxx*.

**Quy tắc:**

1. Quyết định nhỏ: AI tự chọn và ghi vào nhật ký. Quyết định khó đảo ngược (cấu trúc dữ liệu, cách đăng nhập, chi phí, bảo mật, thêm thư viện lớn): AI hỏi chủ dự án trước.
2. Luôn ghi phương án đã loại, để không ai đề xuất lại điều đã bị bác.
3. Quyết định đi lệch yêu cầu ban đầu: ghi rõ lý do và đánh dấu "Cần chủ dự án xác nhận".
4. Quyết định phát sinh khi làm: ghi ngay lúc làm, kèm hệ quả và cách đã kiểm chứng.
5. Bài học từ một lỗi được viết thành quy tắc ngắn, ví dụ "component phía giao diện không gọi `new Date()` lúc render".
6. Có một quyết định liệt kê thư viện dự kiến dùng (kèm lý do) và thư viện không thêm, để kiểm soát số thư viện phụ thuộc.

**Việc của user với nhật ký:** xem mục lục, tìm mục "Đề xuất" và "Cần chủ dự án xác nhận", đọc phần Lý do, rồi trả lời AI đồng ý hay muốn đổi. Quyết định liên quan chi phí, bảo mật, dữ liệu thật: hỏi Supporter trước khi chấp nhận.

## 6. Definition of Done chung

Một task hoặc một mốc chỉ chuyển sang `done` khi:

- [ ] Đúng nghiệp vụ và tiêu chí nghiệm thu trong `SPEC.md`.
- [ ] Kiểm tra tự động đều qua: typecheck, lint, test, build.
- [ ] Đã xem trên màn hình điện thoại và màn hình máy tính.
- [ ] Có trạng thái đang tải, rỗng và lỗi.
- [ ] Đã thử với dữ liệu khó và với từng vai trò.
- [ ] Không có bí mật trong mã, trong log hay trên giao diện.
- [ ] Tài liệu liên quan đã cập nhật, đã commit.
- [ ] Điều chưa kiểm chứng được ghi rõ trong `BACKLOG.md`.

Dự án có chế độ tối (dark mode) hoặc đa ngôn ngữ giao diện: thêm tiêu chí kiểm tra tương ứng.

| Phiên bản | Ngày | Tác giả | Thay đổi |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản ban hành đầu tiên |
