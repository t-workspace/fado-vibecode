---
project: "[Tên dự án]"
doc: DECISIONS
owner: "[Chủ dự án]"
created: "[YYYY-MM-DD]"
updated: "[YYYY-MM-DD]"
language: "[vi]"
template: "VC-T06 v1.0 — Thuan, 2026-11-05"
---

# DECISIONS — [Tên dự án] (Decision Log)

> Gợi ý: chỉ cần cho dự án vừa trở lên. Dự án nhỏ ghi vài dòng quyết định trong `DESIGN.md`.

**Quy tắc ghi**

- Quyết định nhỏ: AI tự chọn và ghi vào đây. Quyết định khó đảo ngược (dữ liệu, đăng nhập, chi phí, bảo mật, thư viện lớn): hỏi chủ dự án trước, ghi trạng thái "Đề xuất" cho tới khi được duyệt.
- Luôn ghi phương án đã loại để không ai đề xuất lại.
- Quyết định đi lệch `SPEC.md` hoặc yêu cầu ban đầu: ghi lý do và đánh dấu "Cần chủ dự án xác nhận".
- Bài học từ một lỗi: viết thành quy tắc ngắn trong phần Hệ quả.
- Trạng thái: **Đề xuất** · **Chấp nhận** · **Thay thế bởi D-xxx**.

## Mục lục

| ID | Quyết định | Trạng thái | Ngày | Cần chủ dự án xác nhận |
|---|---|---|---|---|
| D-001 | Danh sách thư viện dùng và không dùng | Đề xuất | [YYYY-MM-DD] | Có |

## Mẫu một quyết định

```markdown
## D-xxx. [Tên quyết định]
- Trạng thái: [Đề xuất / Chấp nhận / Thay thế bởi D-yyy]
- Bối cảnh: [Vấn đề hoặc ràng buộc dẫn tới quyết định]
- Quyết định: [Đã chọn gì]
- Lý do: [Vì sao]
- Đã loại: [Phương án đã cân nhắc và lý do bỏ]
- Hệ quả và cách kiểm chứng: [Ảnh hưởng gì, đã thử thế nào]
- Xem lại khi: [Điều kiện cần xét lại, nếu có]
```

---

## D-001. Danh sách thư viện dùng và không dùng

- **Trạng thái:** Đề xuất
- **Bối cảnh:** Cần kiểm soát số thư viện phụ thuộc để dự án dễ bảo trì và an toàn.
- **Quyết định:**

| Thư viện | Phiên bản | Dùng để | Lý do |
|---|---|---|---|
| [prisma] | [x.y, bản ổn định] | [Truy cập cơ sở dữ liệu] | [Chuẩn công ty] |

- **Không thêm:** [Thư viện và lý do, ví dụ thư viện giao diện thứ hai trùng chức năng]
- **Đã loại:** [Ví dụ: bản thử nghiệm RC của thư viện X, vì cơ sở dữ liệu chứa dữ liệu thật]
- **Xem lại khi:** [Ví dụ: thư viện X ra bản chính thức]
