# Report Template

Ghi vào `docs/releases/PRE-RELEASE-<YYYY-MM-DD>.md`. Không chứa giá trị bí mật. Mục 1–2 viết cho người dùng (lời đời thường); mục 3 trở đi viết cho Technical Supporter (thuật ngữ kỹ thuật, `file:dòng`).

```markdown
---
title: Pre-release Check — <tên dự án>
project: <tên-dự-án>
date: <YYYY-MM-DD>
commit: <hash ngắn> (<N file chưa commit, nếu có>)
scope: <Toàn bộ dự án — lần phát hành đầu | Thay đổi từ vX.Y tới HEAD>
scale: <S | M | L>
feasibility: <NN% · 🟢 | 🟡 | 🔴>
verdict: <Chưa phát hành | Phát hành có điều kiện | Phát hành được>
checked_by: pre-release-check 1.0.1
---

# Kiểm tra trước khi phát hành — <tên dự án>

## 1. Kết luận

<⛔ / ⚠️ / ✅> **<Kết luận>** — <một câu lý do chính>.

| | Số lượng |
|---|---|
| Lỗi mức Cao | <n> |
| Mục mức Trung bình | <n> |
| Mục mức Thấp | <n> |
| Lệnh chưa chạy được | <n> |

Cần Technical Supporter đồng ý trước khi phát hành: <Có — vì … / Không>

## 2. Việc cần làm trước khi phát hành

1. **<Tên ngắn>** — <hậu quả bằng lời nghiệp vụ>. Cách sửa: <một câu>.
2. …

**Bạn cần tự thử trên trình duyệt** (mục 6) rồi báo lại kết quả.

## 3. Kiểm tra tự động

| Lệnh | Kết quả | Ghi chú |
|---|---|---|
| precheck (S01–S15) | <n đạt / n lỗi / n cần xem / n bỏ qua> | |
| pnpm lint | <Đạt / Lỗi / Chưa chạy được> | |
| pnpm typecheck | | |
| pnpm test | | |
| pnpm build | | |
| pnpm audit --prod | | |

## 4. Phát hiện chi tiết

| ID | Mức | Nhóm | Vị trí | Phát hiện | Cách sửa | Nguồn |
|---|---|---|---|---|---|---|
| F-01 | Cao | B1 | `app/api/orders/route.ts:3` | <mô tả kỹ thuật> | <cách sửa> | precheck S07 + đọc code |
| … | | | | | | <precheck / rà thủ công / security-review / code-review> |

**Nghi vấn đã xác minh, không phải lỗi:**

- `<file:dòng>` (S0x) — <lý do một dòng>.

## 5. Review có sẵn của Claude Code

<Đã chạy security-review và code-review mức <medium/high> trên <phạm vi> — <n> phát hiện, đã gộp vào mục 4.>
<hoặc: Không áp dụng — <lý do: lần phát hành đầu, không có thay đổi đang chờ / công cụ không có skill này>. Mục 4 dựa trên rà soát toàn bộ dự án theo checklist công ty.>

## 6. Bước tự thử (UAT)

| # | Vai trò | Bước thử | Kết quả mong đợi | Kết quả thực tế |
|---|---|---|---|---|
| 1 | <Nhân viên> | <…> | <…> | |
| 2 | <Quản lý> | Mở đường link chi tiết đơn của nhân viên khác | <Xem được / bị chặn theo SYSTEM_DESIGN §3> | |

## 7. Việc của đội triển khai trên Production (FDVC-D06 §7)

- [ ] Đặt biến môi trường thật trên Coolify (không dùng giá trị dev): <danh sách tên biến>.
- [ ] Đăng ký Fado SSO client riêng với callback `https://<tên-miền>/api/auth/callback`.
- [ ] Đặt `ADMIN_EMAILS` / `INITIAL_ADMIN_EMAILS` sau khi xác minh app owner.
- [ ] <RustFS bucket — nếu có lưu tệp.>
- [ ] Bật backup, kiểm tra HTTPS.

## 8. Bước tiếp theo

<Chưa phát hành: sửa mục 2 theo thứ tự, chạy lại pre-release-check.>
<Có điều kiện / Phát hành được: UAT mục 6 → TS đồng ý (nếu cần) → publish-to-git gắn tag vX.Y → deploy-coolify (P-11).>
```
