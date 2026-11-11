# Documentation Levels

Theo FDVC-D04 §3 và FDVC-T00 §2. Mục tiêu là đúng độ chi tiết: đủ để AI làm đúng và người duyệt kiểm tra được, không dài hơn thế.

## Personal

Dự án một người dùng cho chính mình, thường BRD Lite.

| File | Giữ | Bỏ |
|---|---|---|
| `SPEC.md` | §1, 3, 4, 6, 12, Appendix A | §2, 5, 7–11 (giữ heading, ghi "Không áp dụng — dự án cá nhân"). Nếu BRD có BR-xx thì giữ §7 |
| `DESIGN.md` | §2, 6, 11 | Các mục còn lại ghi "Không áp dụng" |
| `BACKLOG.md` | Format Lite | Toàn bộ format Full |
| `DECISIONS.md` | Không tạo | |
| `GUIDE.md`, `AGENT.md` | Như mọi mức | |

## Internal small-to-medium

Mức thường gặp nhất. Quy mô S và M nội bộ.

- **S:** viết Full nhưng mỗi mục vài dòng. SPEC thường 1–2 trang, DESIGN 1–2 trang, BACKLOG 1–2 epic sau M0. Không tạo `DECISIONS.md`; ghi ba quyết định nền tảng trong DESIGN §1.
- **M:** viết Full. Có `DECISIONS.md` với các ADR khởi đầu (mapping §2.2). BACKLOG chia 3–5 epic sau M0.

## External or large-scale

Dự án cho khách bên ngoài, hoặc quy mô L.

- Viết Full mọi file. Với L, SPEC §6 và DESIGN §5 chia theo module giống BRD 2.3.1 (BRD cũ: 4.1).
- Chỉ đặc tả chi tiết Phase 1. Phase sau chỉ ghi epic ở BACKLOG §4–5 và dòng Future phases ở SPEC §4.
- DESIGN frontmatter `status: Draft`, `reviewer` = Technical Supporter; GUIDE ghi DESIGN "Chờ Supporter approve".
- External: mọi phần đăng nhập, cơ sở dữ liệu Production, hosting ghi "Chờ Technical Supporter chốt (FDVC-D05)", không đề xuất giải pháp cụ thể. Thêm dòng vào BACKLOG §2.
- DESIGN §10 Security không được để trống: liệt kê dữ liệu nhạy cảm từ BRD NFR Security ở 4.1 (BRD cũ: 6.2) và yêu cầu pháp lý nếu BRD nêu (ví dụ Nghị định 13/2023/NĐ-CP).
