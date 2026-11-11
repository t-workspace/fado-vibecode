---
title: System Design — Đặc tả thiết kế hệ thống (chuẩn)
doc_id: FDVC-S06
audience: Technical Supporter, Tech Lead, developer, QA, AI agent
author: Thuan
version: 1.1
created: 2026-11-11
updated: 2026-11-11
status: Released
language: vi
related: [FDVC-S01 Requirements Engineering, FDVC-S04 BRD, FDVC-S05 Traceability, FDVC-S07 Style Design, FDVC-T04 System Design template, FDVC-D04 Documentation Standard, FDVC-D05 Auth & Data, FDVC-T09 Folder Structure]
---

# SYSTEM DESIGN — ĐẶC TẢ THIẾT KẾ HỆ THỐNG

## I. Overview & Scope

`SYSTEM_DESIGN.md` là **System Design Specification** của dự án: đặc tả kiến trúc và thiết kế hệ thống, làm cơ sở để AI agent và developer triển khai đúng, để Technical Supporter kiểm soát giải pháp kỹ thuật, và để truy vết từ yêu cầu tới code. Tài liệu này là chuẩn (cách viết, vì sao viết vậy); mẫu để copy và điền là **FDVC-T04** ([templates/project-docs/docs/SYSTEM_DESIGN.md](../../templates/project-docs/docs/SYSTEM_DESIGN.md)), do skill `design-docs` sinh tự động từ BRD.

**Vị trí trong quy trình** (FDVC-S01 §IV.1, chặng 3 Design):

```
BRD v1.0 Baseline (FDVC-S04) + PROJECT_CHARTER + TRACEABILITY
   → skill design-docs → SYSTEM_DESIGN.md · STYLE_DESIGN.md (FDVC-S07) · BACKLOG.md
   → Technical Supporter duyệt SYSTEM_DESIGN, người yêu cầu duyệt STYLE_DESIGN
   → init-project (nền tảng) → vibecode theo use case
```

**Mỗi tài liệu trả lời một câu hỏi, không lặp nhau:**

| Tài liệu | Câu hỏi | Người duyệt | Tính chất |
|---|---|---|---|
| `BRD.md` | Cần **cái gì**, vì sao, quy tắc nào, nghiệm thu thế nào | Người yêu cầu, Technical Supporter | Baseline, chỉ đọc giữa hai lần re-baseline |
| `SYSTEM_DESIGN.md` | Xây **thế nào**: kiến trúc, module, luồng, phân quyền, dữ liệu, API, quy chuẩn, quyết định | Technical Supporter | Sống, cập nhật khi thiết kế đổi |
| `STYLE_DESIGN.md` | **Trông và dùng** thế nào | Người yêu cầu | Sống |
| `BACKLOG.md` | Làm **gì trước**, tới đâu rồi | — | Sống, đổi mỗi phiên |
| `TRACEABILITY.md` | Mỗi AC đã có thiết kế, task, code, test chưa | Technical Supporter rà | Sống |

`SYSTEM_DESIGN.md` thay cho bộ cũ `SPEC.md` + `DESIGN.md` + `DECISIONS.md` (FDVC-T03, T06 ngừng dùng từ 2026-11-11).

## II. Principles — Nguyên tắc

1. **BRD là yêu cầu, SYSTEM_DESIGN là thiết kế.** Trích ID (`UC`, `FR`, `BR`, `NFR`, `AC`) và ghi cách hệ thống thực hiện; không chép lại văn bản BRD. Chép lại sinh ra hai nguồn sự thật, sớm muộn sẽ lệch nhau.
2. **Một file cho mọi quy mô còn quản lý được.** Tách file làm AI phải mở nhiều nơi và dễ lệch nhau; chỉ tách khi vượt ngưỡng ở §VI.
3. **Rút ngắn nội dung trước, rút ngắn đề mục sau.** Đề mục cố định giúp người và AI tìm đúng chỗ ở mọi dự án và giữ số mục cho truy vết.
4. **Mọi thành phần có nguồn (derivation).** Mỗi module, bảng, API, quyền, màn hình phục vụ ít nhất một FR hoặc NFR; thành phần không có nguồn thì không thiết kế (FDVC-S05 §IV).
5. **Kiểm soát ở server.** Business rule, phân quyền và phạm vi dữ liệu được kiểm ở server; ẩn nút trên giao diện chỉ là phụ.
6. **Quyết định khó đảo ngược thành ADR.** Data model, authentication, cost, security, dependency lớn: ghi ADR, giữ Proposed tới khi được duyệt.
7. **Không secret.** Chỉ ghi tên biến môi trường, không ghi giá trị.
8. **Thuật ngữ chuẩn.** Heading tiếng Anh theo thuật ngữ ngành (Appendix A); nội dung viết theo ngôn ngữ của BRD; tên tác nhân, trạng thái, thuật ngữ nghiệp vụ dùng đúng chữ BRD.
9. **Dữ liệu chuẩn hóa, toàn vẹn, nhất quán.** Mọi bảng nghiệp vụ đạt BCNF; ràng buộc database giữ toàn vẹn thay vì chỉ tin code; thao tác cần ACID chạy trong transaction có chống tranh chấp. Dữ liệu sai lệch là lỗi khó sửa nhất sau khi phát hành.

## III. Structure — Cấu trúc 10 phần

| Phần | Trả lời | Nguồn chính |
|---|---|---|
| 1. System Architecture | Hệ thống gồm những khối nào, chạy trên công nghệ và hạ tầng nào, mã nguồn tổ chức ra sao | BRD 1.2, 1.5, 2.1.2, 4.2; chuẩn công ty |
| 2. Domain & Functional Design | Mỗi module làm gì, mỗi chức năng được xử lý thế nào, trạng thái và quy tắc được giữ ở đâu | BRD Phần 2, Phần 3 |
| 3. Security & Authorization Design | Ai đăng nhập thế nào, được làm gì, thấy dữ liệu nào, bảo vệ dữ liệu ra sao | BRD 2.1.1, 2.3.5, 4.2, NFR Security |
| 4. Database Design | Dữ liệu lưu ở bảng nào, quan hệ, dạng chuẩn (BCNF), ràng buộc toàn vẹn, transaction, index, migration | BRD 2.3.3, 2.3.6, 4.3; §2.5–2.6 |
| 5. API Design | Thao tác nào gọi endpoint / action nào, kiểm tra gì, lỗi trả về ra sao | §2.3, §3.3 |
| 6. Engineering Standards | Quy chuẩn riêng của dự án so với chuẩn công ty | Chuẩn công ty, `AGENT.md` §8, FDVC-T09 |
| 7. Design Traceability | Mỗi yêu cầu nối với thành phần thiết kế nào | §2–§5, `STYLE_DESIGN.md` §2 |
| 8. Design Decisions | Đã quyết định gì, vì sao, đã loại phương án nào | BRD 4.2, 6.2, 6.4; quyết định thiết kế mới |
| 9. Change & Project Tracking | Thiết kế đã đổi gì, còn điểm nào mở | — |
| 10. References | Tài liệu liên quan | — |

## IV. Section Guide — Hướng dẫn từng phần

### 1. System Architecture

- **1.1 System Overview:** Purpose một câu kèm `BO-xx`; System Context là sơ đồ ngữ cảnh (mức Context của C4): tác nhân, hệ thống bên ngoài, identity provider; System Scope liệt kê UC / MOD Phase 1 và chép đủ "Ngoài phạm vi", "Phase sau" của BRD 1.5 — đây là hàng rào chống làm thêm.
- **1.2 Architecture Design:** nguyên tắc kiến trúc và kiểu kiến trúc (mặc định *modular monolith* Next.js full-stack, BFF cho xác thực, Server Actions cho thao tác ghi); sơ đồ kiến trúc; bảng thành phần (component) với trách nhiệm và phụ thuộc.
- **1.3 Technology Stack:** theo chuẩn công ty; cột Version để `[Điền khi init-project]`, không đoán số phiên bản. Version management: chỉ bản stable, không pre-release, khoá bằng lockfile.
- **1.4 Infrastructure Architecture:** Development / Staging / Production; dự án nội bộ S, M thường không có Staging. Deployment architecture và tên biến môi trường.
- **1.5 Source Code Organization:** repository, cây thư mục thật (điền khi `init-project` dựng xong), package layout mỗi module. Quy tắc đặt tên chỉ ở §6.3.

*Lỗi hay gặp:* chép mô tả dự án của BRD vào Purpose; vẽ sơ đồ có khối BRD không cần (storage khi BRD 4.2 nói không lưu tệp).

### 2. Domain & Functional Design

- **2.1 Module Overview:** mỗi module một dòng: `MOD-xx`, mục đích nghiệp vụ (`BO`), trách nhiệm (UC, FR), ranh giới (việc *không* làm), phụ thuộc. Dự án S thường chỉ một module nghiệp vụ cộng `MOD-00 Identity`.
- **2.2 Actors & Use Cases:** tác nhân đúng tên BRD, mã role trong code (`UPPER_SNAKE_CASE`), danh sách UC, phạm vi dữ liệu; use case diagram khi M, L.
- **2.3 Functional Specifications:** một thẻ thiết kế cho mỗi FR Phase 1: Entry point (màn hình `SCR`, action `API`), Input (trường, ràng buộc, schema), Processing logic (các bước ở server, BR kiểm ở bước nào, ghi bảng nào, phát event nào), Output, Expected behavior (danh sách `AC`).
- **2.4 Business Workflow:** sequence diagram cho UC có FR P0 (S: UC chính); bảng Main / Alternative / Exception flow trích mã bước BRD (A1, E1) và ghi cách hệ thống xử lý, mã lỗi, dữ liệu sau lỗi, có rollback không.
- **2.5 State Management:** tập trạng thái đúng BRD 2.3.2 (nhãn tiếng Việt kèm giá trị lưu), state diagram, bảng chuyển trạng thái: trigger, guard condition (`BR`), side effects.
- **2.6 Domain Model:** entity, value object (chỉ khi có quy tắc riêng như khoảng ngày, số tiền), quan hệ, domain event (thường từ thông báo ở BRD 2.3.4). Đây là mô hình khái niệm; mô hình vật lý ở Phần 4.
- **2.7 Business Invariants:** mỗi `BR-xxx` một dòng, ghi loại (business rule, validation rule, data integrity, constraint), nơi kiểm soát (action, transaction, ràng buộc database) và phản hồi khi vi phạm.
- **2.8 Module Integration:** tích hợp nội bộ giữa module và với hệ thống bên ngoài: dữ liệu, chiều, tần suất, xử lý khi lỗi. Phiếu tích hợp chi tiết (FDVC-G04) dán ngay dưới bảng.

*Lỗi hay gặp:* thẻ FR chép lại mô tả BRD mà không có Processing logic; BR chỉ được "kiểm" bằng cách ẩn nút; chia task theo tầng kỹ thuật thay vì theo use case.

### 3. Security & Authorization Design

- **3.1 Authentication:** nội bộ dùng Fado SSO (OIDC Authorization Code + PKCE, mô hình BFF, cookie phiên httpOnly). Người dùng ngoài công ty: ghi "Chờ Technical Supporter chốt (FDVC-D05)", không tự đề xuất.
- **3.2 Authorization Model:** RBAC, bổ sung điều kiện theo thuộc tính (ABAC) cho phạm vi dữ liệu và trạng thái bản ghi; bảng role.
- **3.3 Permission Matrix:** mỗi dòng là một quyền `PER-xxx` = resource × action, cột là role, ô ✅ ghi kèm scope khi khác Global. Dựng từ BRD 2.3.5, không rộng hơn BRD.
- **3.4 Data Access Scope:** Global · Organization · Department · User / Owner, và cách hiện thực (`scopeWhere(user)` dùng chung cho mọi truy vấn).
- **3.5 Security Policies:** access restrictions (least privilege, rate limit), data protection (dữ liệu nhạy cảm, pháp lý như Nghị định 13/2023/NĐ-CP), audit logging, secrets management. Dự án external không được để trống.

### 4. Database Design

- **4.1 Database Architecture:** PostgreSQL, Prisma quản lý schema và migration, không lưu file binary trong database.
- **4.2 ERD:** `erDiagram` các bảng chính.
- **4.3 Database Schema:** mỗi bảng một bảng con: column, type, null, key / constraint, description — đây đồng thời là data dictionary mức cột.
- **4.4 Data Dictionary:** chỉ ghi ý nghĩa nghiệp vụ của giá trị mã hoá (enum, mã danh mục, đơn vị, định dạng), không lặp mô tả cột.
- **4.5 Indexing Strategy:** index cho truy vấn danh sách chính và để đạt NFR Performance; mỗi index ghi nó phục vụ truy vấn nào.
- **4.6 Normalization:** **bắt buộc mọi bảng nghiệp vụ đạt BCNF** (Boyce–Codd Normal Form), do đó đạt 1NF, 2NF, 3NF. Mỗi bảng một dòng: khoá ứng viên nghiệp vụ (ngoài `id`), phụ thuộc hàm chính, dạng chuẩn đạt được, ngoại lệ. Cách kiểm ở §IV.4a.
- **4.7 Data Integrity:** toàn vẹn thực thể, tham chiếu, miền giá trị và nghiệp vụ được **database giữ** bằng ràng buộc (PK, FK, NOT NULL, UNIQUE, CHECK, EXCLUDE); chính sách xoá; xoá mềm, lịch sử (BRD 2.3.6). Cách làm ở §IV.4b.
- **4.8 Transactions & Concurrency:** mỗi thao tác ghi nhiều bảng hoặc kiểm-rồi-ghi một dòng: bảng ghi, mức cô lập và cách chống tranh chấp, mã lỗi khi xung đột. Bảo đảm ACID theo §IV.4c.
- **4.9 Migration & Data Lifecycle:** quy tắc migration (ràng buộc Prisma không khai báo được viết SQL trong migration); seed; dữ liệu cũ, sao lưu, lưu trữ (BRD 4.3).

*Lưu ý:* đây là thiết kế đích. `init-project` chỉ tạo bảng người dùng; mỗi bảng nghiệp vụ được tạo cùng use case dùng nó, kèm migration riêng.

#### 4a. Chuẩn hóa — bắt buộc 3NF và BCNF

Quy trình: liệt kê thuộc tính (BRD 2.3.3) → xác định khoá ứng viên nghiệp vụ và khai báo `UNIQUE` → viết phụ thuộc hàm (FD) từ business rule ("mỗi X chỉ có một Y" là `X → Y`) → kiểm lần lượt các dạng chuẩn → tách bảng → kiểm tách không mất thông tin (lossless join) và giữ phụ thuộc.

| Dạng chuẩn | Điều kiện | Vi phạm hay gặp |
|---|---|---|
| 1NF | Giá trị nguyên tố, không nhóm lặp | Cột danh sách `"A01,A02"`; cột `phone1, phone2`; JSON chứa dữ liệu cần lọc hoặc ràng buộc |
| 2NF | 1NF + không phụ thuộc một phần vào khoá ghép | `order_items(order_id, product_id, product_name)` |
| 3NF | 2NF + không phụ thuộc bắc cầu qua thuộc tính không khoá | `employees(department_id, department_name)` |
| BCNF | Mọi FD không tầm thường `X → Y` có `X` là siêu khoá | Bảng có nhiều khoá ứng viên chồng lấn, ví dụ `(student, subject, teacher)` với `teacher → subject` |

- Khoá chính thay thế `id` không làm bảng tự đạt chuẩn; phân tích trên thuộc tính nghiệp vụ.
- Tách tới BCNF làm mất một FD thì FD đó trở thành invariant ở §2.7 với nơi kiểm soát cụ thể (transaction hoặc trigger).
- **Không phải vi phạm:** giá trị lưu đúng như lúc giao dịch (giá bán trên dòng đơn, địa chỉ trên hoá đơn) — ghi `snapshot` ở §4.3.
- **Phi chuẩn hóa có chủ đích** (lưu tổng, số dư, tồn kho, bộ đếm, cột chép để đọc nhanh): mặc định tính khi đọc (truy vấn, view, generated column); chỉ lưu khi có lý do đo được hoặc cần khoá theo giá trị đó, và **bắt buộc ADR ở §8.3** ghi nguồn sự thật, cập nhật trong cùng transaction, cách đối soát.

#### 4b. Toàn vẹn dữ liệu — database là hàng rào cuối

Quy tắc nào database diễn đạt được thì khai báo thành ràng buộc database; validation ở client và server là cho trải nghiệm, không thay thế ràng buộc.

| Loại | Thiết kế |
|---|---|
| Entity integrity | PK mọi bảng; `UNIQUE` cho mọi khoá nghiệp vụ; xoá mềm dùng unique một phần `WHERE deleted_at IS NULL` |
| Referential integrity | Mọi quan hệ có FK; mặc định `ON DELETE RESTRICT`; `CASCADE` chỉ cho quan hệ thành phần, không trên bảng có lịch sử; tránh khoá ngoại đa hình (trừ `audit_logs`) |
| Domain integrity | Kiểu đúng (tiền `numeric` hoặc số nguyên, không `float`; `date` / `timestamptz`; enum trạng thái); `NOT NULL`; `CHECK` cho khoảng giá trị (số lượng > 0, từ ngày ≤ đến ngày) |
| Business integrity | BR ở §2.7 ghi ràng buộc giữ nó: `UNIQUE` nhiều cột, `CHECK`, `EXCLUDE` (không trùng khoảng thời gian), trigger; quy tắc nhiều dòng không diễn đạt được thì kiểm trong transaction (§4c) |

#### 4c. Transaction và ACID — khi cần thiết

**Bắt buộc transaction** khi thao tác ghi nhiều dòng hoặc nhiều bảng phải cùng thành công, khi **kiểm rồi ghi** (kiểm số dư rồi trừ, kiểm trùng rồi tạo, kiểm trạng thái rồi chuyển), và khi động tới tiền, số dư, tồn kho, hạn mức, số chứng từ liên tục. Không cần cho thao tác ghi một dòng mà ràng buộc 4b đã giữ đủ quy tắc, hay truy vấn chỉ đọc.

| Tính chất | Thiết kế phải bảo đảm |
|---|---|
| Atomicity | Mọi bước ghi trong một transaction; lỗi thì rollback toàn bộ; không gọi bên ngoài (email, HTTP, upload) trong transaction — làm sau commit hoặc qua bảng outbox |
| Consistency | Ràng buộc 4b và invariant §2.7 được kiểm bên trong transaction |
| Isolation | Mỗi thao tác kiểm-rồi-ghi chọn một cách chống tranh chấp: cập nhật có điều kiện (`WHERE status = 'PENDING'`), khoá dòng `SELECT … FOR UPDATE` theo thứ tự cố định, khoá lạc quan (cột `version`), hoặc `SERIALIZABLE` kèm thử lại khi lỗi tuần tự hoá. Mặc định `READ COMMITTED` của PostgreSQL không tự chống *lost update*, *write skew* |
| Durability | Chỉ báo thành công sau commit; giữ cấu hình ghi bền mặc định; sao lưu theo §4.9 |

Idempotency (§5.2) được giữ bằng cột `idempotency_key` có `UNIQUE`. Transaction ngắn, có timeout, không chờ người dùng.

### 5. API Design

- **5.1 API Architecture:** Server Actions cho thao tác ghi từ giao diện; Route Handlers cho webhook, tích hợp, tải tệp, `api/health`.
- **5.2 API Conventions:** đặt tên, định dạng response, idempotency, phân trang, sắp xếp, lọc.
- **5.3 API Endpoint Specifications:** mỗi dòng một `API-xxx`: endpoint / action, method, mô tả, request, response, permission (`PER`), FR.
- **5.4–5.5 Validation, Authorization:** schema validate ở server (bắt buộc) và client; mỗi endpoint gọi `requireRole()` và áp phạm vi dữ liệu.
- **5.6 Error Handling:** bảng mã lỗi chuẩn (code, HTTP status, ý nghĩa, câu báo người dùng).
- **5.7 API Versioning:** Server Actions không cần versioning; API cho hệ thống ngoài dùng `/api/v1/`.

### 6. Engineering Standards

Mỗi mục 6.1–6.10 giữ một dòng "theo chuẩn công ty" và chỉ ghi điểm riêng của dự án (tiền tệ, múi giờ, đa ngôn ngữ…). 6.9 Testing Standards chứa Definition of Done chung và quy tắc mỗi AC của FR P0 có test tự động mang ID AC.

### 7. Design Traceability

- **7.1 Functional Traceability:** mỗi FR Phase 1 một dòng: Use Case · Function · Business Rule · API · Database · Permission · Screen · Acceptance Criteria. Cột Design của `TRACEABILITY.md` (mỗi AC một dòng) lấy từ bảng này.
- **7.2 BRD Coverage:** mỗi mục BRD có nội dung nối với phần thiết kế đáp ứng nó, kể cả NFR; mục không cần thiết kế ghi lý do.

### 8. Design Decisions

ADR rút gọn ngay trong file, nhóm theo 8.1 Architecture, 8.2 Technology, 8.3 Database, 8.4 API, 8.5 Business & Technical Trade-offs; bảng index ở đầu phần. Mẫu ADR: Status, Date, Context, Decision, Rationale, Rejected alternatives, Consequences. ADR khởi đầu: ADR-001 Dependency list, ADR-002 lưu dữ liệu, ADR-003 đăng nhập, ADR-004 lưu tệp (ba quyết định nền tảng BRD 4.2).

### 9. Change & Project Tracking

- **9.1 Change Log:** mỗi phiên bản một dòng.
- **9.2 Open Issues & Pending Decisions:** chỉ điểm mở **ảnh hưởng thiết kế** (ADR Proposed, `[Giả định]` cần xác nhận, mâu thuẫn trong BRD). Việc cần làm và câu hỏi nghiệp vụ theo dõi ở `BACKLOG.md`, không lặp ở đây.

### 10. References

Charter, BRD, TRACEABILITY, STYLE_DESIGN, BACKLOG; file tách (nếu có); tài liệu chuẩn công ty và tài liệu API của hệ thống tích hợp.

## V. Identifiers — Quy ước mã định danh

ID yêu cầu (`REQ`, `BO`, `UC`, `FR`, `BR`, `NFR`, `AC`, `Q`) giữ nguyên từ BRD (FDVC-S04). Thành phần thiết kế có ID riêng để nối ngược về yêu cầu:

| Mã | Đối tượng | Mục |
|---|---|---|
| `MOD-xx` | Module / phân hệ (`MOD-00` Identity) | §2.1 |
| `API-xxx` | Endpoint hoặc server action | §5.3 |
| `PER-xxx` | Một quyền: resource × action | §3.3 |
| `SCR-xxx` | Màn hình | `STYLE_DESIGN.md` §2 |
| `ADR-xxx` | Quyết định thiết kế | §8 |

Bảng database gọi bằng tên (`snake_case`, danh từ số nhiều); domain event gọi bằng tên `PascalCase` thì quá khứ (`LeaveRequestApproved`). Không đánh lại số khi sửa; thành phần bị bỏ giữ ID, ghi "Bỏ — [lý do]".

## VI. Scaling & Splitting — Co giãn và tách file

| Quy mô (BRD) | Độ dài thường gặp | Cách viết |
|---|---|---|
| S | 4–8 trang | Đủ 10 phần; mỗi mục con 1–3 dòng hoặc một bảng ≤ 5 dòng; sơ đồ ngữ cảnh, ERD, state diagram (nếu có trạng thái), sequence diagram cho UC chính; ADR dạng rút gọn |
| M | 8–15 trang | Đủ; sequence diagram cho mọi UC có FR P0; domain events; ADR dạng đầy đủ |
| L | 15–30 trang | Đủ; §2.3–2.7 lặp theo module; Staging; chỉ đặc tả chi tiết Phase 1 |

Mục không áp dụng ghi `Không áp dụng — [lý do]`. Cả một phần cấp `##` không áp dụng (ví dụ không lưu dữ liệu): giữ heading, ghi một dòng, bỏ heading con. Chỉ bỏ thêm heading con khi đã rút ngắn nội dung mà file vẫn dài hơn khoảng 1,5 lần mức trang trên.

**Ngưỡng tách** — tách đúng phần vượt ngưỡng, không tách cả bộ:

| Phần | Tách thành | Khi |
|---|---|---|
| 4 Database | `DATABASE_DESIGN.md` | Trên 30 bảng, hoặc phần 4 dài hơn khoảng 400 dòng |
| 5 API | `API_DESIGN.md` | Trên 60 endpoint / action, hoặc có API công khai cho bên thứ ba |
| 3 Security | `SECURITY_DESIGN.md` | Yêu cầu tuân thủ riêng (thanh toán, dữ liệu y tế, đánh giá bảo mật bên ngoài) hoặc trên 8 role |
| 8 Decisions | `decisions/ADR-xxx.md` | Trên 15 ADR, hoặc nhiều nhóm cùng ra quyết định |

File tách giữ **nguyên số mục** (DATABASE_DESIGN vẫn là 4.1…4.9) để mọi tham chiếu `§4.3` vẫn đúng; frontmatter thêm `parent: SYSTEM_DESIGN.md`; phần gốc giữ heading, tóm tắt 3–5 dòng và đường dẫn; ghi `doc_mode: split: [phần]` ở frontmatter, §10 và `GUIDE.md` §4.

## VII. Review & Approval — Rà soát và phê duyệt

**Trạng thái:** `Draft` (đang soạn; BRD chưa Baseline) → `In Review` (đã sinh từ BRD Baseline, chờ Technical Supporter) → `Approved`. Sau Approved, mọi thay đổi ghi §9.1 và, nếu khó đảo ngược, thêm ADR.

**Gate chặng 3 — Technical Supporter rà trước khi dựng code:**

- [ ] Mỗi FR Phase 1 có thẻ §2.3 và dòng §7.1 đủ API, bảng, quyền, màn hình; mỗi AC Phase 1 nằm ở đúng FR.
- [ ] Mỗi BR có nơi kiểm soát phía server ở §2.7; BR về trạng thái có ở §2.5.
- [ ] Mọi bảng nghiệp vụ đạt BCNF (§4.6); bảng không đạt và giá trị suy ra được lưu lại có ADR §8.3. Mọi quan hệ có FK, mọi khoá nghiệp vụ có `UNIQUE`, BR diễn đạt được bằng ràng buộc có ở §4.7. Mọi thao tác ghi nhiều bảng hoặc kiểm-rồi-ghi có transaction và cách chống tranh chấp ở §4.8.
- [ ] Mỗi tác nhân BRD có role, có cột trong ma trận §3.3, đúng phạm vi dữ liệu §3.4; không quyền nào rộng hơn BRD 2.3.5.
- [ ] Mỗi NFR và mỗi mục BRD có nội dung có dòng ở §7.2.
- [ ] Ngoài phạm vi và Phase sau của BRD 1.5 có ở §1.1.
- [ ] Ba quyết định nền tảng có ADR; ADR Proposed có ở §9.2.
- [ ] Không thành phần nào thiếu nguồn (FR / NFR); không secret; không còn ô mẫu `[...]`.
- [ ] Đủ 10 phần; chế độ file đúng ngưỡng §VI.

Người yêu cầu không cần đọc SYSTEM_DESIGN; họ duyệt `STYLE_DESIGN.md` (FDVC-S07) và trả lời các ADR khi AI hỏi.

## VIII. Maintenance — Duy trì trong lúc triển khai

| Khi | Ai | Cập nhật |
|---|---|---|
| Dựng nền tảng | `init-project` | §1.3 phiên bản thật, §1.5 cấu trúc thư mục, ADR-001 |
| Làm một use case | AI agent | Bảng nghiệp vụ mới vào §4 cùng migration; API mới vào §5.3; dòng §7.1; cột Design, Code, Test của `TRACEABILITY.md` |
| Quyết định khó đảo ngược | AI agent hỏi, Product Owner / Technical Supporter chọn | ADR mới ở §8; một dòng §9.1 |
| BRD re-baseline (v1.1, v2.0) | `design-docs` chế độ cập nhật | Chỉ dòng bị ảnh hưởng; ID mới nối tiếp; §9.1; kiểm tra lại ngưỡng tách |
| Phát hành | AI, Technical Supporter | §7 là đầu vào của AS-BUILT (FDVC-D01 Phase 5.2) |

`SYSTEM_DESIGN.md` luôn mô tả đúng thiết kế đang chạy; thay đổi thiết kế và code đi cùng một commit.

## IX. Example — Ví dụ quy mô S (đăng ký nghỉ phép)

```markdown
**FR-001 — Gửi đơn nghỉ** · UC-001 · MOD-01 · P0
| Item | Design |
|---|---|
| Entry point | SCR-002 → API-001 `submitLeave` |
| Input | type, from, to, reason (bắt buộc: type, from, to; from ≤ to) — `leaveRequestSchema` |
| Processing logic | 1. `requireRole(STAFF)` · 2. validate · 3. trong transaction kiểm BR-001 (đủ ngày phép), BR-002 (không trùng ngày) · 4. ghi `leave_requests` status `PENDING` · 5. phát `LeaveRequestSubmitted` |
| Output | Đơn "Chờ duyệt"; toast thành công; trưởng phòng nhận thông báo |
| Expected behavior | AC-001, AC-002, AC-003 |

## 2.7 Business Invariants
| Rule | Type | Enforced at | Error / response |
|---|---|---|---|
| BR-001 Không vượt ngày phép | Business rule | API-001, trong transaction | `LEAVE_BALANCE_EXCEEDED` — "Không đủ ngày phép (còn X ngày)" |

## 3.3 Permission Matrix
| ID | Resource | Action | STAFF | MANAGER |
|---|---|---|---|---|
| PER-001 | leave_requests | Create | ✅ (Owner) | ✅ (Owner) |
| PER-002 | leave_requests | Approve / Reject | ❌ | ✅ (Department) |

## 7.1 Functional Traceability
| Use Case | Function | Business Rule | API | Database | Permission | Screen | Acceptance Criteria |
|---|---|---|---|---|---|---|---|
| UC-001 | FR-001 | BR-001, BR-002 | API-001 | leave_requests | PER-001 | SCR-002 | AC-001…AC-003 |
```

## Appendix A. Terminology — Thuật ngữ

| Thuật ngữ | Nghĩa trong tài liệu này |
|---|---|
| System Design Specification | Đặc tả thiết kế hệ thống; không nhầm với *design system* (bộ quy chuẩn giao diện, thuộc `STYLE_DESIGN.md`) |
| System Context | Sơ đồ hệ thống và các tác nhân, hệ thống bên ngoài tương tác với nó |
| Modular monolith | Một ứng dụng triển khai một khối, bên trong chia module có ranh giới rõ |
| BFF (Backend for Frontend) | Server của ứng dụng giữ token đăng nhập thay trình duyệt |
| Module / Bounded context | Phân hệ nghiệp vụ có ranh giới, dữ liệu và thuật ngữ riêng |
| Entity, Value object, Aggregate | Đối tượng có định danh; đối tượng chỉ định nghĩa bằng giá trị; cụm đối tượng thay đổi cùng nhau, truy cập qua gốc (aggregate root) |
| Domain event | Sự kiện nghiệp vụ đã xảy ra, ví dụ `LeaveRequestApproved` |
| Business invariant | Điều kiện nghiệp vụ luôn phải đúng, hệ thống phải giữ |
| RBAC / ABAC | Phân quyền theo vai trò / theo thuộc tính (chủ sở hữu, phòng ban, trạng thái) |
| Least privilege | Mỗi vai trò chỉ có đúng quyền cần dùng |
| Idempotency | Gọi lặp cùng một thao tác chỉ tạo một kết quả |
| ERD | Sơ đồ thực thể – quan hệ của cơ sở dữ liệu |
| Functional dependency (FD) | Phụ thuộc hàm `X → Y`: biết giá trị `X` thì xác định duy nhất `Y` |
| Candidate key, Superkey | Khoá ứng viên: tập thuộc tính tối thiểu xác định duy nhất một dòng; siêu khoá: tập thuộc tính chứa một khoá ứng viên |
| 3NF, BCNF | Dạng chuẩn 3: không phụ thuộc bắc cầu vào khoá; dạng chuẩn Boyce–Codd: vế trái mọi FD không tầm thường là siêu khoá |
| Denormalization | Phi chuẩn hóa có chủ đích: lưu dữ liệu dư thừa hoặc suy ra được, phải có ADR và cơ chế giữ nhất quán |
| Snapshot | Giá trị lưu đúng như tại thời điểm giao dịch, không phải dữ liệu dư thừa |
| ACID | Atomicity, Consistency, Isolation, Durability — bốn tính chất của transaction |
| Isolation level | Mức cô lập transaction: `READ COMMITTED` (mặc định PostgreSQL), `REPEATABLE READ`, `SERIALIZABLE` |
| Lost update, Write skew | Lỗi tranh chấp: hai transaction ghi đè nhau; hai transaction cùng kiểm điều kiện rồi cùng ghi làm vi phạm invariant |
| Optimistic / pessimistic locking | Khoá lạc quan (cột `version`, phát hiện xung đột khi ghi) / khoá bi quan (`SELECT … FOR UPDATE`) |
| ADR (Architecture Decision Record) | Bản ghi một quyết định thiết kế kèm bối cảnh, lý do, phương án bị loại |

## Appendix B. References

- ISO/IEC/IEEE 42010 — Architecture description; IEEE 1016 — Software Design Descriptions.
- C4 model (Simon Brown) cho sơ đồ ngữ cảnh và thành phần; arc42 cho cấu trúc tài liệu kiến trúc.
- Michael Nygard, *Documenting Architecture Decisions* (2011) — định dạng ADR.
- OWASP Application Security Verification Standard (ASVS) — tham chiếu cho §3.
- E. F. Codd, *Further Normalization of the Data Base Relational Model* (1971); Codd, *Recent Investigations in Relational Data Base Systems* (1974) — 3NF, BCNF; tham chiếu cho §4.6.
- PostgreSQL Documentation — *Constraints*, *Transaction Isolation*, *Explicit Locking*; tham chiếu cho §4.7–4.8.
- Skill `design-docs`, `references/database-design.md` — hướng dẫn chi tiết và ví dụ cho §4.6–4.8.
- FDVC-S04 BRD, FDVC-S05 Traceability, FDVC-S07 Style Design, FDVC-D05 Auth & Data, FDVC-T09 Folder Structure.

## Changelog

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.1 | 2026-11-11 | Thuan | §4 bắt buộc chuẩn hóa BCNF (do đó 3NF), toàn vẹn dữ liệu do database giữ, transaction ACID có cách chống tranh chấp: thêm 4.6 Normalization, 4.7 Data Integrity, 4.8 Transactions & Concurrency, 4.9 Migration & Data Lifecycle, mục §IV.4a–4c; gate §VII thêm dòng database; thuật ngữ FD, khoá ứng viên, BCNF, ACID, mức cô lập |
| 1.0 | 2026-11-11 | Thuan | Bản phát hành đầu tiên: chuẩn System Design 10 phần (thay SPEC, DESIGN, DECISIONS), nguyên tắc trích ID thay vì chép BRD, ID thiết kế `MOD`/`API`/`PER`/`SCR`/`ADR`, co giãn S/M/L và ngưỡng tách file, gate duyệt chặng 3, duy trì khi triển khai, ví dụ quy mô S, thuật ngữ |
