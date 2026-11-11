# Database Design — chuẩn hóa, toàn vẹn dữ liệu, ACID

Chuẩn **bắt buộc** cho SYSTEM_DESIGN §4 (FDVC-S06 §IV.4). Đọc ở Bước 2 trước khi viết §4, và ở Bước 3 khi tự rà. Mọi dự án có lưu dữ liệu đều phải đạt, kể cả quy mô S; quy mô chỉ quyết định viết dài hay ngắn.

## 0. Ba yêu cầu bắt buộc

| # | Yêu cầu | Đạt khi | Ghi ở |
|---|---|---|---|
| 1 | **Chuẩn hóa: mọi bảng đạt BCNF** (do đó đạt 1NF, 2NF, 3NF) | Với mọi phụ thuộc hàm không tầm thường `X → Y` trong bảng, `X` là siêu khoá (superkey) | §4.6 |
| 2 | **Toàn vẹn dữ liệu do database giữ** | Mọi quy tắc database diễn đạt được (PK, FK, NOT NULL, UNIQUE, CHECK, exclusion) được khai báo thành ràng buộc, không chỉ kiểm ở code | §4.7, §2.7 |
| 3 | **ACID cho thao tác cần nó** | Thao tác ghi nhiều dòng / nhiều bảng, hoặc kiểm-rồi-ghi, chạy trong một transaction với cách chống tranh chấp đã ghi rõ | §4.8, §2.3 |

Ngoại lệ chuẩn hóa (phi chuẩn hóa có chủ đích) **chỉ** được phép khi có ADR ở §8.3, theo §3 dưới đây. Không có ADR thì là lỗi thiết kế.

## 1. Quy trình thiết kế dữ liệu

Từ mô hình khái niệm §2.6 sang bảng vật lý §4.3:

1. **Liệt kê thuộc tính** của từng entity từ BRD 2.3.3 (dữ liệu vào, ràng buộc), 2.3.6 (lưu trữ, lịch sử).
2. **Xác định khoá ứng viên (candidate key) nghiệp vụ.** Mỗi bảng dùng `id` (uuid) làm khoá chính thay thế (surrogate key), nhưng khoá nghiệp vụ (mã hàng, email, số phiếu, cặp `(order_id, product_id)`…) vẫn phải ghi ra và khai báo `UNIQUE`. Thêm cột `id` **không** làm bảng tự đạt BCNF: phân tích chuẩn hoá làm trên thuộc tính nghiệp vụ.
3. **Viết phụ thuộc hàm (functional dependency — FD)** từ quy tắc nghiệp vụ, dạng `mã hàng → tên, đơn vị tính, nhóm`. Mỗi BR kiểu "mỗi X chỉ có một Y" là một FD `X → Y`.
4. **Kiểm 1NF → 2NF → 3NF → BCNF** theo §2; vi phạm thì tách bảng.
5. **Kiểm phép tách:** tách không mất thông tin (lossless join — bảng tách nối lại ra đúng dữ liệu gốc, nhờ cột chung là khoá của ít nhất một bên) và giữ phụ thuộc (dependency preservation). Nếu tách đạt BCNF làm mất một FD, FD đó trở thành invariant ở §2.7 với nơi kiểm soát cụ thể (§2, ví dụ BCNF).
6. **Ghi kết quả** vào §4.6: mỗi bảng nghiệp vụ một dòng với khoá ứng viên, FD chính, dạng chuẩn đạt được.

## 2. Các dạng chuẩn — kiểm tra thế nào

| Dạng chuẩn | Câu hỏi kiểm tra | Vi phạm hay gặp | Sửa |
|---|---|---|---|
| **1NF** | Mỗi ô một giá trị nguyên tố, không nhóm lặp? | Cột chứa danh sách `"A01,A02"`; cột lặp `phone1, phone2, phone3`; mảng JSON chứa dữ liệu cần lọc, ràng buộc hoặc nối bảng | Bảng con, mỗi giá trị một dòng (`user_phones`) |
| **2NF** | Đạt 1NF, và không thuộc tính nào chỉ phụ thuộc **một phần** của khoá ghép? | `order_items(order_id, product_id, quantity, product_name)` — `product_name` chỉ phụ thuộc `product_id` | Bỏ `product_name`, lấy từ `products` (trừ khi là ảnh chụp lịch sử, §3) |
| **3NF** | Đạt 2NF, và không thuộc tính không khoá nào phụ thuộc **bắc cầu** qua thuộc tính không khoá khác? | `employees(id, department_id, department_name)` — `department_id → department_name` | Chỉ giữ `department_id` (FK) |
| **BCNF** | Với **mọi** FD không tầm thường `X → Y`, `X` có phải siêu khoá? | Bảng có nhiều khoá ứng viên chồng lấn, ví dụ dưới | Tách theo FD vi phạm |

**Ví dụ đạt 3NF nhưng không đạt BCNF** — `class_enrollments(student_id, subject_id, teacher_id)`, quy tắc: mỗi học viên học mỗi môn với đúng một giáo viên (`{student, subject} → teacher`), mỗi giáo viên chỉ dạy một môn (`teacher → subject`).

- Khoá ứng viên: `{student, subject}` và `{student, teacher}`. Mọi thuộc tính đều thuộc một khoá ứng viên nên bảng đạt 3NF.
- `teacher → subject` có vế trái không phải siêu khoá → **không đạt BCNF**: đổi môn của một giáo viên phải sửa nhiều dòng, dễ lệch.
- Tách: `teacher_subjects(teacher_id PK, subject_id)` và `enrollments(student_id, teacher_id, UNIQUE(student_id, teacher_id))`.
- FD `{student, subject} → teacher` không còn nằm trọn trong một bảng → ghi ở §2.7 là invariant, kiểm trong transaction khi ghi danh (§5) hoặc bằng trigger; ghi ADR nếu chọn giữ bảng gốc (3NF) thay vì tách.

Dấu hiệu nhanh cần kiểm BCNF: bảng có từ hai khoá nghiệp vụ trở lên, hoặc bảng nối (junction table) có thêm cột ngoài hai FK.

## 3. Không phải vi phạm, và phi chuẩn hóa có chủ đích

**Không phải vi phạm — ảnh chụp lịch sử (snapshot):** giá trị phải giữ đúng như *tại thời điểm giao dịch* là một sự kiện riêng, phụ thuộc vào khoá của giao dịch chứ không vào thực thể gốc. Ví dụ `order_items.unit_price` (giá lúc bán), địa chỉ giao hàng trên hoá đơn, tên người duyệt trên chứng từ đã ký, tỷ giá áp dụng. Ghi `snapshot` ở cột Description §4.3 kèm nguồn (BRD 2.3.6 hoặc BR).

**Phi chuẩn hóa có chủ đích (denormalization)** — giá trị suy ra được lưu lại (tổng tiền, số dư, tồn kho, bộ đếm), cột chép từ bảng khác để đọc nhanh:

1. Mặc định **tính khi đọc**: truy vấn, `VIEW`, hoặc generated column (`GENERATED ALWAYS AS … STORED`) khi chỉ phụ thuộc cột cùng dòng.
2. Chỉ lưu giá trị suy ra khi có lý do đo được (NFR Performance, khối lượng dữ liệu BRD 4.3) hoặc nghiệp vụ cần khoá theo giá trị đó (trừ tồn, trừ số dư có tranh chấp). Khi đó **bắt buộc ADR ở §8.3** ghi: giá trị nào, nguồn sự thật là gì, cập nhật trong **cùng transaction** với dữ liệu nguồn, cách đối soát (truy vấn so sánh với nguồn, chạy trong test hoặc định kỳ).
3. Bảng báo cáo, materialized view chỉ đọc, là *read model*, không phải nguồn sự thật; ghi rõ tần suất làm mới.

Ví dụ: BR "Tồn = tổng nhập − tổng xuất đã duyệt". Nguồn sự thật là các dòng phiếu nhập, xuất (`stock_movements`). Bảng `stock_balances(product_id PK, quantity)` là phi chuẩn hóa có chủ đích → ADR, cập nhật trong transaction duyệt phiếu, có truy vấn đối soát với tổng `stock_movements`.

## 4. Toàn vẹn dữ liệu — bốn loại ràng buộc

Nguyên tắc: **quy tắc nào database diễn đạt được thì database giữ**; validation ở client và server (zod) là cho trải nghiệm và thông báo lỗi dễ hiểu, ràng buộc database là hàng rào cuối cùng chống dữ liệu sai do lỗi code, gọi đồng thời hay script nhập liệu.

| Loại | Ràng buộc | Quy tắc |
|---|---|---|
| **Entity integrity** (toàn vẹn thực thể) | `PRIMARY KEY`, `NOT NULL`, `UNIQUE` cho khoá nghiệp vụ | Mọi bảng có PK; mọi khoá ứng viên §1 có `UNIQUE`. Bảng xoá mềm: unique một phần `UNIQUE (code) WHERE deleted_at IS NULL` để mã đã xoá được dùng lại |
| **Referential integrity** (toàn vẹn tham chiếu) | `FOREIGN KEY` + chính sách xoá | Mọi quan hệ khai báo FK, không có "FK bằng quy ước". Mặc định `ON DELETE RESTRICT`; `CASCADE` chỉ cho quan hệ thành phần (dòng phiếu thuộc phiếu, không có nghĩa khi tách riêng) và không bao giờ trên bảng có lịch sử nghiệp vụ; `SET NULL` chỉ khi quan hệ là tuỳ chọn. Tránh khoá ngoại đa hình (`target_type`, `target_id`) trừ `audit_logs` |
| **Domain integrity** (toàn vẹn miền giá trị) | Kiểu dữ liệu, `NOT NULL`, `CHECK`, enum, độ dài | Tiền: `numeric(18,2)` hoặc số nguyên đơn vị đồng, không `float`; số lượng `CHECK (quantity > 0)`; khoảng ngày `CHECK (from_date <= to_date)`; ngày không giờ dùng `date`, thời điểm dùng `timestamptz`; trạng thái là enum đúng tập BRD 2.3.2 |
| **Business / user-defined integrity** (toàn vẹn nghiệp vụ) | `CHECK`, `UNIQUE` nhiều cột, `EXCLUDE`, trigger, hoặc kiểm trong transaction | Mỗi BR ở §2.7 ghi nơi giữ. Ví dụ "không trùng ngày nghỉ của cùng người", "phòng không bị đặt chồng giờ": `EXCLUDE USING gist (user_id WITH =, daterange(from_date, to_date, '[]') WITH &&)` (cần extension `btree_gist`). Quy tắc nhiều dòng không diễn đạt được bằng ràng buộc: kiểm trong transaction theo §5 |

Bảng `audit_logs` (khi §3.5 yêu cầu) chỉ được thêm, không sửa, không xoá từ ứng dụng.

## 5. Transaction và ACID — khi nào, làm thế nào

**Bắt buộc dùng transaction khi thao tác:**

- ghi nhiều dòng hoặc nhiều bảng phải cùng thành công (phiếu + dòng phiếu; đổi trạng thái + cập nhật số dư + ghi `audit_logs`);
- **kiểm rồi ghi** (check-then-write): kiểm đủ tồn rồi trừ, kiểm trùng rồi tạo, kiểm trạng thái rồi chuyển;
- động tới tiền, số dư, tồn kho, hạn mức, số chứng từ liên tục.

**Không cần:** ghi một dòng mà ràng buộc database đã giữ đủ quy tắc (vi phạm `UNIQUE` thì bắt lỗi trả `CONFLICT`); truy vấn chỉ đọc (báo cáo cần số liệu nhất quán giữa nhiều truy vấn có thể dùng `REPEATABLE READ`).

| Tính chất | Thiết kế phải bảo đảm |
|---|---|
| **A — Atomicity** | Mọi bước ghi của một thao tác nằm trong một `db.$transaction(async (tx) => …)`; lỗi ở bước nào thì rollback hết. **Không gọi bên ngoài** (gửi email, HTTP, upload tệp) bên trong transaction: làm sau khi commit, hoặc ghi bảng `outbox` trong transaction rồi xử lý sau |
| **C — Consistency** | Ràng buộc §4 và invariant §2.7 được kiểm *bên trong* transaction, trên dữ liệu đã khoá hoặc ở mức cô lập đủ mạnh |
| **I — Isolation** | Chọn một cách chống tranh chấp cho mỗi thao tác kiểm-rồi-ghi (bảng dưới); mặc định PostgreSQL là `READ COMMITTED`, không tự chống được *lost update* hay *write skew* |
| **D — Durability** | Chỉ báo thành công cho người dùng sau khi commit; giữ cấu hình ghi bền mặc định của PostgreSQL (không tắt `synchronous_commit`, `fsync`); sao lưu theo §4.9 |

**Chọn cách chống tranh chấp (concurrency control):**

| Tình huống | Cách | Ví dụ |
|---|---|---|
| Chuyển trạng thái một bản ghi có guard | **Cập nhật có điều kiện** (atomic conditional update), kiểm số dòng bị ảnh hưởng | `UPDATE … SET status='APPROVED' WHERE id=$1 AND status='PENDING'`; 0 dòng → `INVALID_STATE` |
| Trừ số dư, tồn kho của một hoặc vài dòng | **Khoá dòng** `SELECT … FOR UPDATE` (khoá theo thứ tự `id` tăng dần để tránh deadlock) rồi kiểm và ghi; hoặc `UPDATE … SET qty = qty - $n WHERE id=$1 AND qty >= $n` | Duyệt phiếu xuất: khoá các dòng `stock_balances`, kiểm BR-02 lại tại lúc duyệt, trừ tồn |
| Người dùng sửa form lâu, sợ ghi đè của người khác | **Khoá lạc quan** (optimistic locking): cột `version` tăng mỗi lần sửa, `WHERE id=$1 AND version=$2` | Sửa danh mục, hồ sơ |
| Invariant trên tập nhiều dòng không khoá được từng dòng (tổng hạn mức, không trùng lịch khi không dùng được `EXCLUDE`) | **`SERIALIZABLE`** + thử lại khi lỗi tuần tự hoá (Prisma `P2034`, tối đa 3 lần) | Tổng ngày nghỉ của phòng trong tháng không vượt hạn mức |
| Bấm gửi nhiều lần, gọi lặp từ webhook | **Idempotency**: cột `idempotency_key` có `UNIQUE`, trùng thì trả kết quả cũ | API-001 `submitLeave`, IPN thanh toán |
| Số chứng từ liên tục không nhảy số | Bảng bộ đếm, cập nhật trong cùng transaction với `FOR UPDATE` (sequence của PostgreSQL có thể nhảy số khi rollback) | `PN-2026-000123` |

Giữ transaction **ngắn**: không chờ người dùng, không vòng lặp dài; đặt `timeout`. Dùng `$queryRaw` dạng tagged template cho `FOR UPDATE`, không bao giờ `$queryRawUnsafe` với dữ liệu người dùng.

## 6. Hiện thực bằng Prisma (ghi ở §4.3, §4.7 khi cần)

| Ràng buộc | Prisma schema | Cần sửa SQL migration (`prisma migrate dev --create-only`) |
|---|---|---|
| PK, NOT NULL, UNIQUE, FK, onDelete | `@id`, kiểu không `?`, `@unique` / `@@unique`, `@relation(onDelete: Restrict)` | Không |
| CHECK, EXCLUDE, unique một phần (`WHERE deleted_at IS NULL`), generated column, trigger | Không hỗ trợ trực tiếp | Có: thêm câu SQL vào file migration trước khi áp; ghi chú trong schema bằng comment `///` |
| Transaction, isolation | `db.$transaction(async (tx) => …, { isolationLevel: "Serializable", timeout: 10_000 })` | — |

Chi tiết code mẫu ở skill `init-project`, `references/supabase-prisma.md` §9.

## 7. Viết §4.6–§4.8 theo quy mô

| Mục | S | M | L |
|---|---|---|---|
| 4.6 Normalization | Một câu xác nhận BCNF + bảng ngắn chỉ các bảng có khoá ghép hoặc nhiều khoá nghiệp vụ; ngoại lệ (snapshot, ADR) | Mỗi bảng nghiệp vụ một dòng: khoá ứng viên, FD chính, dạng chuẩn | Như M, nhóm theo module |
| 4.7 Data Integrity | Bảng ràng buộc ngoài PK/FK cơ bản (UNIQUE, CHECK, EXCLUDE), chính sách onDelete khác `Restrict` | Đủ bốn loại | Đủ |
| 4.8 Transactions & Concurrency | Mỗi thao tác ghi nhiều bảng hoặc kiểm-rồi-ghi một dòng | Đủ, ghi cách chống tranh chấp và mã lỗi | Đủ; thêm outbox khi có tích hợp |

Mẫu §4.6:

| Table | Candidate keys | Key functional dependencies | Normal form | Note |
|---|---|---|---|---|
| `products` | `id`; `code` | `code → name, unit, group_id, min_stock` | BCNF | |
| `stock_issue_lines` | `id`; `(issue_id, product_id)` | `(issue_id, product_id) → quantity` | BCNF | Không lưu tên hàng |
| `stock_balances` | `product_id` | `product_id → quantity` | BCNF | Phi chuẩn hóa có chủ đích (giá trị suy ra) — ADR-005 |

Mẫu §4.8:

| Operation | API / FR | Tables written | Isolation & concurrency control | On conflict |
|---|---|---|---|---|
| Duyệt phiếu xuất | API-004 / F-03 | `stock_issues`, `stock_balances`, `audit_logs` | READ COMMITTED; cập nhật có điều kiện `status='PENDING'`; `FOR UPDATE` các dòng tồn theo `product_id` tăng dần; kiểm lại BR-02 | `INVALID_STATE` / `STOCK_INSUFFICIENT`, rollback toàn bộ |

## 8. Tự rà (Bước 3)

- [ ] Mọi bảng nghiệp vụ có dòng ở §4.6 và đạt BCNF; bảng không đạt có ADR §8.3 nêu lý do và cách giữ nhất quán.
- [ ] Không có cột danh sách, cột lặp, hay JSON chứa dữ liệu cần lọc / ràng buộc (1NF).
- [ ] Không có cột chép từ bảng khác hoặc giá trị suy ra mà không được ghi là `snapshot` hay có ADR.
- [ ] Mọi khoá nghiệp vụ có `UNIQUE`; mọi quan hệ có FK với chính sách xoá; `CASCADE` chỉ ở quan hệ thành phần.
- [ ] Tiền, số lượng, khoảng ngày, trạng thái có kiểu đúng và `CHECK` / enum; BR diễn đạt được bằng ràng buộc thì §2.7 ghi ràng buộc đó.
- [ ] Mọi thao tác ghi nhiều bảng hoặc kiểm-rồi-ghi có dòng ở §4.8 với cách chống tranh chấp; thẻ FR §2.3 ghi ranh giới transaction; không có gọi bên ngoài trong transaction.
- [ ] Mã lỗi xung đột (`CONFLICT`, `INVALID_STATE`, mã nghiệp vụ) có ở §5.6.
