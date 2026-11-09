# Deployment Record Template

Ghi vào `docs/releases/DEPLOYMENT.md` của dự án. Một file cho cả vòng đời: phần 1–3 cập nhật tại chỗ, phần 4 thêm dòng mỗi lần triển khai. **Không chứa giá trị bí mật**: chỉ tên, uuid, tên biến. File này lên git để lần triển khai sau (hoặc người tiếp quản) không phải dò lại.

```markdown
---
title: Deployment — <tên dự án>
project: <tên-dự-án>
environment: production
updated: <YYYY-MM-DD>
managed_by: deploy-coolify 1.0.0
---

# Triển khai — <tên dự án>

## 1. Bản đang chạy

| | |
|---|---|
| Địa chỉ | https://<tên-miền> |
| Phiên bản | vX.Y (commit `<hash ngắn>`) |
| Ngày triển khai | <YYYY-MM-DD> |
| Báo cáo rà soát | docs/releases/PRE-RELEASE-<YYYY-MM-DD>.md (<kết luận>) |
| Người quản trị đầu tiên | <email> (biến `ADMIN_EMAILS`) |

## 2. Tài nguyên trên Coolify (https://deploy.fadoai.com)

| Tài nguyên | Tên | UUID |
|---|---|---|
| Server | <tên> | <uuid> |
| Project / Environment | <tên-dự-án> / production | <uuid> |
| Application | <tên-dự-án> | <uuid> |
| PostgreSQL | <tên-dự-án>-db (chỉ nội bộ) | <uuid> |
| Deploy key | <tên-dự-án>-deploy-key | <uuid> |
| RustFS / bucket | <tên hoặc "dùng chung: bucket <tên>"> / "Không dùng" | <uuid hoặc —> |

Repo: `<git@host:nhóm/repo.git>`, nhánh `<main>`. Build pack `dockerfile`, cổng `3000`, health `/api/health`. Migration chạy trong `docker/entrypoint.sh` (`prisma migrate deploy`). Không bật tự triển khai khi có commit mới.

**Biến môi trường** (chỉ tên): `DATABASE_URL`, `OIDC_ISSUER`, `OIDC_CLIENT_ID`, `OIDC_CLIENT_SECRET`, `OIDC_REDIRECT_URI`, `OIDC_POST_LOGOUT_REDIRECT_URI`, `SESSION_SECRET`, `ADMIN_EMAILS`, <…>.

Fado SSO client bản thật: `<client id — không phải bí mật>`, redirect `https://<tên-miền>/api/auth/callback`.

## 3. Go-live checklist (FDVC-D06 §7)

| Mục | Trạng thái | Ghi chú |
|---|---|---|
| Migration chạy thành công ở Production | <Đạt / Chưa> | <dòng log> |
| `DATABASE_URL` trỏ vào PostgreSQL trên Coolify | | |
| Biến môi trường đủ, không còn giá trị bản thử; `.env` không có trong repo | | |
| RustFS đã cấu hình, đã thử tải lên / tải xuống | <Đạt / Không áp dụng> | |
| Fado SSO callback đăng ký cho tên miền thật; `ADMIN_EMAILS` do đội deploy đặt; không mang bảng user từ bản thử | | |
| Đối chiếu số dòng (nếu có mang dữ liệu) | <Đạt / Không áp dụng> | |
| HTTPS hoạt động | | |
| Sao lưu tự động đã bật và đã thử khôi phục một lần | <Đạt / Chờ TS> | |

## 4. Lịch sử triển khai

| Ngày | Phiên bản | Commit | Loại | Migration mới | Kết quả | Người yêu cầu |
|---|---|---|---|---|---|---|
| <YYYY-MM-DD> | vX.Y | `<hash>` | Lần đầu / Cập nhật / Quay về | <tên migration hoặc "Không"> | <Chạy tốt / Lỗi → đã quay về vX.Y> | <tên> |
```

Dòng thêm vào Session Log của `docs/BACKLOG.md`:

```markdown
| <YYYY-MM-DD> | Triển khai vX.Y lên https://<tên-miền> (commit `<hash>`), xem docs/releases/DEPLOYMENT.md |
```

Theo đúng số cột của bảng Session Log trong `BACKLOG.md` của dự án; bảng có cột khác thì điền tương ứng.
