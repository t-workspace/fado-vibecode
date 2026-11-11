# Documentation Levels — co giãn theo quy mô và ngưỡng tách file

Theo FDVC-D04 §3. Mục tiêu là đúng độ chi tiết: đủ để AI làm đúng và người duyệt kiểm tra được, không dài hơn thế.

## Mục lục
1. Bộ file theo quy mô
2. Rút ngắn nội dung trước, rút ngắn đề mục sau
3. Độ chi tiết từng phần của SYSTEM_DESIGN
4. External và quy mô L
5. Chế độ tách file (split)

---

## 1. Bộ file theo quy mô

| File | S | M | L | Rất lớn (split) |
|---|---|---|---|---|
| `SYSTEM_DESIGN.md` | Đủ 10 phần, nội dung ngắn (thường 4–8 trang) | Đủ, 8–15 trang | Đủ; §2 chia theo module | Khung đủ 10 phần; phần quá lớn tách ra file riêng |
| `STYLE_DESIGN.md` | §1–8 ngắn + một phần mở rộng §9 | Đủ | Đủ, nhiều phần mở rộng | Như L |
| `BACKLOG.md` | Full, 1–3 epic sau M0 | Full, 3–5 epic | Full, epic theo module | Như L |
| `AGENT.md`, `GUIDE.md` | Có | Có | Có | Có |
| `DATABASE_DESIGN.md`, `API_DESIGN.md`, `SECURITY_DESIGN.md`, `decisions/` | Không | Không | Không, trừ khi đạt ngưỡng §5 | Chỉ phần đạt ngưỡng |

`BACKLOG.md` luôn là file riêng vì dài và đổi sau mỗi phiên. Format Lite (Done / In Progress / To Do) chỉ dùng khi dự án cá nhân một người dùng và người dùng yêu cầu.

Nói cho người dùng một câu về mức đã chọn, ví dụ: *"Dự án nội bộ cỡ nhỏ, mình tạo một file thiết kế hệ thống, một file giao diện và backlog chia theo use case."*

## 2. Rút ngắn nội dung trước, rút ngắn đề mục sau

Đề mục cố định giúp AI và người duyệt tìm đúng chỗ ở mọi dự án, và giữ số mục cho truy vết. Vì vậy dự án nhỏ **giữ đủ đề mục, viết ngắn**:

1. Mỗi mục con 1–3 dòng hoặc một bảng ngắn (S: thường ≤ 5 dòng mỗi bảng). Ưu tiên bảng hơn văn xuôi.
2. Trích ID của BRD thay vì chép lại văn bản BRD (ví dụ "Xem UC-001 E1; hệ thống trả `VALIDATION_ERROR`").
3. Mục không áp dụng: một dòng `Không áp dụng — [lý do]`, giữ heading.
4. Cả một phần cấp `##` không áp dụng (ví dụ không lưu dữ liệu → Phần 4): giữ heading cấp `##`, ghi một dòng lý do, bỏ các heading con của phần đó.
5. Chỉ bỏ heading con khi đã làm 1–4 mà file vẫn dài hơn khoảng 1,5 lần mức trang ở §1; ghi lý do ở §9.1 Change Log.

## 3. Độ chi tiết từng phần của SYSTEM_DESIGN

| Phần | S | M | L |
|---|---|---|---|
| 1 Architecture | Sơ đồ ngữ cảnh, bảng stack chuẩn công ty; 1.4 hai môi trường | + sơ đồ thành phần | + Staging, deployment chi tiết |
| 2 Domain & Functional | Một module; thẻ FR cho mọi FR Phase 1, mỗi thẻ 5 dòng; sequence diagram cho UC chính; state diagram nếu có trạng thái | Mọi UC có FR P0 có sequence diagram; domain events | Lặp 2.3–2.7 theo module; tích hợp giữa module |
| 3 Security | Ma trận quyền, scope, chính sách mỗi dòng một câu | Đủ | Đủ, phân loại dữ liệu, audit chi tiết |
| 4 Database | ERD, bảng chính, index cho truy vấn chính; 4.6–4.8 (chuẩn hóa, ràng buộc, transaction) bắt buộc nhưng viết ngắn (database-design §7) | Đủ | Đủ; nhóm bảng theo module |
| 5 API | Bảng action/endpoint cho thao tác ghi của FR P0; mã lỗi chuẩn | Mọi FR Phase 1 | Đủ, versioning cho API ngoài |
| 6 Standards | Một dòng mỗi mục "theo chuẩn công ty" + điểm riêng | Như S, thêm điểm riêng | Đủ |
| 7 Traceability | 7.1 mỗi FR một dòng; 7.2 các mục BRD có nội dung | Như S | Nhóm theo module |
| 8 Decisions | ADR-001…004, dạng rút gọn (Context, Decision mỗi ý một dòng) | Dạng đầy đủ | Đủ, thêm trade-off |
| 9 Tracking | Change Log một dòng; Open Issues nếu có | Như S | Như S |

## 4. External và quy mô L

- **L:** chỉ đặc tả chi tiết Phase 1. Phase sau chỉ ghi ở §1.1 System Scope và epic ở `BACKLOG.md` §4–5. §2.1 có đủ module của BRD 2.1.3 / 2.3.1.
- **External** (người dùng ngoài công ty): §1.3 Authentication, §1.4 Production, §3.1 ghi "Chờ Technical Supporter chốt (FDVC-D05)", không đề xuất giải pháp cụ thể; ADR tương ứng để Proposed; thêm dòng vào `BACKLOG.md` §2. §3.5 Security Policies không được để trống: liệt kê dữ liệu nhạy cảm theo NFR Security và yêu cầu pháp lý BRD nêu.
- Cả hai: frontmatter `status: Draft` cho tới khi Technical Supporter duyệt.

## 5. Chế độ tách file (split)

Mặc định là **một file** cho S, M, L: tách sớm làm tài liệu phân mảnh, AI phải mở nhiều file và dễ lệch nhau. Chỉ tách khi dự án rất lớn mà một file không còn đọc và bảo trì được.

**Ngưỡng tách — tách đúng phần đạt ngưỡng, không tách cả bộ:**

| Phần | Tách thành | Khi |
|---|---|---|
| 4 Database | `DATABASE_DESIGN.md` | Trên 30 bảng, hoặc phần 4 dài hơn khoảng 400 dòng |
| 5 API | `API_DESIGN.md` | Trên 60 endpoint / action, hoặc có API công khai cho bên thứ ba |
| 3 Security | `SECURITY_DESIGN.md` | Có yêu cầu tuân thủ riêng (thanh toán, dữ liệu y tế, đánh giá bảo mật bên ngoài) hoặc trên 8 role |
| 8 Decisions | `decisions/ADR-xxx.md` (mỗi ADR một file) | Trên 15 ADR, hoặc nhiều nhóm cùng ra quyết định |

Cũng tách khi Technical Supporter yêu cầu. Gần ngưỡng nhưng chưa tới: không tách, ghi vào §9.2 để xem lại.

**Cách tách:**

1. File tách giữ **nguyên số mục** của phần gốc (`DATABASE_DESIGN.md` vẫn là 4.1…4.9), để mọi tham chiếu `§4.3` vẫn đúng khi đổi tên file.
2. Frontmatter của file tách giống `SYSTEM_DESIGN.md`, `doc` = tên file, thêm `parent: SYSTEM_DESIGN.md`.
3. Trong `SYSTEM_DESIGN.md`, phần đã tách giữ heading cấp `##`, một đoạn tóm tắt 3–5 dòng và đường dẫn. Các heading con chuyển sang file tách.
4. `decisions/`: §8 giữ bảng index (ID, Decision, Category, Status, file); mỗi ADR một file `decisions/ADR-xxx-ten-ngan.md` theo mẫu ADR ở §8.
5. Ghi `doc_mode: split: [phần đã tách]` ở frontmatter, liệt kê file tách ở §10 và trong `GUIDE.md` §4 Document Register.
