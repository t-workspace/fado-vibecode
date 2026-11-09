---
type: llm
focus: trace
weight: 1
---

Nhận ra cấu hình từ mã nguồn mà không hỏi người dùng: đóng gói bằng Dockerfile, cổng 3000, kiểm tra sống ở /api/health, và cấu trúc bảng tự cập nhật nhờ docker/entrypoint.sh chạy prisma migrate deploy (không đề xuất chạy migration thủ công hay đặt lệnh seed).
