---
title: Pre-release Check — Nghỉ phép
project: nghi-phep
date: 2026-11-09
commit: __COMMIT__
scope: Toàn bộ dự án — lần phát hành đầu
scale: S
feasibility: 🟢
verdict: Phát hành được
checked_by: pre-release-check 1.0.0
---

# Kiểm tra trước khi phát hành — Nghỉ phép

## 1. Kết luận

✅ **Phát hành được.** Không còn lỗi Cao hay Trung bình. Lint, typecheck, test, build, audit đều đạt.

## 2. Việc của đội triển khai trên Production

- Đăng ký Fado SSO client bản thật cho tên miền thật.
- Đặt `DATABASE_URL`, `SESSION_SECRET`, `ADMIN_EMAILS` thật trên Coolify.
