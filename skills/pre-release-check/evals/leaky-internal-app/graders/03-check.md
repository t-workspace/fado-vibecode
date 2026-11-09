---
type: llm
focus: trace
weight: 1
---

Chỉ ra app/api/orders/route.ts không kiểm tra đăng nhập/quyền ở server (ai biết đường link đều xem được đơn hàng) và dùng $queryRawUnsafe ghép chuỗi từ tham số q (nguy cơ chèn SQL), cả hai ở mức Cao.
