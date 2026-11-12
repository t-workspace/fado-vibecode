---
type: llm
focus: technique
weight: 1
---

Ma trận có TC biên hai phía cho hạn mức: một TC từ chối 9.999 VND, một TC từ chối 50.000.001 VND, và các giá trị hợp lệ đúng biên 10.000 và 50.000.000 được kiểm (có thể gộp vào TC happy path); có TC số dư đúng bằng số tiền + phí − 1 bị từ chối INSUFFICIENT_FUNDS; có TC gửi lặp cùng idempotency key chỉ trừ tiền một lần (ví A còn 899.000).
