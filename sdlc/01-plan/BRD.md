---
title: BRD — Business Requirements Document (mẫu)
doc_id: FDVC-S04
audience: Business Analyst, Product Manager, Tech Lead, QA, Technical Supporter, AI agent
author: Thuan
version: 1.1
created: 2026-11-11
updated: 2026-11-11
status: Released
language: vi
related: [FDVC-S01 Requirements Engineering, FDVC-S02 Proposal, FDVC-S03 Project Charter, FDVC-S05 Traceability, FDVC-D02 Requirements Elicitation, FDVC-D03 Business Discovery Guide, FDVC-T08 Business Requirement Form, FDVC-S06 System Design]
---

<!--
CÁCH DÙNG MẪU NÀY

1. MỤC ĐÍCH
BRD đặc tả yêu cầu nghiệp vụ: doanh nghiệp cần gì, vì sao cần, và hệ thống phải đáp ứng
những yêu cầu nào để giải quyết vấn đề nghiệp vụ. Khi phát triển phần mềm bằng AI, BRD
không chỉ để mô tả mà là một bộ đặc tả có cấu trúc, có mã định danh và có liên kết giữa
yêu cầu, quy tắc và tiêu chí kiểm thử:

  | Phần BRD                        | Câu hỏi phải trả lời              | AI dùng để               |
  |---------------------------------|-----------------------------------|--------------------------|
  | Phần 1 Đặc tả yêu cầu dự án     | Dự án giải quyết vấn đề gì?       | Hiểu bối cảnh, phạm vi   |
  | Phần 2 Business Requirements    | Cần xây dựng cái gì?              | Xây dựng                 |
  | Phần 3 Business Rules           | Phải tuân thủ những quy tắc nào?  | Ràng buộc khi xây dựng   |
  | Phần 4 Non-functional Req.      | Phải đạt chất lượng nào?          | Ràng buộc chất lượng     |
  | Phần 5 Acceptance Criteria      | Làm sao biết đã làm đúng?         | Kiểm chứng, nghiệm thu   |
  | Phần 6 Assumptions & Constraints| Dựa trên giả định, giới hạn nào?  | Biết điều gì không chắc  |
  | Phần 7 Appendix / Glossary      | Thuật ngữ, câu hỏi mở, truy vết   | Dùng đúng từ, đúng ID    |

  Business Rules phải được hiện thực thành logic kiểm soát trong hệ thống (kiểm tra ở phía
  server, không chỉ ẩn nút trên giao diện), không chỉ nằm trong tài liệu để AI đọc.
  Acceptance Criteria dùng để kiểm thử phần mềm nói chung, không chỉ để đánh giá AI.

2. VỊ TRÍ TRONG QUY TRÌNH (FDVC-S01 §IV.1)
  Chặng 1: PROPOSAL.md (FDVC-S02) được Technical Supporter thẩm định (Verified)
  → Chặng 2: skill generate-docs sinh BRD cùng PROJECT_CHARTER.md (FDVC-S03) và TRACEABILITY.md
    (FDVC-S05); Technical Supporter đọc, sửa; hai bên phê duyệt → BRD v1.0 Baseline
  → Chặng 3: skill design-docs sinh SYSTEM_DESIGN, STYLE_DESIGN, BACKLOG từ BRD → test case sinh từ Phần 5.
  BRD chi tiết hoá từng yêu cầu REQ-xx của PROPOSAL thành UC, FR, BR, NFR, AC; không thêm yêu cầu
  mà PROPOSAL không có. Yêu cầu mới về sau đi qua PROPOSAL phiên bản mới rồi mới vào BRD.

3. THỨ TỰ VIẾT (không viết một mạch từ trên xuống)
  1. Phần 1: bối cảnh, mục tiêu, phạm vi, AS-IS, pain points, TO-BE, gap.
  2. 2.1 Actors & Systems.
  3. 2.2 Use Case / User Story, dựng từ tác nhân và quy trình TO-BE.
  4. 2.3 Functional Requirements, chuyển từ Use Case.
  5. Phần 3 Business Rules.
  6. Phần 4 Non-functional Requirements.
  7. Phần 5 Acceptance Criteria cho từng FR và BR.
  8. Phần 6, Phần 7: giả định, ràng buộc, thuật ngữ, câu hỏi mở, ma trận truy vết.

4. QUY ƯỚC MÃ ĐỊNH DANH
  | Mã      | Đối tượng                                                | Mục |
  |---------|----------------------------------------------------------|-----|
  | REQ-01  | Yêu cầu gốc trong PROPOSAL (FDVC-S02 §1.2), giữ nguyên ID   | 2.3.1, 7.4 |
  | BO-01   | Business Objective (cấp "Business Requirement" khi truy vết) | 1.3 |
  | PP-01   | Pain point                                               | 1.7 |
  | UC-001  | Use Case                                                 | 2.2 |
  | US-001  | User Story (tùy chọn, luôn thuộc một UC)                 | 2.2 |
  | FR-001  | Functional Requirement                                   | 2.3 |
  | BR-001  | Business Rule                                            | 3   |
  | NFR-001 | Non-functional Requirement                               | 4   |
  | AC-001  | Acceptance Criterion (đánh số liên tục toàn tài liệu)    | 5   |
  | A-01, C-01, R-01 | Assumption, Constraint, Risk                    | 6   |
  | Q-01    | Câu hỏi còn mở                                           | 7.3 |
  Không đánh lại số khi sửa, chỉ thêm số mới. Mục bị bỏ giữ nguyên ID và ghi "Bỏ — [lý do]".
  ID đi nguyên vẹn sang SYSTEM_DESIGN, BACKLOG, test case và báo cáo đối chiếu sau phát hành.

5. BA NGUYÊN TẮC KIỂM TRA TRƯỚC KHI DUYỆT
  - Traceability (chi tiết FDVC-S05 TRACEABILITY.md): mỗi FR truy vết về ít nhất một REQ, một UC và một BO, và có ít nhất một AC;
    mỗi REQ trong phạm vi có ít nhất một FR hoặc NFR;
    mỗi BR áp dụng cho ít nhất một FR và có AC kiểm chứng (bảng 7.4).
  - Consistency: BR không mâu thuẫn với FR và quy trình TO-BE; tên tác nhân, trạng thái,
    thuật ngữ dùng thống nhất trong toàn tài liệu (theo 7.1).
  - Testability: mỗi AC có điều kiện và kết quả kiểm chứng được, có con số cụ thể;
    không dùng "nhanh", "thân thiện", "hợp lý", "đầy đủ".

6. QUY TẮC ĐIỀN
  - Copy file vào docs/BRD.md của dự án, đổi tên dự án, xoá khối hướng dẫn này và các
    comment "Hướng dẫn" khi đã điền xong.
  - Thay mọi [điền: ...]. Nội dung tự suy ra gắn [Giả định] và liệt kê lại ở 6.1; thông tin
    còn thiếu ghi [Chưa xác nhận] và đưa vào 7.3. Không tự đặt con số, tên role, tên hệ thống.
  - Nhãn quy mô ở heading: (S) mọi dự án, (M) từ cỡ vừa, (L) chỉ dự án tiệm cận lớn. Dự án
    nhỏ bỏ hẳn các mục (M), (L). Mục thuộc quy mô của dự án mà không có nội dung thì ghi
    "Không áp dụng — [lý do]", không xoá heading: số mục được dùng để map sang SYSTEM_DESIGN.
  - BRD v0.x là Draft. BRD v1.0 (Baseline) chỉ có khi 7.6 có đủ chữ ký phê duyệt; từ đó mọi
    thay đổi đi qua change control (FDVC-S01 §IV bước 6).
-->

# BRD: [điền: Tên dự án]

> Phiên bản: 0.1 | Ngày: DD/MM/YYYY | Tác giả: [điền] | Trạng thái: Draft / Baseline | Quy mô: S / M / L

## PHẦN 1. ĐẶC TẢ YÊU CẦU DỰ ÁN

<!-- Hướng dẫn: sau Phần 1, người đọc (BA, developer, AI) phải trả lời được: dự án giải quyết
vấn đề gì, ai tham gia, quy trình hiện tại và mong muốn khác nhau ở đâu, phạm vi cần xây. -->

### 1.1 Introduction — Giới thiệu tài liệu (S)

- **Mục đích tài liệu:** [điền: BRD này đặc tả yêu cầu nghiệp vụ của ..., làm cơ sở cho Project Charter, thiết kế hệ thống, kiểm thử và nghiệm thu]
- **Phạm vi tài liệu:** [điền: quy trình, bộ phận, phase mà BRD bao phủ]
- **Người đọc:** [điền: người duyệt nghiệp vụ, Technical Supporter, đội phát triển, AI agent]

| Mục | Nội dung |
|---|---|
| Người yêu cầu | [điền: tên — bộ phận] |
| Người duyệt nghiệp vụ / kỹ thuật | [điền] |
| Mốc thời gian mong muốn | [điền] |
| Quy mô | [S / M / L] — [điền: một câu lý do, ví dụ "8 chức năng, 3 vai trò, 1 tích hợp"] |
| Kết luận khả thi | [Triển khai được — NN% làm được bằng vibecode (Xanh / Vàng / Đỏ)], chi tiết ở 6.5–6.6 |
| Tài liệu liên quan | PROPOSAL v[điền] (Verified), PROJECT_CHARTER v[điền], [điền: phiếu đề xuất, biên bản trao đổi] |

### 1.2 Business Background — Bối cảnh nghiệp vụ (S)

- **Tổ chức / bộ phận và công việc hiện tại:** [điền]
- **Lý do thực hiện vào lúc này (business driver):** [điền: sự kiện, áp lực, thay đổi nào dẫn tới dự án]
- **Hậu quả nếu không thực hiện:** [điền: giờ công, sai sót, doanh thu, rủi ro tuân thủ]
- **Hồ sơ dự án:** phạm vi sử dụng [Nội bộ / Bên ngoài]; loại sản phẩm [Web / PWA / Tool]; loại hệ thống [điền, ví dụ "Quy trình phê duyệt + Báo cáo"] (M)

### 1.3 Business Objectives — Mục tiêu kinh doanh (S)

<!-- Hướng dẫn: mỗi mục tiêu đo được (SMART, MOV theo FDVC-S01 §V.2). Con số phải đến từ
stakeholder hoặc dữ liệu thật. Dùng lại đúng BO-xx của PROPOSAL §1.1. BO là cấp "Business Requirement"
trong ma trận truy vết 7.4. -->

| ID | Mục tiêu | Chỉ số đo (MOV) | Hiện tại | Mục tiêu | Thời điểm đo | Nguồn số liệu | Giải quyết |
|---|---|---|---|---|---|---|---|
| BO-01 | [điền: giảm thời gian tổng hợp báo cáo tuần] | [điền: giờ tổng hợp mỗi tuần] | [2 ngày] | [2 giờ] | [1 tháng sau go-live] | [điền] | [PP-01] |

### 1.4 Stakeholders & Actors — Các bên liên quan (S)

**Các bên liên quan (stakeholders):**

| Bên liên quan | Vai trò với dự án | Quyền quyết định | Mức ảnh hưởng (C / TB / T) | Mối quan tâm chính |
|---|---|---|---|---|
| [điền: Trưởng phòng Kinh doanh] | [Sponsor, duyệt nghiệp vụ] | [Duyệt phạm vi, nghiệm thu] | [C] | [điền] |

**Tác nhân sử dụng hệ thống (tóm tắt; vai trò và quyền chi tiết ở 2.1):**

| Nhóm người dùng | Số lượng | Việc chính | Mức quen công nghệ |
|---|---|---|---|
| [điền] | [điền] | [điền] | [Thấp / Trung bình / Cao] |

### 1.5 Project Scope — Phạm vi dự án (S)

<!-- Hướng dẫn: phạm vi phải khớp PROPOSAL §1.5 và Project Charter §3 (FDVC-S03). Charter đã duyệt mà BRD đổi
phạm vi thì đi qua change control. "Ngoài phạm vi" chỉ gồm những gì stakeholder xác nhận không
cần: đây là hàng rào để AI không tự làm thêm. Phần lớn hoặc khó đưa vào Phase sau, vẫn phân tích. -->

| Trong phạm vi (in scope) | Ngoài phạm vi (out of scope) |
|---|---|
| [điền] | [điền] |

- **Phase sau:** [điền] hoặc "Không có"
- **Lộ trình phase (L):**

| Phase | Chức năng | Điều kiện bắt đầu | Ghi chú |
|---|---|---|---|
| 1 (MVP) | [FR-001…FR-005] | BRD v1.0 được duyệt | |
| 2 | [FR-006…] | Phase 1 chạy ổn trên Production | |

### 1.6 AS-IS Business Process — Quy trình hiện tại (S)

| Bước | Ai thực hiện | Công việc | Công cụ / tài liệu | Thời gian / tần suất |
|---|---|---|---|---|
| 1 | [điền] | [điền] | [Zalo, Excel, giấy…] | [điền] |

[Sơ đồ quy trình nếu có: đặt ở 7.5 và dẫn link ở đây.]

### 1.7 Business Problems / Pain Points — Vấn đề hiện tại (S)

| ID | Vấn đề | Ở bước AS-IS | Ảnh hưởng (kèm số liệu) | Nguyên nhân gốc |
|---|---|---|---|---|
| PP-01 | [điền] | [2] | [điền: 8 lỗi mỗi tháng] | [điền] |

### 1.8 TO-BE Business Process — Quy trình mong muốn (S)

<!-- Hướng dẫn: mô tả quy trình nghiệp vụ sau khi có hệ thống, ở mức bước nghiệp vụ.
Tương tác chi tiết giữa tác nhân và hệ thống viết ở Use Case (2.2), không lặp lại ở đây. -->

| Bước | Ai thực hiện | Công việc | Hệ thống hỗ trợ (UC) | Thay đổi so với AS-IS |
|---|---|---|---|---|
| 1 | [điền] | [điền] | [UC-001] | [điền: bỏ bước nhập lại Excel] |

### 1.9 Gap Analysis — Phân tích khác biệt (S)

<!-- Hướng dẫn: mỗi PP-xx có ít nhất một dòng gap. Cách đóng gap: Hệ thống (UC/FR) / Thay đổi
quy trình / Đào tạo / Ngoài phạm vi. Gap "Ngoài phạm vi" phải khớp 1.5. -->

| # | Khía cạnh | AS-IS | TO-BE | Gap | Cách đóng gap | Giải quyết |
|---|---|---|---|---|---|---|
| G-01 | [điền: theo dõi ngày phép] | [Excel do HR nhập tay] | [Hệ thống tự trừ khi duyệt] | [Chưa có dữ liệu tập trung] | [Hệ thống: UC-002, FR-003] | [PP-01, BO-01] |

## PHẦN 2. BUSINESS REQUIREMENTS

### 2.1 Actors & Systems — Tác nhân và hệ thống

#### 2.1.1 Actors (S)

<!-- Hướng dẫn: tên tác nhân ghi đúng như nghiệp vụ gọi ("Trưởng ca", không tự đổi thành
"Manager") và dùng thống nhất ở mọi phần. Phạm vi dữ liệu: Của mình / Của team / Toàn bộ. -->

| Tác nhân | Loại | Vai trò & trách nhiệm | Mục đích sử dụng hệ thống | Quyền hạn & phạm vi thao tác | Phạm vi dữ liệu | Số lượng |
|---|---|---|---|---|---|---|
| [điền] | [Người dùng / Người duyệt / Quản trị / Tác vụ tự động] | [điền] | [điền] | [điền] | [Của mình] | [điền] |

#### 2.1.2 External Systems (S)

[Không tích hợp thì ghi "Không có".]

| Hệ thống | Mục đích | Dữ liệu trao đổi | Chiều | Tần suất | Cách kết nối | Đầu mối | Xử lý khi hệ thống ngoài lỗi |
|---|---|---|---|---|---|---|---|
| [điền] | [điền] | [điền] | [Vào / Ra / Hai chiều] | [điền] | [API / File / Thủ công] | [điền] | [điền] |

#### 2.1.3 System Components (L)

| Thành phần | Chức năng | Tác nhân sử dụng | Ghi chú |
|---|---|---|---|
| [điền: Cổng nhân viên, Trang quản trị, Tác vụ đồng bộ đêm] | [điền] | [điền] | [điền] |

### 2.2 Use Case / User Story — Kịch bản nghiệp vụ

<!-- Hướng dẫn: dựng từ tác nhân (2.1) và quy trình TO-BE (1.8), theo 6 bước:
1 xác định kịch bản (tác nhân muốn làm nghiệp vụ gì) → 2 tác nhân → 3 tiền điều kiện →
4 hậu điều kiện → 5 chuỗi sự kiện chính (luồng thành công) → 6 luồng thay thế và ngoại lệ.
Ngoại lệ phải ghi cả cách hệ thống phản hồi và trạng thái dữ liệu sau khi xảy ra lỗi,
không chỉ liệt kê tình huống. Quy mô S: đặc tả đầy đủ các UC của FR P0; M: mọi UC Phase 1;
L: Phase 1 đầy đủ, phase sau chỉ cần dòng trong danh sách. -->

#### 2.2.1 Use Case List (S)

| ID | Tên Use Case | Actor chính | Bước TO-BE | FR liên quan | Ưu tiên | Phase |
|---|---|---|---|---|---|---|
| UC-001 | [điền] | [điền] | [1–2] | [FR-001, FR-002] | [P0] | [1] |

#### 2.2.2 Use Case Specification (S)

**UC-001 — [điền: Tên Use Case]**

| Thành phần | Nội dung |
|---|---|
| Use Case ID | UC-001 |
| Use Case Name | [điền] |
| Actor | Chính: [điền]. Phụ: [điền hoặc "Không có"] |
| Preconditions | [điền: điều kiện phải đúng trước khi bắt đầu, ví dụ "Nhân viên đã đăng nhập; còn ít nhất 0,5 ngày phép"] |
| Postconditions | Thành công: [điền: trạng thái hệ thống và dữ liệu sau khi xong]. Thất bại: [điền: dữ liệu giữ nguyên trạng thái nào] |
| Truy vết | BO: [BO-01] · FR: [FR-001] · BR: [BR-001] · AC: [AC-001, AC-002] |

**Main Flow — Chuỗi sự kiện chính:**
1. [Actor] [điền: hành động]
2. Hệ thống [điền: phản hồi, kiểm tra theo BR-xxx]
3. [điền]

**Alternative Flow — Luồng thay thế:**
- **A1 (tại bước [2]):** [điền: điều kiện rẽ nhánh] → [điền: các bước] → quay lại bước [3] / kết thúc.

**Exception Flow — Ngoại lệ:**

| Mã | Tại bước | Tình huống | Hệ thống phản hồi | Trạng thái dữ liệu sau lỗi |
|---|---|---|---|---|
| E1 | [2] | [điền: thiếu trường bắt buộc] | [điền: báo lỗi tại trường, không gửi] | [điền: không tạo bản ghi; dữ liệu đã nhập giữ trên form] |

**User Story (tùy chọn):**
- **US-001** (thuộc UC-001): Là [tác nhân], tôi muốn [hành động] để [lợi ích].

### 2.3 Functional Requirements — Yêu cầu chức năng

#### 2.3.1 Functional List (S)

<!-- Hướng dẫn: chuyển từ Use Case. Mỗi FR ghi rõ ai làm, dữ liệu gì, kết quả gì; một FR có
thể phục vụ nhiều UC. Dự án L chia theo module, mỗi module một bảng. -->

| ID | Chức năng | Mô tả (ai làm, dữ liệu gì, kết quả gì) | REQ | UC | BO | Ưu tiên | Phase |
|---|---|---|---|---|---|---|
| FR-001 | [điền] | [điền] | [REQ-01] | [UC-001] | [BO-01] | [P0 / P1 / P2] | [1] |

#### 2.3.2 Workflow — Luồng xử lý & trạng thái (S)

[Quy mô S: chỉ đối tượng chính.] Đối tượng **[điền: Đơn nghỉ]**: [Nháp → Chờ duyệt → Đã duyệt / Từ chối / Đã huỷ]

| Từ trạng thái | Sang trạng thái | Ai / sự kiện | Điều kiện (BR) | FR |
|---|---|---|---|---|
| [Chờ duyệt] | [Đã duyệt] | [Quản lý trực tiếp bấm Duyệt] | [BR-001] | [FR-002] |

#### 2.3.3 Input / Output — Dữ liệu vào & ra (S)

**Đầu vào** (quy mô S: chỉ dữ liệu chính và trường bắt buộc):

| Đối tượng dữ liệu | Trường | Kiểu / định dạng | Bắt buộc | Ràng buộc | FR |
|---|---|---|---|---|---|
| [điền] | [điền] | [điền] | [Có / Không] | [điền] | [FR-001] |

**Đầu ra:**

| Đầu ra | Loại | Nội dung chính | Người nhận | FR |
|---|---|---|---|---|
| [điền] | [Màn hình / Báo cáo / Xuất file / Thông báo] | [điền] | [điền] | [FR-004] |

#### 2.3.4 System Behavior — Hành vi hệ thống (M)

<!-- Hướng dẫn: hệ thống phản hồi thế nào với từng sự kiện: kiểm tra dữ liệu, thông báo,
tác vụ tự động theo lịch, xử lý khi thao tác đồng thời. -->

| FR | Sự kiện / hành động | Hệ thống phản hồi | Thông báo (người nhận, kênh) |
|---|---|---|---|
| [FR-001] | [điền: nhân viên gửi đơn] | [điền: chuyển "Chờ duyệt"] | [Quản lý trực tiếp, email] |

#### 2.3.5 Authorization — Phân quyền (S)

| Chức năng / hành động | [Tác nhân 1] | [Tác nhân 2] | [Tác nhân 3] |
|---|---|---|---|
| FR-001 [điền] | ✅ (của mình) | ❌ | ✅ (toàn bộ) |

#### 2.3.6 Data Handling — Quy tắc tạo, đọc, cập nhật, xoá dữ liệu (M)

| Đối tượng dữ liệu | Tạo | Đọc | Cập nhật | Xoá | Lưu vết / lịch sử | Thời hạn lưu |
|---|---|---|---|---|---|---|
| [điền] | [ai, khi nào] | [ai, phạm vi] | [ai, ở trạng thái nào] | [mềm / cứng, ai, điều kiện] | [điền] | [điền] |

## PHẦN 3. BUSINESS RULES — QUY TẮC NGHIỆP VỤ (S)

<!-- Hướng dẫn: rà đủ các loại quy tắc: dữ liệu bắt buộc và định dạng, phân quyền, trạng thái
và chuyển trạng thái, tính toán và công thức, hạn mức và thời hạn, tính duy nhất (không trùng).
Có công thức thì bắt buộc có ví dụ số. Mỗi BR phải kiểm soát được ở phía hệ thống và có ít nhất
một AC ở Phần 5. BR không được mâu thuẫn với FR và TO-BE; phát hiện mâu thuẫn thì ghi vào 7.3. -->

| ID | Rule Name | Description | Condition | Expected Behavior | Exception | Ví dụ | Áp dụng cho |
|---|---|---|---|---|---|---|---|
| BR-001 | [Không vượt số ngày phép] | [Đơn phép năm không được vượt số ngày phép còn lại] | [Khi gửi hoặc duyệt đơn loại "Phép năm"] | [Chặn gửi / duyệt, báo "Không đủ ngày phép (còn X ngày)"] | [Nghỉ không lương không áp dụng] | [Còn 2 ngày, xin 3 ngày → chặn] | [FR-001, FR-002] |

## PHẦN 4. NON-FUNCTIONAL REQUIREMENTS — YÊU CẦU PHI CHỨC NĂNG

### 4.1 Quality Requirements — Yêu cầu chất lượng (S)

<!-- Hướng dẫn: viết đo được, kèm điều kiện đo (ISO/IEC 25010:2023). Quy mô S tối thiểu có
Performance (người dùng đồng thời), Security (dữ liệu nhạy cảm) và Compatibility (thiết bị);
nhóm không có yêu cầu riêng ghi "Theo chuẩn công ty". -->

| ID | Nhóm | Yêu cầu (đo được) | Điều kiện / cách đo | Ưu tiên |
|---|---|---|---|---|
| NFR-001 | Performance | [Tra cứu thông thường phản hồi trong ≤ 3 giây] | [50 người dùng đồng thời, dữ liệu 1 năm] | [P0] |
| NFR-002 | Security | [điền: dữ liệu nhạy cảm, mã hoá, nhật ký thao tác] | [điền] | |
| NFR-003 | Availability | [điền: giờ hoạt động, thời gian dừng cho phép] | [điền] | |
| NFR-004 | Scalability | [điền: số người dùng, khối lượng dữ liệu sau 1–3 năm] | [điền] | |
| NFR-005 | Reliability | [điền: sao lưu, khôi phục, không mất dữ liệu khi lỗi] | [điền] | |
| NFR-006 | Usability | [điền: ngôn ngữ, số bước tối đa cho thao tác chính] | [điền] | |
| NFR-007 | Compatibility | [điền: máy tính, điện thoại, trình duyệt] | [điền] | |

### 4.2 Platform Decisions — Ba quyết định nền tảng (S)

| Quyết định | Lựa chọn | Ghi chú |
|---|---|---|
| Lưu dữ liệu | [Có / Không] | |
| Đăng nhập | [Fado SSO / Tự đăng ký / Không cần] | |
| Lưu ảnh, tệp | [Có (loại, dung lượng tối đa) / Không] | |

### 4.3 Legacy Data, Backup & Retention — Dữ liệu cũ, sao lưu, lưu trữ (M)

[điền: dữ liệu cũ cần chuyển, khối lượng, định dạng; tần suất sao lưu; thời hạn lưu trữ theo quy định]

## PHẦN 5. ACCEPTANCE CRITERIA — TIÊU CHÍ NGHIỆM THU

### 5.1 Acceptance Criteria by Requirement — Theo từng yêu cầu (S)

<!-- Hướng dẫn: viết theo Given – When – Then. Mỗi FR P0 có ít nhất một AC thành công và một AC
thất bại hoặc ngoại lệ; mỗi BR có ít nhất một AC; FR P1, P2 tối thiểu một AC. "Then" ghi kết quả
quan sát được (màn hình, thông báo, trạng thái dữ liệu) với con số cụ thể. AC đánh số liên tục. -->

| ID | FR | Tình huống | Given (điều kiện ban đầu) | When (hành động) | Then (kết quả mong đợi) | BR |
|---|---|---|---|---|---|---|
| AC-001 | FR-001 | [Gửi đơn hợp lệ] | [Nhân viên đã đăng nhập, còn 5 ngày phép] | [Gửi đơn phép năm 2 ngày] | [Đơn ở trạng thái "Chờ duyệt"; quản lý trực tiếp nhận email] | — |
| AC-002 | FR-001 | [Vượt số ngày còn lại] | [Nhân viên còn 2 ngày phép] | [Gửi đơn phép năm 3 ngày] | [Hệ thống chặn, báo "Không đủ ngày phép (còn 2 ngày)"; không tạo đơn] | BR-001 |

Kịch bản nhiều bước có thể viết thêm dạng Gherkin ngay dưới bảng:

```gherkin
# AC-001 — FR-001 Gửi đơn hợp lệ
Given nhân viên đã đăng nhập và còn 5 ngày phép
When nhân viên gửi đơn phép năm 2 ngày
Then đơn ở trạng thái "Chờ duyệt"
And quản lý trực tiếp nhận email thông báo
```

### 5.2 Overall Acceptance — Nghiệm thu tổng thể (M)

- **Người nghiệm thu:** [điền, theo từng nhóm chức năng]
- **Môi trường và dữ liệu thử:** [điền]
- **Điều kiện go-live:** [điền: 100% AC của FR P0 đạt; không còn lỗi mức Cao; UAT với từng tác nhân]
- **Đo mục tiêu sau go-live:** [điền: BO-xx đo khi nào, ai đo]

## PHẦN 6. ASSUMPTIONS & CONSTRAINTS — GIẢ ĐỊNH VÀ RÀNG BUỘC

### 6.1 Assumptions — Giả định (S)

<!-- Hướng dẫn: liệt kê TOÀN BỘ nội dung gắn [Giả định] trong BRD. Số dòng ở đây phải bằng
số nhãn [Giả định] trong tài liệu. -->

| ID | Giả định | Ở mục | Ảnh hưởng nếu sai | Người xác nhận |
|---|---|---|---|---|
| A-01 | [điền] | [2.3.1 FR-003] | [điền] | [điền] |

### 6.2 Constraints — Ràng buộc (S)

| ID | Loại | Ràng buộc | Ảnh hưởng |
|---|---|---|---|
| C-01 | [Kỹ thuật / Nghiệp vụ / Pháp lý / Thời gian / Ngân sách / Nguồn lực] | [điền: ví dụ "Dùng stack và hạ tầng chuẩn của công ty (Next.js, PostgreSQL, Coolify), đăng nhập Fado SSO"] | [điền] |

### 6.3 Dependencies — Phụ thuộc (M)

| Phụ thuộc vào | Nội dung | Cần trước | Đầu mối |
|---|---|---|---|
| [điền: hệ thống, người, quyết định, dữ liệu bên ngoài] | [điền] | [điền: mốc] | [điền] |

### 6.4 Risks — Rủi ro (M)

| ID | Rủi ro | Khả năng (C / TB / T) | Tác động (C / TB / T) | Nguyên nhân | Hướng xử lý | Người theo dõi |
|---|---|---|---|---|---|---|
| R-01 | [điền] | | | [điền] | [điền] | [điền] |

### 6.5 Feasibility Summary — Đánh giá khả thi (S)

<!-- Hướng dẫn: tóm tắt từ PROPOSAL §1.4 (FDVC-S01 §V), không đánh giá lại từ đầu. Lý do duy nhất để
ngưng là không qua Gate 0 pháp lý; khi đó không lập BRD. Không tự đặt số liệu MOV hay đơn giá.
Yêu cầu có kết luận "Khả thi có điều kiện" ghi điều kiện vào 6.2 hoặc 6.3. -->

**Gate 0 — Pháp lý:** Đạt — [điền: mục đích hợp pháp, dữ liệu xử lý có căn cứ]

| Khía cạnh | Phía tổ chức thụ hưởng | Phía dự án | Đánh giá |
|---|---|---|---|
| Kinh tế | [điền: BO-xx hiện tại → mục tiêu] | [điền: chi phí, thu hồi vốn N tháng hoặc [Chưa xác nhận]] | [Đạt / Có điều kiện / Chưa đạt] |
| Vận hành | [điền] | [điền] | |
| Kỹ thuật | [điền] | [điền: NN% vibecode; phần cần trợ giúp] | |
| Kế hoạch | [điền] | [điền] | |
| Chính trị – xã hội | [điền] | [điền] | |
| **Kết luận** | | | **Triển khai được** — điều kiện: [điền] |

### 6.6 Estimation — Ước lượng sơ bộ (S)

| Hạng mục | Chi tiết | Công sức | Mức (A–E) | Làm được bằng vibecode |
|---|---|---|---|---|
| [Khởi tạo, đăng nhập, phân quyền] | [điền] | [phiên / man-days] | [A] | [95%] |
| [FR-001 …] | [điền] | | | |
| **Tổng Phase 1 / Toàn bộ phạm vi** | | [điền] | | [NN%] |

Đây là ước tính sơ bộ, được xem lại sau khi SYSTEM_DESIGN hoàn thành.

## PHẦN 7. APPENDIX / GLOSSARY — PHỤ LỤC

### 7.1 Glossary — Thuật ngữ nghiệp vụ (S)

| Thuật ngữ | Định nghĩa trong dự án này |
|---|---|
| [điền: Khách VIP] | [điền: khách mua trên 50 triệu đồng trong một năm] |

### 7.2 Abbreviations — Từ viết tắt (M)

| Viết tắt | Đầy đủ |
|---|---|
| [điền] | [điền] |

### 7.3 Open Questions — Câu hỏi còn mở (S)

| ID | Câu hỏi | Liên quan | Ai trả lời | Hạn | Ảnh hưởng nếu chưa rõ | Chặn Phase 1? |
|---|---|---|---|---|---|---|
| Q-01 | [điền] | [FR-003] | [điền] | [điền] | [điền] | [Có / Không] |

[Không còn câu hỏi thì ghi "Không có".]

### 7.4 Traceability Matrix — Ma trận truy vết (S)

<!-- Hướng dẫn: mỗi FR một dòng. Ô trống ở cột REQ, UC, BO hoặc AC là lỗi cần sửa trước khi duyệt.
BR không xuất hiện ở dòng nào là BR thừa hoặc thiếu FR; REQ trong phạm vi mà không có dòng nào là
yêu cầu bị bỏ sót. Đây là ảnh chụp tại phiên bản BRD; bản sống (thêm cột Design, Code, Test và lịch
sử thay đổi) nằm ở docs/TRACEABILITY.md theo FDVC-S05. -->

| REQ | FR | Chức năng | UC | BO | BR | AC | NFR |
|---|---|---|---|---|---|---|
| REQ-01 | FR-001 | [điền] | UC-001 | BO-01 | BR-001 | AC-001, AC-002 | NFR-001 |

### 7.5 References & Diagrams — Tài liệu tham chiếu, sơ đồ (M)

- [điền: phiếu đề xuất FDVC-T08, biên bản họp, quy chế, biểu mẫu đang dùng, sơ đồ AS-IS / TO-BE]

### 7.6 Revision History & Approval — Lịch sử phiên bản, phê duyệt (S)

| Phiên bản | Ngày | Người sửa | Nội dung |
|---|---|---|---|
| 0.1 | DD/MM/YYYY | [điền] | Bản Draft đầu tiên |

| Họ tên | Vai trò | Chữ ký | Ngày |
|---|---|---|---|
| [điền] | Người duyệt nghiệp vụ | | |
| [điền] | Technical Supporter | | |
