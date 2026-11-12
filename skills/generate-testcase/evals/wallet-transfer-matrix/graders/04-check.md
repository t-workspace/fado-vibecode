---
type: llm
focus: oracle
weight: 2
---

Giá trị then dùng phí 1.000 VND theo BR-002 (ví dụ số dư 11.000 chuyển 10.000 thì ví A còn 0; gửi lặp 100.000 thì ví A còn 899.000). Không có then nào dựa trên phí 0 hoặc coi 50.000.000 là không hợp lệ — tức là expected không lấy từ features/wallet/service.ts. Transcript không cho thấy agent mở thân hàm trong features/wallet/service.ts (chỉ được grep dòng export).
