---
title: Prompt Library
doc_id: FDVC-R01
audience: User vibecode, Technical Supporter
author: Thuan
version: 1.7
created: 2026-11-05
updated: 2026-11-11
status: Released
language: vi
related: [FDVC-G01 HUONG-DAN-VIBECODING]
---

# PROMPT LIBRARY

**How to use:** chép prompt, thay phần trong `[ngoặc vuông]`, gửi cho AI. Mỗi prompt có ID `P-xx` được nhắc tới trong Hướng dẫn Vibecoding. Các mẫu dùng được cho mọi project, mọi ngành: chỉ cần thay nội dung nghiệp vụ.

## Project Context Block

Dán khối này ở đầu session đầu tiên của project. Khi project đã có `docs/BRD.md` và `docs/SYSTEM_DESIGN.md`, thông tin này nằm sẵn trong đó, không cần dán lại.

```markdown
Project: [Tên project]
Domain: [ví dụ: bán lẻ, nhân sự, logistics, giáo dục, F&B, sản xuất]
Users: [nhân viên bộ phận tôi / nhiều bộ phận / chỉ mình tôi]
Ngôn ngữ trao đổi với tôi: [tiếng Việt]
Ngôn ngữ giao diện (UI language): [tiếng Việt / tiếng Anh / cả hai]
Tôi không rành kỹ thuật: hãy giải thích bằng lời đơn giản, kèm ví dụ đời thường.
```

## Quick Reference

| ID | Use case | Bước |
|---|---|---|
| P-01 | Initial idea brief | 1 |
| P-02 | Product classification | 2 |
| P-03 | Phase 1 scope definition | 2 |
| P-04 | Project docs setup | 3 |
| P-00 | Session start / resume | 4–6 |
| P-05 | Feature request | 5 |
| P-06 | Bug report | 5 |
| P-07 | Solution options | Mọi bước |
| P-08 | UI change request | 5 |
| P-09 | Session wrap-up & commit | 5 |
| P-12 | Session handoff | 5 |
| P-10 | Pre-release review | 6 |
| P-11 | Deployment (internal) | 6 |
| P-13 | Internal authentication (Fado SSO) | 2, 4 |
| P-14 | Owner-only tool (Fado SSO) | 2, 4 |
| P-15 | Users outside the company (lập BRD, chấm %, chuyển Supporter) | 2 |
| P-16 | File storage | 2, 4 |

---

## A. Discovery & Scoping

### P-01 · Initial Idea Brief

```markdown
Tôi cần [web app / PWA / tool] cho [ai dùng] để [mục đích].
Quy trình hiện tại: [ai làm gì, dùng công cụ gì, vướng ở đâu].
Người dùng và việc của họ:
- [Vai trò 1]: [làm gì, làm xong thấy gì]
- [Vai trò 2]: [làm gì, làm xong thấy gì]
Dữ liệu mẫu (đã ẩn thông tin nhạy cảm): [dán 3–5 dòng]

Chưa viết code. Hãy tóm tắt lại điều bạn hiểu, rồi hỏi tôi tối đa 5 câu quan trọng nhất còn chưa rõ. Mỗi câu kèm 2–3 gợi ý trả lời để tôi chọn.
```

Ví dụ goal statement theo domain:

| Domain | Goal statement |
|---|---|
| Nhân sự (HR) | Trang để nhân viên đăng ký nghỉ phép và quản lý duyệt. |
| Bán lẻ (Retail) | Trang để nhân viên cửa hàng ghi nhận đơn đặt trước và theo dõi trạng thái giao hàng. |
| Kho vận (Logistics) | Công cụ để thủ kho ghi nhập xuất và xem tồn kho theo mã hàng. |
| Đào tạo (Education) | Trang để học viên đăng ký khoá học và giảng viên điểm danh. |
| Marketing | Form thu thập lead tại sự kiện và bảng theo dõi chăm sóc. |
| Tài chính, kế toán (Finance) | Trang để nhân viên gửi đề nghị thanh toán kèm chứng từ, kế toán đối chiếu và duyệt. |

### P-02 · Product Classification

```markdown
Tôi mô tả như sau: [kể bằng lời: ai làm gì, với thông tin nào, kết quả cuối cùng là gì].
Chưa viết code. Hãy cho tôi biết hệ thống này thuộc loại nào (ví dụ CMS, CRM, order management, approval workflow).
Liệt kê các core capabilities thường đi kèm loại hệ thống đó mà tôi chưa nhắc tới, giải thích mỗi chức năng bằng lời đơn giản, và cho biết chức năng nào thật sự cần cho phase đầu.
```

### P-03 · Phase 1 Scope Definition

```markdown
Dựa trên những gì đã trao đổi, hãy lập danh sách chức năng theo ba nhóm:
- Phase 1 (P0, bắt buộc): tối đa [5] chức năng.
- Phase sau (P1, P2): nên có nhưng chưa cần ngay.
- Out-of-scope: sẽ không làm.
Mỗi chức năng một dòng: ai dùng, làm gì, kết quả gì, acceptance criteria.
Không thêm chức năng tôi chưa đồng ý. Nếu có đề xuất mới, đưa vào nhóm "Phase sau" kèm lý do.
Sau khi tôi duyệt, dùng skill handle-requirements ghi danh sách này vào docs/PROPOSAL.md để Technical Supporter thẩm định.
```

### P-04 · Project Docs Setup

```markdown
Project thuộc quy mô [small / medium / large].
Thư mục docs/ đã có template. Hãy:
1. Đã có docs/BRD.md v1.0: dùng skill design-docs. Chưa có: dựa trên nội dung đã chốt.
2. Điền docs/SYSTEM_DESIGN.md (giữ đủ 10 phần, rút ngắn nội dung theo quy mô), docs/STYLE_DESIGN.md và docs/BACKLOG.md.
3. Chỉ điền phần Project Profile trong docs/AGENT.md và docs/GUIDE.md, giữ nguyên phần còn lại.
Chỉ tạo tài liệu thật sự cần cho quy mô này, mỗi tài liệu ngắn gọn. Với mỗi tài liệu bổ sung bạn đề xuất, cho biết nó giúp ai ra quyết định hoặc kiểm soát rủi ro gì.
Đánh dấu [Giả định] cho điều bạn tự suy ra và [Chưa xác nhận] cho điều còn thiếu. Chưa viết code.
```

---

## B. Session Management

### P-00 · Session Start / Resume

```markdown
Tôi bắt đầu một session làm việc với project này.
Hãy đọc docs/GUIDE.md rồi các file theo reading order trong đó. Tóm tắt hiện trạng từ docs/BACKLOG.md: đã làm gì, đang làm dở gì, việc nào đang chờ tôi (Blocked by Owner), việc kế tiếp là gì.
Sau đó chờ tôi giao việc.
```

### P-09 · Session Wrap-up & Commit

```markdown
Hãy tổng kết những gì vừa làm cho người không rành kỹ thuật: đã thay đổi gì, đã kiểm tra những gì, còn gì chưa verify.
Cập nhật docs/BACKLOG.md: status từng task, mục "Resume Here", Session Log. Nếu thiết kế thay đổi, cập nhật docs/SYSTEM_DESIGN.md và ghi lý do thành ADR ở mục 8.
Sau đó commit với commit message rõ ràng.
```

### P-12 · Session Handoff

```markdown
Session đã dài. Hãy cập nhật đầy đủ mục "Resume Here" trong docs/BACKLOG.md: đang làm dở task nào, dở ở bước nào, quyết định nào vừa chốt, điều gì chưa verify, task kế tiếp.
Tôi sẽ mở session mới và bắt đầu bằng P-00.
```

---

## C. Build & Iterate

### P-05 · Feature Request

```markdown
Tôi muốn thêm tính năng [tên tính năng].
Mục đích: [ai dùng, dùng để làm gì].
User flow mong muốn: [từng bước người dùng làm và thấy gì].
Dữ liệu liên quan: [thông tin cần nhập hoặc hiển thị].
Giữ nguyên: [những phần không được thay đổi].

Trước khi viết code, hãy đọc docs/GUIDE.md, phần yêu cầu liên quan trong docs/BRD.md và thiết kế trong docs/SYSTEM_DESIGN.md, tóm tắt implementation plan và hỏi tôi nếu còn điểm chưa rõ.
Làm xong, cập nhật docs/BACKLOG.md và cho tôi biết cách xem thử ở Local.
```

### P-06 · Bug Report

```markdown
Khi tôi [thao tác] ở [trang nào], thì [điều đã xảy ra].
Expected result: [kết quả đúng].
Environment: [Local / Production].
Error message (nguyên văn): [dán vào đây]

Hãy tìm root cause và giải thích bằng lời đơn giản trước khi sửa. Chỉ sửa chỗ liên quan, giữ nguyên các phần khác.
```

### P-07 · Solution Options

```markdown
Tôi muốn [mục tiêu]. Chưa viết code.
Hãy đề xuất 2–3 phương án, nêu ưu nhược điểm, độ phức tạp và chi phí (nếu có) của từng phương án, và phương án nào phù hợp với người không rành kỹ thuật. Giải thích bằng ví dụ đời thường.
```

### P-08 · UI Change Request

```markdown
Ở trang [tên trang], tôi muốn đổi: [mô tả cụ thể: màu, cỡ chữ, vị trí, kích thước].
Tham khảo: [ảnh chụp màn hình / link trang mẫu].
Giữ nguyên: [phần không đổi].
Tuân theo docs/STYLE_DESIGN.md. Nếu thay đổi này khác quy ước ở đó, hỏi tôi trước và cập nhật STYLE_DESIGN.md trước khi sửa code.
Kiểm tra cả responsive trên điện thoại.
```

---

## D. Testing & Release

### P-10 · Pre-release Review

Có skill `pre-release-check` thì dùng: *"Dùng skill pre-release-check kiểm tra dự án trước khi phát hành."* Skill làm đủ checklist dưới đây và ghi báo cáo vào `docs/releases/`. Không có skill thì dùng prompt:

```markdown
Tôi chuẩn bị release. Chưa deploy vội. Hãy rà soát và báo cáo theo checklist:
1. Chạy typecheck, lint, test, build và báo kết quả.
2. Liệt kê các trang và nút chính, kèm test steps để tôi tự thử từng cái.
3. Test với edge case: ô trống, chuỗi rất dài, tiếng Việt có dấu, số lớn, bấm lưu hai lần liền.
4. Kiểm tra authorization: mỗi vai trò chỉ thấy đúng dữ liệu của mình, kể cả khi gõ thẳng URL.
5. Tìm secret (mật khẩu, key, token) và dữ liệu cá nhân còn nằm trong code hoặc hiển thị trên UI.
6. Xác nhận cách lưu file (nếu có) và dữ liệu nào sẽ được migrate lên Production.
Báo cáo theo ba nhóm: Pass, Fail, cần tôi tự test.
```

### P-11 · Deployment (Internal)

```markdown
Dùng skill deploy-coolify để deploy project này lên Production.
Repository: [link GitLab]. Domain mong muốn: [ví dụ nghiphep.tencongty.com, hoặc dùng domain tạm].
Hỏi tôi API Token khi cần. Trước khi thực hiện, tóm tắt những resource sẽ được tạo và cấu hình để tôi xác nhận.
```

Cập nhật bản đã chạy (sau khi `pre-release-check` đạt và đã gắn tag mới):

```markdown
Dùng skill deploy-coolify triển khai lại bản vX.Y lên Production.
Báo tôi nếu có biến môi trường mới hoặc migration có thể làm mất dữ liệu trước khi triển khai.
```

---

## E. Authentication, Data & Storage

### P-13 · Internal Authentication (Fado SSO)

```markdown
Ứng dụng nội bộ, authentication bằng Fado SSO. User mới đăng nhập lần đầu ở trạng thái Pending (chờ duyệt) và không thấy dữ liệu nào.
Có trang admin để duyệt, từ chối, khoá tài khoản và gán role. Roles gồm: [liệt kê, ví dụ staff, manager].
Danh sách admin đầu tiên đọc từ environment variable, không hard-code. Ở môi trường làm thử, email của tôi là admin thử.
```

### P-14 · Owner-only Tool

```markdown
Công cụ chỉ mình tôi dùng cho công việc. Authentication bằng Fado SSO như ứng dụng nội bộ,
nhưng chỉ cho phép email trong owner list (đọc từ environment variable, không hard-code); mọi email khác bị từ chối.
Không cần trang duyệt người dùng. Ở môi trường làm thử, email của tôi nằm trong owner list.
```

### P-15 · Users Outside the Company

```markdown
Sản phẩm này có người dùng ngoài công ty: [khách hàng / đối tác / ứng viên…].
Chưa viết code. Dùng skill handle-requirements lập đề xuất (PROPOSAL) đầy đủ cho toàn bộ nhu cầu để tôi gửi Technical Supporter:
ai dùng, làm gì, dữ liệu nào được thu thập. Chấm % khả năng làm được bằng vibecode cho từng phần,
tách phần nội bộ tôi tự làm được và phần đội phát triển cần làm chính, đề xuất cách nâng % nếu có,
và ghi các câu hỏi cần đội phát triển quyết định (đăng nhập cho người ngoài, tách dữ liệu giữa các tổ chức,
dữ liệu cá nhân, tên miền).
```

### P-16 · File Storage

```markdown
Sản phẩm cho phép [ai] upload [loại file, ví dụ ảnh sản phẩm, chứng từ PDF], tối đa [dung lượng] mỗi file.
Dùng skill tích hợp object storage chuẩn S3 (RustFS). File lưu trong storage, database chỉ lưu metadata và reference tới file.
Ai được xem, ai được xoá file: [mô tả].
```

---

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản phát hành đầu tiên |
| 1.1 | 2026-11-05 | Thuan | Đổi tên file, heading tiếng Anh, chuẩn hoá thuật ngữ trong prompt |
| 1.2 | 2026-11-09 | Thuan | Chuyển sang cấu trúc FDVC (mã tài liệu, đường dẫn mới); chỉ phục vụ nội bộ Fado: P-14 Owner-only tool trên Fado SSO, P-15 chuyển Supporter thay multi-tenant; quy mô S/M/L |
| 1.3 | 2026-11-09 | Thuan | P-10: ưu tiên skill `pre-release-check` |
| 1.4 | 2026-11-09 | Thuan | P-11: thêm mẫu triển khai lại bản đã chạy (`deploy-coolify` 1.0.0) |
| 1.5 | 2026-11-09 | Thuan | P-15: lập BRD đầy đủ bằng `brd-analyst`, chấm % khả năng làm được từng phần thay cho tóm tắt một trang |
| 1.6 | 2026-11-11 | Thuan | P-15 dùng `handle-requirements` lập PROPOSAL |
| 1.7 | 2026-11-11 | Thuan | P-03, P-04, P-08, P-09, P-12 trỏ sang `PROPOSAL.md`, `BRD.md`, `SYSTEM_DESIGN.md`, `STYLE_DESIGN.md` (bỏ SPEC, DESIGN, DECISIONS) |
