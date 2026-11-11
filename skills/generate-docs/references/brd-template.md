# BRD Template

Cấu trúc BRD 7 phần theo chuẩn FDVC-S04 (`sdlc/01-plan/BRD.md`), co giãn theo ba quy mô. BRD chi tiết hoá từng `REQ-xx` của PROPOSAL đã Verified thành UC, FR, BR, NFR, AC; không thêm yêu cầu mà PROPOSAL không có (nguồn từng mục ở [mapping.md](mapping.md)). Mỗi mục có nhãn: **[S]** có ở mọi quy mô, **[M]** từ cỡ vừa, **[L]** chỉ khi tiệm cận lớn. Mục có nhãn cao hơn quy mô dự án thì **bỏ hẳn** (giữ nguyên số của các mục còn lại để ID không lệch); mục thuộc quy mô mà không có nội dung thì ghi `Không áp dụng — [lý do]`, đừng để trống. Dự án S thường dài 2–4 trang, M 5–10 trang, L 10–18 trang.

Giữ nguyên số mục và heading: chúng được dùng để map sang `SYSTEM_DESIGN.md` và để đối chiếu với sản phẩm thật sau khi deploy.

## Mục lục
- Ba câu hỏi BRD phải trả lời
- Quy ước ID và truy vết
- Template
- Ghi chú điền từng mục
- Ví dụ BRD quy mô S rút gọn

---

## Ba câu hỏi BRD phải trả lời

| Phần | Câu hỏi | Người làm và AI dùng để |
|---|---|---|
| Phần 2 Business Requirements | Cần xây dựng cái gì? | Xây dựng |
| Phần 3 Business Rules | Phải tuân thủ những quy tắc nào? | Ràng buộc; phải thành logic kiểm soát phía hệ thống, không chỉ ẩn nút |
| Phần 5 Acceptance Criteria | Làm sao biết đã làm đúng? | Kiểm thử, nghiệm thu |

Thứ tự viết: Phần 1 → 2.1 Actors & Systems → 2.2 Use Case → 2.3 Functional Requirements → Phần 3 → Phần 4 → Phần 5 → Phần 6, 7.

## Quy ước ID và truy vết

| ID | Đối tượng | Mục |
|---|---|---|
| `REQ-01` | Yêu cầu gốc trong PROPOSAL §1.2, giữ nguyên ID | 2.3.1, 7.4 |
| `BO-01` | Business Objective (mục tiêu đo được, cấp "Business Requirement" khi truy vết), giữ ID của PROPOSAL | 1.3 |
| `PP-01` | Pain point | 1.7 |
| `UC-001` | Use Case (`US-001` cho User Story tùy chọn, luôn thuộc một UC) | 2.2 |
| `FR-001` | Functional Requirement | 2.3 |
| `BR-001` | Business Rule | 3 |
| `NFR-001` | Non-functional Requirement | 4.1 |
| `AC-001` | Acceptance Criterion, đánh số liên tục toàn tài liệu | 5.1 |
| `A-01`, `C-01`, `R-01` | Assumption, Constraint, Risk | 6 |
| `Q-01` | Câu hỏi còn mở | 7.3 |

Ba nguyên tắc tự kiểm tra trước khi ghi file:
- **Traceability:** mỗi REQ trong phạm vi có ít nhất một FR hoặc NFR; mỗi FR có ít nhất một REQ, một UC, một BO và một AC; mỗi BR áp dụng cho ít nhất một FR và có AC kiểm chứng. Bảng 7.4 không có ô trống ở cột UC, BO, AC.
- **Consistency:** BR không mâu thuẫn với FR và TO-BE; tên tác nhân, trạng thái, thuật ngữ thống nhất toàn tài liệu.
- **Testability:** mỗi AC có điều kiện và kết quả kiểm chứng được, có con số cụ thể.

---

## Template

````markdown
---
title: BRD — [Tên sản phẩm]
version: 0.1
status: Draft — chờ review
scale: S | M | L
feasibility: NN% · Xanh | Vàng | Đỏ
requester: [Tên — email]
source_proposal: "PROPOSAL.md v1.0 — Verified [ngày] bởi [Technical Supporter]"
created: [YYYY-MM-DD]
updated: [YYYY-MM-DD]
standard: FDVC-S04
---

# BRD — [Tên sản phẩm]

## PHẦN 1. ĐẶC TẢ YÊU CẦU DỰ ÁN

### 1.1 Introduction — Giới thiệu tài liệu [S]
- **Mục đích tài liệu:** [Một câu: BRD đặc tả yêu cầu nghiệp vụ của … làm cơ sở cho thiết kế hệ thống, kiểm thử và nghiệm thu]
- **Phạm vi tài liệu:** [Quy trình, bộ phận, phase BRD bao phủ]

| Mục | Nội dung |
|---|---|
| Người yêu cầu | [Tên — email] |
| Tài liệu nguồn | PROPOSAL v[1.0] (Verified), PROJECT_CHARTER v[1.0] |
| Người duyệt / stakeholder chính | [Tên, vai trò] hoặc [Chưa xác nhận] |
| Mốc thời gian mong muốn | [...] hoặc [Chưa xác nhận] |
| Quy mô | [S / M / L] — [một câu lý do, ví dụ "8 chức năng, 3 vai trò, 1 tích hợp"] |
| Khả năng làm được bằng vibecode | [NN%] ([Xanh / Vàng / Đỏ]) — Phase 1: [NN%] · Toàn bộ: [NN%] — [một câu lý do; chi tiết ở 6.6] |

### 1.2 Business Background — Bối cảnh nghiệp vụ [S]
- **Bối cảnh & lý do thực hiện lúc này:** [S: 2–3 câu. M, L: 3–5 câu. Chỉ dựa trên thông tin thật.]
- **Hậu quả nếu không làm:** [...] [M]
- **Hồ sơ dự án:** Phạm vi sử dụng [Nội bộ / Bên ngoài] · Loại sản phẩm [Web / PWA / Tool] · Loại hệ thống [VD: Quy trình phê duyệt + Báo cáo] [M]

### 1.3 Business Objectives — Mục tiêu kinh doanh [S]
| ID | Mục tiêu | Chỉ số đo (MOV) | Hiện tại | Mục tiêu | Đo khi nào | Giải quyết |
|---|---|---|---|---|---|---|
| BO-01 | [VD: rút ngắn tổng hợp báo cáo tuần] | [giờ tổng hợp mỗi tuần] | [2 ngày] | [2 giờ] | [sau 1 tháng chạy thật] | [PP-01] |

### 1.4 Stakeholders & Actors — Các bên liên quan [S]
| Bên liên quan | Vai trò với dự án | Quyền quyết định |
|---|---|---|
| [Trưởng phòng …] | [Duyệt nghiệp vụ] | [Duyệt phạm vi, nghiệm thu] |

| Nhóm người dùng | Số lượng | Việc chính | Mức quen công nghệ |
|---|---|---|---|

### 1.5 Project Scope — Phạm vi dự án [S]
- **Trong phạm vi:** [...]
- **Ngoài phạm vi:** [... — chỉ những gì user xác nhận không cần; quan trọng để AI không tự làm thêm]
- **Phase sau:** [...] (phần lớn hoặc khó đặt ở đây và vẫn được phân tích, không đẩy ra ngoài phạm vi)

**Lộ trình phase** [L]
| Phase | Chức năng | Điều kiện bắt đầu | Ghi chú |
|---|---|---|---|
| 1 (MVP) | FR-001…FR-005 | BRD v1.0 được duyệt | |
| 2 | FR-006… | Phase 1 chạy ổn trên Production | |

### 1.6 AS-IS Business Process — Quy trình hiện tại [S]
> S: 2–4 bước ngắn. M, L: đủ từng bước.

| Bước | Ai làm | Công việc | Công cụ | Thời gian / tần suất |
|---|---|---|---|---|

### 1.7 Business Problems / Pain Points [S]
| ID | Vấn đề | Ở bước AS-IS | Ảnh hưởng (kèm số liệu nếu có) |
|---|---|---|---|
| PP-01 | [...] | [2] | [...] |

### 1.8 TO-BE Business Process — Quy trình mong muốn [S]
> Bước nghiệp vụ sau khi có hệ thống và kết quả thay đổi. Thao tác chi tiết với hệ thống viết ở 2.2, không lặp ở đây.

| Bước | Ai làm | Công việc | Hệ thống hỗ trợ (UC) | Thay đổi so với AS-IS |
|---|---|---|---|---|

### 1.9 Gap Analysis — Phân tích khác biệt [S]
> Mỗi PP-xx có ít nhất một dòng. S: 2–4 dòng.

| # | AS-IS | TO-BE | Cách đóng gap | Giải quyết |
|---|---|---|---|---|
| G-01 | [Excel nhập tay] | [Hệ thống tự tính] | [Hệ thống: UC-002, FR-003] / [Đổi quy trình] / [Ngoài phạm vi] | [PP-01, BO-01] |

## PHẦN 2. BUSINESS REQUIREMENTS

### 2.1 Actors & Systems

#### 2.1.1 Actors [S]
| Tác nhân | Vai trò & trách nhiệm | Mục đích sử dụng | Quyền hạn & phạm vi thao tác | Xem được dữ liệu của |
|---|---|---|---|---|
| [Tên role đúng như user gọi] | [...] | [...] | [...] | Chỉ của mình / Của team / Toàn bộ |

#### 2.1.2 External Systems [S]
[Không tích hợp thì ghi "Không có".]

| Hệ thống | Mục đích | Dữ liệu | Chiều | Tần suất | Có API? | Đầu mối |
|---|---|---|---|---|---|---|

#### 2.1.3 System Components [L]
| Thành phần | Chức năng | Tác nhân sử dụng |
|---|---|---|

### 2.2 Use Case / User Story

#### 2.2.1 Use Case List [S]
| ID | Tên Use Case | Actor | FR liên quan | Ưu tiên | Phase |
|---|---|---|---|---|---|
| UC-001 | [...] | [...] | FR-001, FR-002 | P0 | 1 |

#### 2.2.2 Use Case Specification [S]
> S: đặc tả đầy đủ các UC của FR P0. M: mọi UC Phase 1. L: Phase 1 đầy đủ; phase sau chỉ cần dòng ở 2.2.1.

**UC-001 — [Tên]**

| Thành phần | Nội dung |
|---|---|
| Actor | Chính: [...]. Phụ: [...] |
| Preconditions | [Điều kiện phải đúng trước khi bắt đầu] |
| Postconditions | Thành công: [trạng thái dữ liệu]. Thất bại: [dữ liệu giữ nguyên ở đâu] |
| Truy vết | BO-01 · FR-001 · BR-001 · AC-001, AC-002 |

*Main Flow:*
1. [Actor] [...]
2. Hệ thống [...]

*Alternative Flow:*
- **A1 (bước 2):** [điều kiện] → [các bước] → quay lại bước 3 / kết thúc

*Exception Flow:*
| Mã | Bước | Tình huống | Hệ thống phản hồi | Trạng thái dữ liệu sau lỗi |
|---|---|---|---|---|
| E1 | 2 | [Thiếu ngày nghỉ] | [Báo lỗi tại trường, không gửi] | [Không tạo đơn; dữ liệu đã nhập giữ trên form] |

*User Story (tùy chọn):* **US-001** — Là [tác nhân], tôi muốn [...] để [...].

### 2.3 Functional Requirements

#### 2.3.1 Functional List [S]
> L: chia theo module, mỗi module một bảng.

| ID | Chức năng | Mô tả (ai làm, dữ liệu gì, kết quả gì) | REQ | UC | BO | Ưu tiên | Phase |
|---|---|---|---|---|---|---|
| FR-001 | [...] | [...] | REQ-01 | UC-001 | BO-01 | P0 | 1 |

#### 2.3.2 Workflow — Trạng thái & chuyển trạng thái [S]
> S: chỉ đối tượng chính, một dòng. M, L: bảng.

[Đối tượng]: [Nháp → Chờ duyệt → Đã duyệt / Từ chối]

| Từ | Sang | Ai / sự kiện | Điều kiện (BR) | FR |
|---|---|---|---|---|

#### 2.3.3 Input / Output [S]
> S: chỉ dữ liệu chính và trường bắt buộc.

| Dữ liệu | Trường chính | Bắt buộc | Ràng buộc | FR |
|---|---|---|---|---|

**Đầu ra:** [màn hình, báo cáo, xuất file — kèm FR]

#### 2.3.4 System Behavior — Phản hồi & thông báo [M]
| FR | Sự kiện | Hệ thống phản hồi | Thông báo (người nhận, kênh, nội dung chính) |
|---|---|---|---|

#### 2.3.5 Authorization — Phân quyền [S]
| Chức năng / hành động | [Role 1] | [Role 2] |
|---|---|---|
| FR-001 [...] | ✅ (của mình) | ❌ |

#### 2.3.6 Data Handling — Tạo, đọc, sửa, xoá [M]
| Dữ liệu | Tạo | Đọc | Sửa (ai, ở trạng thái nào) | Xoá (mềm / cứng, ai) | Lưu lịch sử |
|---|---|---|---|---|---|

## PHẦN 3. BUSINESS RULES [S]
| ID | Rule Name | Description | Condition | Expected Behavior | Exception | Ví dụ | Áp dụng cho |
|---|---|---|---|---|---|---|---|
| BR-001 | [Ngưỡng duyệt] | [Đơn trên 10 triệu phải có quản lý duyệt] | [Khi tổng tiền > 10.000.000đ] | [Chuyển "Chờ duyệt", gửi quản lý] | [Không có] | [12 triệu → Chờ duyệt; 9,5 triệu → tự duyệt] | FR-003 |

## PHẦN 4. NON-FUNCTIONAL REQUIREMENTS

### 4.1 Quality Requirements [S]
> S: tối thiểu NFR-001 Performance (người dùng đồng thời), NFR-002 Security (dữ liệu nhạy cảm), NFR-007 Compatibility (thiết bị); nhóm khác ghi "Theo chuẩn công ty" hoặc bỏ dòng. M, L: đủ 7 nhóm.

| ID | Nhóm | Yêu cầu (đo được) | Điều kiện đo |
|---|---|---|---|
| NFR-001 | Performance | [Tra cứu thông thường ≤ 3 giây] | [50 người dùng đồng thời] |
| NFR-002 | Security | [Dữ liệu nhạy cảm, nhật ký thao tác] | |
| NFR-003 | Availability | | |
| NFR-004 | Scalability | | |
| NFR-005 | Reliability | | |
| NFR-006 | Usability | [Ngôn ngữ, UX đặc biệt] | |
| NFR-007 | Compatibility | [Máy tính / điện thoại / trình duyệt] | |

### 4.2 Platform Decisions — Ba quyết định nền tảng [S]
| Quyết định | Lựa chọn | Ghi chú |
|---|---|---|
| Lưu dữ liệu | Có / Không | |
| Đăng nhập | Fado SSO / Tự đăng ký / Không cần | |
| Lưu ảnh, tệp | Có (loại, dung lượng) / Không | |

### 4.3 Legacy Data, Backup & Retention [M]
[Dữ liệu cũ cần chuyển, sao lưu, thời hạn lưu trữ.]

## PHẦN 5. ACCEPTANCE CRITERIA

### 5.1 Acceptance Criteria [S]
> Mỗi FR P0: ít nhất một AC thành công và một AC thất bại / ngoại lệ. Mỗi BR: ít nhất một AC. FR P1, P2: tối thiểu một AC.

| ID | FR | Tình huống | Given | When | Then | BR |
|---|---|---|---|---|---|---|
| AC-001 | FR-001 | [Thành công] | [Điều kiện ban đầu] | [Hành động] | [Kết quả quan sát được] | — |
| AC-002 | FR-001 | [Thất bại] | [...] | [...] | [...] | BR-001 |

### 5.2 Overall Acceptance — Nghiệm thu tổng thể [M]
- **Người nghiệm thu:** [...]
- **Điều kiện go-live:** [100% AC của FR P0 đạt; UAT với từng role]
- **Đo mục tiêu:** [BO-xx đo khi nào]

## PHẦN 6. ASSUMPTIONS & CONSTRAINTS

### 6.1 Assumptions — Giả định [S]
[Liệt kê TOÀN BỘ nội dung gắn [Giả định] trong BRD.]

| ID | Giả định | Ở mục | Ảnh hưởng nếu sai |
|---|---|---|---|
| A-01 | [...] | [2.3.1 FR-003] | [...] |

### 6.2 Constraints — Ràng buộc [S]
| ID | Loại | Ràng buộc |
|---|---|---|
| C-01 | Kỹ thuật | [Stack và hạ tầng chuẩn công ty; Fado SSO nếu nội bộ] |
| C-02 | [Nghiệp vụ / Pháp lý / Thời gian / Ngân sách / Nguồn lực] | [...] |

### 6.3 Dependencies — Phụ thuộc [M]
| Phụ thuộc vào | Nội dung | Cần trước | Đầu mối |
|---|---|---|---|

### 6.4 Risks — Rủi ro & hướng xử lý [M]
| ID | Rủi ro | Mức độ | Nguyên nhân | Hướng xử lý |
|---|---|---|---|---|

### 6.5 Feasibility — Đánh giá khả thi [S]
> Chép tóm tắt từ PROPOSAL §1.4, không đánh giá lại. Yêu cầu "Khả thi có điều kiện" ghi điều kiện vào 6.2 hoặc 6.3.

**Gate pháp lý:** Đạt — [một câu: mục đích hợp pháp, dữ liệu xử lý có căn cứ]

| Khía cạnh | Phía tổ chức thụ hưởng | Phía dự án | Đánh giá |
|---|---|---|---|
| Kinh tế | [BO-01: hiện tại → mục tiêu] | [chi phí; thu hồi vốn N tháng / [Chưa xác nhận]] | Đạt / Có điều kiện / Chưa đạt |
| Vận hành | [...] | [...] | |
| Kỹ thuật | [...] | [NN% vibecode; phần cần trợ giúp] | |
| Kế hoạch | [...] | [...] | |
| Chính trị – xã hội | [...] | [...] | |
| **Kết luận** | | | **Triển khai được** — điều kiện: [...] |

### 6.6 Estimation — Ước lượng sơ bộ & khả năng làm được [S]
[Chép bảng ước lượng của PROPOSAL §1.5 (cột Mức A–E và % vibecode, dòng tổng Phase 1 và Toàn bộ phạm vi, mức tự tin), đổi tên hạng mục từ REQ-xx sang FR-xxx tương ứng. Không ước lượng lại; nếu phân rã làm lộ thêm công sức đáng kể thì ghi vào câu hỏi mở cho Technical Supporter.]

- **Phần vibecode làm được:** [...]
- **Phần cần Technical Supporter / đội phát triển:** [hạng mục — ai làm] hoặc "Không có"
- **Cách nâng khả năng:** [1–3 đề xuất kèm % sau khi đổi] hoặc "Không cần"

## PHẦN 7. APPENDIX / GLOSSARY

### 7.1 Glossary — Thuật ngữ nghiệp vụ [S]
| Thuật ngữ | Định nghĩa trong dự án này |
|---|---|

[Không có thuật ngữ riêng thì ghi "Không có". S: ghi luôn từ viết tắt vào bảng này.]

### 7.2 Abbreviations — Từ viết tắt [M]
| Viết tắt | Đầy đủ |
|---|---|

### 7.3 Open Questions — Câu hỏi còn mở [S]
| ID | Câu hỏi | Liên quan | Ai trả lời | Ảnh hưởng nếu chưa rõ | Chặn Phase 1? |
|---|---|---|---|---|---|
| Q-01 | | FR-003 | | | Có / Không |

[Không còn câu hỏi thì ghi "Không có".]

### 7.4 Traceability Matrix — Ma trận truy vết [S]
| REQ | FR | UC | BO | BR | AC | NFR |
|---|---|---|---|---|---|---|
| REQ-01 | FR-001 | UC-001 | BO-01 | BR-001 | AC-001, AC-002 | — |

### 7.5 References — Tài liệu tham chiếu, sơ đồ [M]
[Phiếu đề xuất, biểu mẫu, file mẫu user gửi, sơ đồ AS-IS / TO-BE.]

### 7.6 Revision History — Lịch sử phiên bản [S]
| Version | Ngày | Người sửa | Thay đổi |
|---|---|---|---|
| 0.1 | [YYYY-MM-DD] | generate-docs | Bản Draft đầu tiên, sinh từ PROPOSAL v[1.0] |
````

---

## Ghi chú điền từng mục

- **Frontmatter `scale` và `feasibility`:** chép từ PROPOSAL, ví dụ `85% · Xanh`. Không bao giờ ghi "không khả thi": phần khó nhất cũng có % và người làm.
- **ID:** không đánh lại số khi xoá hoặc sắp xếp lại. Chức năng bị bỏ thì để nguyên ID, ghi "Bỏ — [lý do]" ở cột mô tả.
- **1.3 và 6.5:** BO-xx giữ đúng ID và số liệu của PROPOSAL; không bịa số liệu MOV hay đơn giá. Thu hồi Chậm vẫn ghi BRD đầy đủ.
- **2.3.1:** một REQ có thể thành nhiều FR (REQ-03 → FR-005, FR-006); một FR có thể phục vụ nhiều REQ. REQ loại Chất lượng thành NFR ở Phần 4; REQ loại Ràng buộc thành C-xx ở 6.2 hoặc BR ở Phần 3.
- **1.8 so với 2.2:** TO-BE mô tả bước nghiệp vụ và kết quả thay đổi; Use Case mô tả thao tác giữa tác nhân và hệ thống. Hai mục không lặp nhau.
- **2.1.1 và 2.3.5:** ghi tên role đúng như user gọi (VD "Trưởng ca", không tự đổi thành "Manager") và dùng đúng tên đó ở mọi phần.
- **2.2.2 Exception Flow:** mỗi ngoại lệ ghi đủ ba ý: tình huống, hệ thống phản hồi gì, dữ liệu ở trạng thái nào sau lỗi. Chỉ liệt kê tình huống là chưa đạt.
- **Phần 3:** quy tắc có công thức bắt buộc có ví dụ số. Rà đủ các loại: dữ liệu bắt buộc, phân quyền, trạng thái, tính toán, hạn mức và thời hạn, không trùng lặp. Quy tắc nào mâu thuẫn với FR hoặc TO-BE thì hỏi user, không tự chọn.
- **Phần 5:** AC viết kiểm tra được bằng tay, "Then" là kết quả quan sát được (màn hình, thông báo, trạng thái dữ liệu), ví dụ *"Then quản lý trực tiếp nhận thông báo trong ứng dụng"*. Tránh câu mơ hồ kiểu *"hệ thống chạy nhanh"*.
- **6.1** là nơi kiểm tra cuối: đếm số nhãn `[Giả định]` trong BRD, mục này phải có đủ.
- **7.4** dựng sau cùng, từ 2.3.1, Phần 3 và Phần 5. Ô trống ở cột UC, BO hoặc AC là lỗi phải sửa trước khi ghi file.

---

## Ví dụ BRD quy mô S rút gọn

Trích đoạn minh hoạ mức chi tiết của quy mô S (đăng ký nghỉ phép, 1 phòng 15 người):

```markdown
## 2.3.1 Functional List
| ID | Chức năng | Mô tả | REQ | UC | BO | Ưu tiên | Phase |
|---|---|---|---|---|---|---|---|
| FR-001 | Gửi đơn nghỉ | Nhân viên chọn ngày, loại nghỉ, lý do → đơn ở trạng thái "Chờ duyệt" | REQ-01 | UC-001 | BO-01 | P0 | 1 |
| FR-002 | Duyệt đơn | Trưởng phòng xem đơn chờ duyệt, bấm Duyệt hoặc Từ chối kèm lý do | REQ-02 | UC-002 | BO-01 | P0 | 1 |
| FR-003 | Xem ngày phép còn lại | Nhân viên xem số ngày đã nghỉ và còn lại trong năm | REQ-03 | UC-001 | BO-02 | P0 | 1 |
| FR-004 | Xuất Excel tháng | Trưởng phòng xuất danh sách nghỉ theo tháng | REQ-04 | UC-003 | BO-02 | P1 | 1 |

## PHẦN 3. BUSINESS RULES
| ID | Rule Name | Description | Condition | Expected Behavior | Exception | Ví dụ | Áp dụng cho |
|---|---|---|---|---|---|---|---|
| BR-001 | Không vượt ngày phép | Đơn phép năm không vượt số ngày còn lại | Khi gửi đơn loại "Phép năm" | Chặn gửi, báo "Không đủ ngày phép (còn X ngày)" | Nghỉ không lương không áp dụng | Còn 2 ngày, xin 3 ngày → chặn | FR-001 |
| BR-002 | Không trùng ngày | Không gửi đơn trùng ngày với đơn đã duyệt hoặc đang chờ | Khi gửi đơn | Chặn gửi, chỉ ra đơn bị trùng | Không có | Đã có đơn 05/12 → xin 05/12 bị chặn | FR-001 |

## 5.1 Acceptance Criteria
| ID | FR | Tình huống | Given | When | Then | BR |
|---|---|---|---|---|---|---|
| AC-001 | FR-001 | Gửi hợp lệ | Còn 5 ngày phép | Gửi đơn phép năm 2 ngày | Đơn "Chờ duyệt"; trưởng phòng nhận thông báo | — |
| AC-002 | FR-001 | Vượt ngày phép | Còn 2 ngày phép | Gửi đơn phép năm 3 ngày | Báo "Không đủ ngày phép (còn 2 ngày)"; không tạo đơn | BR-001 |
| AC-003 | FR-001 | Trùng ngày | Có đơn đã duyệt ngày 05/12 | Gửi đơn ngày 05/12 | Báo lỗi trùng ngày, không tạo đơn | BR-002 |
| AC-004 | FR-002 | Từ chối thiếu lý do | Có đơn "Chờ duyệt" | Bấm Từ chối, bỏ trống lý do | Không cho lưu, yêu cầu nhập lý do | — |
| AC-005 | FR-003 | Tính ngày còn lại | Quỹ 12 ngày [Giả định], đã duyệt 4 ngày | Mở trang ngày phép | Hiển thị còn 8 ngày | BR-001 |
| AC-006 | FR-004 | Xuất tháng | Tháng 12 có 6 đơn đã duyệt, 1 đơn bị từ chối | Trưởng phòng xuất Excel tháng 12 | File có đúng 6 dòng đơn đã duyệt | — |

## 6.6 Estimation
| Hạng mục | Chi tiết | Phiên | Mức | Vibecode làm được |
|---|---|---|---|---|
| Khởi tạo | Next.js, Fado SSO, database | 1–2 | A | 95% |
| FR-001 Gửi đơn nghỉ | Form + BR-001, BR-002 | 1–2 | A | 95% |
| FR-002 Duyệt đơn | Duyệt / từ chối kèm lý do | 1 | A | 95% |
| FR-003 Ngày phép còn lại | Công thức BR-001 | 1 | B | 75% |
| FR-004 Xuất Excel | Theo tháng | 1 | A | 95% |
| Thử nghiệm & chỉnh sửa | ~40% | 2–3 | A | 95% |
| **Tổng** | | **7–10 phiên ≈ 2–3 tuần** | | **95%** (🟢 Xanh) |

## 7.4 Traceability Matrix
| REQ | FR | UC | BO | BR | AC | NFR |
|---|---|---|---|---|---|---|
| REQ-01 | FR-001 | UC-001 | BO-01 | BR-001, BR-002 | AC-001, AC-002, AC-003 | — |
| REQ-02 | FR-002 | UC-002 | BO-01 | — | AC-004 | — |
| REQ-03 | FR-003 | UC-001 | BO-02 | BR-001 | AC-005 | — |
| REQ-04 | FR-004 | UC-003 | BO-02 | — | AC-006 | — |
```

(Tổng % có trọng số theo điểm giữa số phiên: (7,5×95 + 1×75) / 8,5 ≈ 93% → làm tròn 95%.)
