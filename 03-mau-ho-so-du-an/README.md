---
title: Bộ mẫu hồ sơ dự án
doc_id: VC-T00
audience: User vibecode, Technical Supporter, AI
author: Thuan
version: 1.0
created: 2026-11-05
updated: 2026-11-05
status: Ban hành
language: vi
related: [VC-S02 Chuẩn bộ tài liệu dự án, VC-U02 P-04]
---

# BỘ MẪU HỒ SƠ DỰ ÁN

Bộ mẫu thư mục `docs/` dùng chung cho mọi dự án vibecode, mọi ngành nghề. AI đọc hồ sơ này ở đầu mỗi phiên làm việc để không hỏi lại từ đầu và không làm sai hướng.

## 1. Cách dùng

1. **Chép** thư mục `docs/` vào thư mục gốc của dự án.
2. **Điền khối metadata** đầu mỗi file (`project`, `owner`, `created`…) và mục "Thông tin dự án" trong `AGENT.md`.
3. **Nhờ AI điền nội dung** bằng prompt **P-04**. AI tự lược bỏ phần không cần theo quy mô.
4. **Mỗi phiên làm việc** bắt đầu bằng prompt **P-00**: AI đọc `GUIDE.md` rồi đọc tiếp theo thứ tự trong đó.

Các dòng bắt đầu bằng `> Gợi ý:` là hướng dẫn điền, xoá đi khi đã điền xong.

## 2. Danh mục và mức bắt buộc

| File | Mã mẫu | Hỗ trợ cá nhân | Nội bộ nhỏ đến vừa | External hoặc lớn |
|---|---|---|---|---|
| `AGENT.md` | VC-T01 | Bắt buộc | Bắt buộc | Bắt buộc |
| `GUIDE.md` | VC-T02 | Bắt buộc | Bắt buộc | Bắt buộc |
| `SPEC.md` | VC-T03 | Bản ngắn (mục 1, 3, 4, 6) | Đủ các mục | Đủ các mục, đối tác ký xác nhận |
| `DESIGN.md` | VC-T04 | Bản ngắn (mục 2, 6, 11) | Đủ các mục | Đủ các mục, Supporter duyệt |
| `BACKLOG.md` | VC-T05 | Bản ngắn | Bản đầy đủ | Bản đầy đủ |
| `DECISIONS.md` | VC-T06 | Không cần | Khi có nhiều phiên | Bắt buộc |

## 3. Dùng cho nhiều dự án, nhiều ngôn ngữ, nhiều ngành

- **Nhiều dự án:** mỗi dự án có `docs/` riêng. Trường `template` trong metadata ghi phiên bản mẫu đã dùng, để biết dự án nào cần nâng cấp khi bộ mẫu đổi.
- **Nhiều ngôn ngữ:** trường `language` quy định ngôn ngữ viết hồ sơ và ngôn ngữ AI trao đổi với chủ dự án; `ui_languages` trong `SPEC.md` quy định ngôn ngữ giao diện. Tiêu đề mục có kèm tên tiếng Anh nên đội đa ngôn ngữ và AI dùng chung một cấu trúc; khi viết hồ sơ bằng tiếng Anh, giữ nguyên số mục và mã định danh.
- **Nhiều ngành:** phần khác biệt theo ngành nằm gọn ở `SPEC.md` mục 7 (quy tắc nghiệp vụ) và mục 9 (thuật ngữ nghiệp vụ). Các mục còn lại giữ nguyên cấu trúc.

## 4. Mã định danh dùng chung

| Mã | Ý nghĩa | Nằm ở |
|---|---|---|
| `UC-xx` | Tình huống sử dụng | `SPEC.md` mục 5 |
| `F-xx` | Chức năng | `SPEC.md` mục 6 |
| `BR-xx` | Quy tắc nghiệp vụ | `SPEC.md` mục 7 |
| `Mx-yy` | Task `yy` thuộc mốc `Mx` | `BACKLOG.md` |
| `O-xx` | Việc chờ chủ dự án | `BACKLOG.md` mục 2 |
| `Q-xx` | Câu hỏi mở | `SPEC.md` mục 12, `BACKLOG.md` mục 9 |
| `D-xxx` | Quyết định | `DECISIONS.md` |

Mã giúp dẫn chiếu chéo: task `M2-03` thực hiện chức năng `F-04`, tuân theo quy tắc `BR-02`, theo quyết định `D-007`.

| Phiên bản | Ngày | Tác giả | Thay đổi |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản ban hành đầu tiên |
