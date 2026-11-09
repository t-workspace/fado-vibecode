---
title: Requirements Elicitation Process
doc_id: FDVC-D02
audience: Technical Supporter (internal, không gửi cho user)
author: Thuan
version: 1.2
created: 2026-11-05
updated: 2026-11-09
status: Released
language: vi
related: [FDVC-G01 §3, FDVC-D04, FDVC-D05, FDVC-R03 BA Assistant, FDVC-T03 SPEC]
---

# REQUIREMENTS ELICITATION PROCESS

> **Purpose:** chuyển business need của user thành một `SPEC.md` đủ rõ để AI agent implement đúng việc, đúng scope, đúng mức feasibility.

## 0. Role Principles

- **User nắm business insight tốt hơn Supporter.** Supporter không tranh luận nghiệp vụ mà đặt câu hỏi để làm rõ.
- **Supporter chịu trách nhiệm ba lớp tư duy:**
  - *Product thinking:* giải quyết đúng problem, đúng target user, đo được success metrics.
  - *System thinking:* nhận diện product category và các core capabilities user dễ bỏ sót.
  - *Architecture thinking:* feasible, secure, vận hành và maintain được.
- Supporter không chép nguyên lời user thành requirement, và không để AI tự mở rộng scope.

```
B0 Stakeholder Profiling → B1 Elicitation → B2 Consolidation & Scope Baseline → B3 Handoff to Implementation
```

## 1. B0 — Stakeholder & Product Profiling

Trước khi hỏi về feature, xác định rõ đang hỗ trợ ai và đang làm loại sản phẩm gì.

| Dimension | Values | Impact |
|---|---|---|
| Technical proficiency | Non-technical / Technical | Non-technical: Supporter giữ toàn bộ technical decision, AI giao tiếp bằng plain language. Technical: user tự review `DESIGN.md` |
| Customer type | Individual / Business | Quyết định authentication strategy (FDVC-D05) và documentation level (FDVC-D04) |
| User scope | Trong công ty / Có user ngoài công ty | Trong công ty: self-deploy lên Coolify, dùng Fado SSO. Có user ngoài công ty: out of scope FDVC (FDVC-D05 §5), ghi nhận BRD rồi chuyển đội phát triển |
| User tier (internal) | BOD / Department manager / Staff | BOD: dashboard, reporting, full data visibility, ít thao tác. Manager: approval, team monitoring. Staff: data entry hằng ngày, cần nhanh và mobile-first |
| Product type | Software (Web app, PWA) / Tool / Skill | Default là Web app. PWA khi cần dùng như app trên điện thoại. Desktop hoặc native app chỉ khi có lý do bắt buộc |

**Product vision check:** kết thúc B0, Supporter phải trả lời được ba câu: product thuộc loại nào, target user là ai, success trông như thế nào.

## 2. B1 — Elicitation Methods

| Method | Use when | Output | Pros | Cons |
|---|---|---|---|---|
| **1. Direct interview** | Level Green; individual hoặc team nhỏ; user sắp xếp được 30 phút | Requirements draft → AI sinh `SPEC.md` gọn | Nhanh, nắm được context | Phụ thuộc kỹ năng interview của Supporter |
| **2. Questionnaire (Quiz)** | Nhiều user cùng dạng nhu cầu; khó xếp lịch; cần chuẩn hoá input | Bộ câu trả lời → AI sinh `SPEC.md` gọn | Chuẩn hoá, user tự làm trong 10 phút | Khó khai thác edge case, cần follow-up |
| **3. AI BA Assistant** | Level Yellow hoặc Red; cần BRD và estimate | BRD → Human review nhanh → `SPEC.md` | Đầy đủ, có estimate, risk, open questions | BRD dài, phải review kỹ các mục `[Giả định]` |

### 2.1 Method 1 — Direct Interview

1. Goal statement một câu.
2. User roles và job-to-be-done: ai dùng, làm gì, làm xong thấy gì.
3. As-is process và pain points: đang dùng công cụ gì, mất bao lâu, sai ở đâu.
4. Sample data: 3–5 dòng thật đã ẩn thông tin nhạy cảm.
5. Ba foundation decisions: data persistence, authentication, file storage.
6. Ghi draft theo khung dưới, gửi AI sinh `SPEC.md` (P-03, P-04).

```markdown
# Requirements Draft — [Tên project]
Requester: [tên, bộ phận] · Date: [YYYY-MM-DD] · Supporter: [tên]
Profile (B0): [non-tech/tech] · [individual/business] · [internal/out-of-scope] · [BOD/manager/staff] · [Web app/PWA/Tool/Skill]
Goal: [một câu]
User roles: [role — số lượng — việc chính]
As-is process: [mô tả] · Pain points: [mô tả, kèm số liệu nếu có]
Requested features: [liệt kê theo lời user]
Data: [entity và field chính] · Legacy data migration: [có/không, nguồn]
Authentication: [Strategy 1 / 1A] · File storage: [có/không] · Integrations: [không / tên hệ thống]
Constraints: [deadline, quy định, hạ tầng] · Feasibility level dự kiến: [1–4]
Open questions: [liệt kê]
```

### 2.2 Method 2 — Questionnaire

Gửi questionnaire cho user (Google Form, file hoặc chat). Các câu đánh dấu ★ là input trực tiếp cho feasibility assessment (§5). Câu hỏi giữ plain language vì người trả lời là business user.

| # | Question | Options |
|---|---|---|
| 1 | Sản phẩm giúp bạn làm việc gì? | Trả lời một câu |
| 2 ★ | Ai sẽ dùng? | Chỉ tôi · Nhân viên bộ phận tôi · Nhiều bộ phận · Khách hàng hoặc đối tác bên ngoài (→ out of scope, P-15) |
| 3 ★ | Khoảng bao nhiêu người dùng? | 1 · 2–20 · 21–50 · 51–500 · Trên 500 |
| 4 | Hiện bạn đang làm việc này bằng gì? | Excel, Google Sheets · Giấy tờ · Email, Zalo · Phần mềm khác: ___ |
| 5 ★ | Sản phẩm có cần ghi nhớ thông tin không? | Không · Có, ít · Có, nhiều và cần báo cáo |
| 6 ★ | Mỗi người được thấy dữ liệu thế nào? | Ai cũng thấy hết · Chỉ thấy của mình · Quản lý thấy của cả đội · Phức tạp hơn: ___ |
| 7 | Có bước duyệt không? | Không · Một cấp · Nhiều cấp |
| 8 | Có tải ảnh hoặc tệp lên không? | Không · Ảnh · Tài liệu, chứng từ |
| 9 | Có cần gửi thông báo không? | Không · Email · Telegram, Zalo · Trong ứng dụng |
| 10 ★ | Có cần kết nối với hệ thống khác không? | Không · Có: ___ · Không rõ |
| 11 ★ | Có liên quan tới tiền, thanh toán hoặc dữ liệu nhạy cảm không? | Không · Có: ___ |
| 12 | Dùng chủ yếu trên thiết bị nào? | Máy tính · Điện thoại · Cả hai |
| 13 | Có cần xuất báo cáo hoặc Excel không? | Không · Có: ___ |
| 14 | Bạn mong có bản dùng thử khi nào? | ___ |
| 15 | Ví dụ dữ liệu, biểu mẫu, ảnh chụp đang dùng | Dán hoặc đính kèm |

**Mapping sang SPEC:** câu 2–3 → §3 User Roles; 5, 8, 13 → §8 Data; 6–7 → §3, §7 Business Rules; 9–12 → §10 Non-functional Requirements.

### 2.3 Method 3 — AI BA Assistant

Vận hành theo [references/ba-assistant/README.md](../references/ba-assistant/README.md). Sau khi có BRD, Supporter review nhanh trước khi chuyển thành `SPEC.md`:

- [ ] In-scope và out-of-scope (BRD §2.4) khớp với nhu cầu thật.
- [ ] Mọi mục `[Giả định]` đã được user xác nhận hoặc loại bỏ.
- [ ] Role & permission matrix (BRD §4.3) rõ từng role và data scope.
- [ ] Business rules (BRD §4.4) có ví dụ số cụ thể.
- [ ] Open questions (BRD §7) có owner và deadline trả lời.
- [ ] Estimate phù hợp với delivery model thực tế (vibecode hay dev team).

## 3. B2 — Consolidation & Scope Baseline

| Item | Checkpoint | `SPEC.md` section |
|---|---|---|
| Consolidation | Đã gộp mọi nguồn: interview, questionnaire, BRD, tài liệu đính kèm? | Toàn bộ |
| Review | User đã đọc lại và xác nhận bằng lời của chính họ? | Frontmatter `status` |
| Revision | Mọi conflict đã được user chốt, không do Supporter tự chọn? | §12 |
| Scope | Phase 1 tối đa 5 feature P0? Out-of-scope đã ghi rõ? | §4 |
| Constraints | Deadline, budget, hạ tầng bắt buộc (Coolify, Fado SSO), compliance | §10 |
| Limitations | Điều chấp nhận chưa hỗ trợ ở Phase 1 (offline mode, two-way sync…) | §4 |
| Boundaries | Ngưỡng concurrent users, file size, data volume | §10 |

### 3.1 Scope Control Rules (Anti Over-scope)

1. Mọi đề xuất của AI phải được gán priority P0, P1 hoặc P2. Chỉ P0 vào Phase 1.
2. Feature không có trong scope được ghi vào `BACKLOG.md` mục "Idea Parking Lot", không implement.
3. Change request giữa chừng: Supporter đánh giá lại feasibility, user approve, cập nhật `SPEC.md` rồi mới implement.
4. Danh sách core capabilities ở §4 là checklist để **hỏi**, không phải để **build hết**.
5. Ưu tiên giải pháp đơn giản nhất đáp ứng P0: export Excel trước dashboard, single-level approval trước multi-level, web app trước native app.

### 3.2 Implementation Approach

Kết thúc B2, Supporter chốt và ghi vào `SPEC.md` hoặc `DESIGN.md`: product type, feasibility level, authentication strategy (FDVC-D05), file storage, documentation level (FDVC-D04), milestones của Phase 1, reviewer và các approval gate.

## 4. Product Classification

User thường mô tả bằng danh sách feature, trong khi thực chất đó là một product category đã có tên. Mỗi category kéo theo core capabilities mà user dễ quên nhắc.

| Signals in user's description | Product category | Core capabilities to ask |
|---|---|---|
| Đăng bài, sửa bài, gắn ảnh, duyệt trước khi hiển thị | CMS | Content model, content lifecycle (draft, review, published), versioning, media management, taxonomy, author/reviewer roles |
| Lưu khách hàng, ghi lại từng lần liên hệ, giao việc chăm sóc | CRM | Contact management, interaction history, sales pipeline, task & reminder, ownership-based access, reporting |
| Nhận đơn, theo dõi trạng thái, quản lý tồn | Order & inventory management | Order status, stock level, inbound/outbound history, Excel export, RBAC |
| Bán hàng online, giỏ hàng, thanh toán | E-commerce | Product catalog, cart & checkout, order management, promotion, payment (bắt buộc technical review) |
| Gửi đề nghị, quản lý duyệt một hoặc nhiều cấp | Approval workflow | Request form, approval chain, status tracking, notification, audit trail |
| Thu thập thông tin từ nhân viên, phòng ban rồi xem lại | Form & response management | Duplicate prevention, anti-spam, data export, personal data protection |
| Xem số liệu, biểu đồ, báo cáo | Dashboard & reporting | Data sources, time-range filters, data access control, export |
| Khoá học, học viên, bài kiểm tra | LMS | Course management, enrollment, progress tracking, assessment, certification |
| Đặt lịch, giữ chỗ, đặt phòng | Booking system | Availability, reservation, conflict prevention, reminder, cancellation policy |
| Kho, mua, bán, kế toán, nhân sự liên thông | ERP | Integrated modules, master data, department-based access, consolidated reporting |
| Gom dữ liệu nhiều nguồn, làm sạch, chia sẻ | Data management platform | Data ingestion, data cleansing & normalization, access control, audit log, export |

> Product kết hợp nhiều category (ví dụ CMS + CRM) thường ở level Yellow trở lên: chia phase theo từng category. ERP luôn ở level Red.

## 5. Feasibility Assessment

Dùng ma trận sáu factor tại **FDVC-G01 mục 3** (cùng ngưỡng), quy đổi sang bốn level:

| Level | Condition | Vibecode feasibility (estimate) | Supporter action |
|---|---|---|---|
| **1 · Green** | Mọi factor ở cột "Tự làm được" | 70–100% | User tự làm theo FDVC-G01; Supporter hỗ trợ on-demand |
| **2 · Yellow** | Có factor ở cột "Làm theo giai đoạn" | 50–70% | Build MVP nhỏ, chia phase; review `DESIGN.md` và authorization trước khi dùng production data |
| **3 · Red** | Có factor ở cột "Cần hỗ trợ kỹ thuật" | 20–50% | Co-design từ đầu; dùng Method 3 (BRD); cân nhắc chuyển dev team |
| **4 · Not feasible** | Vi phạm pháp luật hoặc security policy, hoặc không thực hiện được với nguồn lực hiện có | — | Từ chối, giải thích lý do, đề xuất phương án thay thế nếu có |

**Risk amplifiers** (cân nhắc nâng một level): deadline gấp; legacy data lớn cần migrate; business process chưa thống nhất giữa các bộ phận.

## 6. B3 — Definition of Ready

Chỉ chuyển sang Bước 3 của user (project docs setup, build prototype) khi đủ:

- [ ] `SPEC.md` đã được user approve.
- [ ] Đã ghi feasibility level và rationale.
- [ ] Đã chốt authentication strategy và có dùng file storage hay không.
- [ ] Đã chọn documentation level theo project scale (FDVC-D04 §3).
- [ ] Phase 1 tối đa 5 feature P0, mỗi feature có acceptance criteria.
- [ ] Không còn open question blocking Phase 1.
- [ ] Đã xác định approver và point of contact phía user.

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản phát hành đầu tiên |
| 1.1 | 2026-11-05 | Thuan | Đổi tên file, heading tiếng Anh, chuẩn hoá thuật ngữ chuyên ngành; bổ sung mapping questionnaire sang SPEC |
| 1.2 | 2026-11-09 | Thuan | Chuyển sang cấu trúc FDVC (mã tài liệu, đường dẫn mới); chỉ phục vụ nội bộ Fado: User scope thay Deployment scope, Strategy 1/1A |
