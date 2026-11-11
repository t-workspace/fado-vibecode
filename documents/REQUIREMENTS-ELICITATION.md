---
title: Requirements Elicitation Process
doc_id: FDVC-D02
audience: Technical Supporter (internal, không gửi cho user)
author: Thuan
version: 1.7
created: 2026-11-05
updated: 2026-11-11
status: Released
language: vi
related: [FDVC-G01 §3, FDVC-D04, FDVC-D05, FDVC-R03 BA Assistant, FDVC-S04 BRD, FDVC-S01 §V]
---

# REQUIREMENTS ELICITATION PROCESS

> **Purpose:** chuyển business need của user thành yêu cầu đủ rõ (`PROPOSAL.md`, rồi `BRD.md`) để thiết kế và để AI agent implement đúng việc, đúng scope, đúng mức feasibility.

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
| Technical proficiency | Non-technical / Technical | Non-technical: Supporter giữ toàn bộ technical decision, AI giao tiếp bằng plain language. Technical: user tự review `SYSTEM_DESIGN.md` |
| Customer type | Individual / Business | Quyết định authentication strategy (FDVC-D05) và documentation level (FDVC-D04) |
| User scope | Trong công ty / Có user ngoài công ty | Trong công ty: self-deploy lên Coolify, dùng Fado SSO. Có user ngoài công ty: vẫn lập BRD đầy đủ và chấm % (§5); phần dành cho người ngoài là mức D, đội phát triển làm chính (FDVC-D05 §5), phần nội bộ chấm như bình thường |
| User tier (internal) | BOD / Department manager / Staff | BOD: dashboard, reporting, full data visibility, ít thao tác. Manager: approval, team monitoring. Staff: data entry hằng ngày, cần nhanh và mobile-first |
| Product type | Software (Web app, PWA) / Tool / Skill | Default là Web app. PWA khi cần dùng như app trên điện thoại. Desktop hoặc native app chỉ khi có lý do bắt buộc |

**Product vision check:** kết thúc B0, Supporter phải trả lời được ba câu: product thuộc loại nào, target user là ai, success trông như thế nào.

## 2. B1 — Elicitation Methods

| Method | Use when | Output | Pros | Cons |
|---|---|---|---|---|
| **1. Direct interview** | Level Green; individual hoặc team nhỏ; user sắp xếp được 30 phút | Requirements draft → AI lập `PROPOSAL.md` gọn (`handle-requirements`) | Nhanh, nắm được context | Phụ thuộc kỹ năng interview của Supporter |
| **2. Questionnaire (Quiz)** | Nhiều user cùng dạng nhu cầu; khó xếp lịch; cần chuẩn hoá input | Bộ câu trả lời → AI lập `PROPOSAL.md` gọn | Chuẩn hoá, user tự làm trong 10 phút | Khó khai thác edge case, cần follow-up |
| **3. AI BA Assistant** | Level Yellow hoặc Red; cần BRD và estimate | BRD → Human review nhanh → `SYSTEM_DESIGN.md` (`design-docs`) | Đầy đủ, có estimate, risk, open questions | BRD dài, phải review kỹ các mục `[Giả định]` |

### 2.1 Method 1 — Direct Interview

1. Goal statement một câu.
2. User roles và job-to-be-done: ai dùng, làm gì, làm xong thấy gì.
3. As-is process và pain points: đang dùng công cụ gì, mất bao lâu, sai ở đâu.
4. Sample data: 3–5 dòng thật đã ẩn thông tin nhạy cảm.
5. Ba foundation decisions: data persistence, authentication, file storage.
6. Ghi draft theo khung dưới, gửi AI lập `PROPOSAL.md` bằng skill `handle-requirements`.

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
Constraints: [deadline, quy định, hạ tầng] · Khả năng làm được dự kiến: [NN% · Green/Yellow/Red] (§5)
Open questions: [liệt kê]
```

### 2.2 Method 2 — Questionnaire

Gửi questionnaire cho user (Google Form, file hoặc chat). Các câu đánh dấu ★ là input trực tiếp cho feasibility assessment (§5). Câu hỏi giữ plain language vì người trả lời là business user.

| # | Question | Options |
|---|---|---|
| 1 | Sản phẩm giúp bạn làm việc gì? | Trả lời một câu |
| 2 ★ | Ai sẽ dùng? | Chỉ tôi · Nhân viên bộ phận tôi · Nhiều bộ phận · Khách hàng hoặc đối tác bên ngoài (→ vẫn lập BRD, phần cho người ngoài mức D; P-15) |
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

**Mapping sang BRD:** câu 2–3 → 2.1.1 Actors; 5, 8, 13 → 2.3.3 Input / Output; 6–7 → 2.3.5 Authorization, Phần 3 Business Rules; 9–12 → Phần 4 Non-functional Requirements.

### 2.3 Method 3 — AI BA Assistant

Vận hành theo [references/ba-assistant/README.md](../references/ba-assistant/README.md). Sau khi có BRD, Supporter review nhanh trước khi chuyển sang thiết kế (`design-docs`):

- [ ] In-scope và out-of-scope (BRD §2.4) khớp với nhu cầu thật.
- [ ] Mọi mục `[Giả định]` đã được user xác nhận hoặc loại bỏ.
- [ ] Role & permission matrix (BRD §4.3) rõ từng role và data scope.
- [ ] Business rules (BRD §4.4) có ví dụ số cụ thể.
- [ ] Open questions (BRD §7) có owner và deadline trả lời.
- [ ] Estimate phù hợp với delivery model thực tế (vibecode hay dev team).
- [ ] Có % khả năng làm được cho Phase 1 và toàn bộ scope (BRD §1, §7.1); mỗi hạng mục có mức A–E; hạng mục C, D có người làm.
- [ ] Mọi phần user nêu có mặt trong BRD (Phase 1 hoặc Phase sau); out-of-scope chỉ gồm thứ user xác nhận không cần.

## 3. B2 — Consolidation & Scope Baseline

| Item | Checkpoint | `BRD.md` section |
|---|---|---|
| Consolidation | Đã gộp mọi nguồn: interview, questionnaire, BRD, tài liệu đính kèm? | Toàn bộ |
| Review | User đã đọc lại và xác nhận bằng lời của chính họ? | Frontmatter `status` |
| Revision | Mọi conflict đã được user chốt, không do Supporter tự chọn? | 7.3 |
| Scope | Phase 1 tối đa 5 feature P0? Out-of-scope đã ghi rõ? | 1.5 |
| Constraints | Deadline, budget, hạ tầng bắt buộc (Coolify, Fado SSO), compliance | 6.2 |
| Limitations | Điều chấp nhận chưa hỗ trợ ở Phase 1 (offline mode, two-way sync…) | 1.5, 6.2 |
| Boundaries | Ngưỡng concurrent users, file size, data volume | 4.1 |

### 3.1 Scope Control Rules (Anti Over-scope)

1. Mọi đề xuất của AI phải được gán priority P0, P1 hoặc P2. Chỉ P0 vào Phase 1.
2. Feature không có trong scope được ghi vào `BACKLOG.md` mục "Idea Parking Lot", không implement.
3. Change request giữa chừng: Supporter đánh giá lại feasibility, user approve, cập nhật BRD (`generate-docs`) và thiết kế (`design-docs`) rồi mới implement.
4. Danh sách core capabilities ở §4 là checklist để **hỏi**, không phải để **build hết**.
5. Ưu tiên giải pháp đơn giản nhất đáp ứng P0: export Excel trước dashboard, single-level approval trước multi-level, web app trước native app.

### 3.2 Implementation Approach

Kết thúc B2, Supporter chốt và ghi vào `BRD.md` (quyết định nền tảng 4.2) và `SYSTEM_DESIGN.md`: product type, feasibility level, authentication strategy (FDVC-D05), file storage, documentation level (FDVC-D04), milestones của Phase 1, reviewer và các approval gate.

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

## 5. Feasibility Assessment — Khả năng làm được (%)

**Nguyên tắc:** feasibility đánh giá theo căn cứ, không theo cảm tính (quy tắc gốc: FDVC-S01 §V). Lý do **duy nhất** để ngưng là không qua Legal Gate (§5.0). Mọi dự án còn lại, từ nhỏ đến lớn, đều triển khai được tuỳ nhu cầu và giới hạn cho phép: được phân tích thành PROPOSAL (FDVC-S02), đánh giá khả thi **theo từng yêu cầu** trên năm khía cạnh (kinh tế, vận hành, kỹ thuật, kế hoạch, chính trị – xã hội) từ hai phía tổ chức thụ hưởng và dự án, và chấm **% khả năng làm được bằng vibecode**: bao nhiêu phần công sức user cùng AI làm được, phần còn lại ai làm. Scope lớn, % thấp hay payback chậm không phải lý do bỏ phân tích — scope càng lớn càng cần PROPOSAL đầy đủ để chia phase và chia người làm. Phương pháp chi tiết (dùng chung với skill `handle-requirements`): `skills/handle-requirements/references/feasibility.md`.

### 5.0 Legal Gate và giá trị dự án

**Legal Gate (bắt buộc ngưng).** Kiểm tra ngay khi biết mục đích dự án. Mục đích hoặc core function thuộc nhóm: quân sự, quốc phòng, vũ khí; bí mật nhà nước, an ninh quốc gia; lừa đảo, gian lận; hàng hoá, dịch vụ bị cấm (cờ bạc, rửa tiền, đa cấp bất chính…); thu thập, mua bán dữ liệu cá nhân trái phép hoặc giám sát lén; tấn công hệ thống; xâm phạm sở hữu trí tuệ; hoặc vi phạm pháp luật khác → **ngưng**: không lập BRD, không chấm %, không build prototype; ghi nhận và báo người phụ trách. Danh sách và ví dụ đầy đủ: FDVC-S01 §V.1.

- Xét theo mục đích, không theo từ khoá. Dự án hợp pháp có một chức năng sai luật → không ngưng, chấm chức năng đó mức E (§5.1).
- Chưa rõ mục đích → hỏi lại; vẫn chưa rõ → Supporter quyết định (cùng pháp chế nếu cần). AI không tự cho qua.

**Năm khía cạnh khả thi, xét từ hai phía** (ghi PROPOSAL §1.4, tóm tắt ở Charter §4 và BRD 6.5; chi tiết FDVC-S01 §V.2–V.5):

| Khía cạnh | Phía tổ chức thụ hưởng | Phía dự án |
|---|---|---|
| Kinh tế | MOV: vấn đề nào giảm, hiện tại → mục tiêu | Công sức, chi phí, payback (Nhanh ≤ 6 · Trung bình ≤ 12 · Chậm > 12 tháng) |
| Vận hành | Người dùng, thiết bị, mức thay đổi quy trình | Hạ tầng chuẩn công ty, hỗ trợ sau go-live |
| Kỹ thuật | Dữ liệu, hệ thống cần kết nối | Mức A–E, % vibecode (§5.1–5.3) |
| Kế hoạch | Mốc mong muốn, thời gian tham gia nghiệm thu | Ước lượng, phase, người làm |
| Chính trị – xã hội | Ảnh hưởng tới người, quy định | Pháp lý, dữ liệu cá nhân, bảo mật |

Mỗi yêu cầu kết luận **Khả thi** / **Khả thi có điều kiện** (ghi điều kiện, ai đáp ứng) / **Cần điều chỉnh** (kèm phương án thay thế). Supporter cung cấp đơn giá giờ công, đơn giá man-day và chi phí vận hành để tính payback; AI không tự đặt. Payback Chậm không làm ngưng dự án mà đưa vào prioritization: chọn Phase 1 có MOV rõ và lợi ích lớn nhất.

### 5.1 Chấm từng hạng mục

Liệt kê toàn bộ hạng mục trong scope (mọi feature `FR-xxx` ở mọi phase, cộng setup, auth/RBAC, từng integration, legacy data migration, notification, deploy), mỗi hạng mục một mức:

| Mức | Dấu hiệu | Vibecode làm được (giá trị tính) |
|---|---|---|
| **A — Làm trực tiếp** | CRUD, form, list, report đơn giản, Excel export, approval 1–2 cấp, in-app/email notification, Fado SSO theo `init-project` | 90–100% (95%) |
| **B — Làm được, Supporter review** | Data-scope RBAC, công thức tiền / tồn kho / hoa hồng, approval nhiều cấp có rẽ nhánh, import legacy data, dữ liệu nhạy cảm, dashboard nhiều nguồn | 70–85% (75%) |
| **C — Supporter co-build** | Integration có API, two-way sync, real-time, trên 500 concurrent users, file lớn, scheduled job phức tạp | 40–60% (50%) |
| **D — Dev team làm chính** | Online payment, native app, user ngoài công ty (§1 User scope), hệ thống cũ không API, AI/ML riêng, nghiệp vụ chuẩn mực chuyên ngành (kế toán, y tế) | 10–30% (20%) |
| **E — Cần điều chỉnh yêu cầu** | Dự án đã qua Legal Gate, nhưng dạng hiện tại của hạng mục vi phạm pháp luật hoặc security policy | 0% ở dạng hiện tại; đề xuất cách điều chỉnh rồi chấm lại theo A–D |

### 5.2 Tính và quy đổi

`Khả năng = Σ(% × công sức) / Σ công sức`, công sức lấy điểm giữa estimate (phiên hoặc man-days). Tính riêng **Phase 1** và **toàn bộ scope**. **Risk amplifiers** trừ 5 điểm mỗi yếu tố, tối đa 20: deadline gấp; legacy data lớn cần migrate; business process chưa thống nhất giữa các bộ phận; từ 3 open question ảnh hưởng scope. Làm tròn 5%.

| Khả năng (Phase 1) | Level | Supporter action |
|---|---|---|
| 85–100% | **1 · Green** | User tự làm theo FDVC-G01; Supporter hỗ trợ on-demand |
| 70–84% | **1 · Green** | User tự làm; Supporter review các hạng mục mức B trước khi dùng production data |
| 50–69% | **2 · Yellow** | Chia phase, Phase 1 gom hạng mục A, B; review `SYSTEM_DESIGN.md` (§3 phân quyền); co-design hạng mục C |
| 30–49% | **3 · Red** | Co-design từ đầu; dùng Method 3 (BRD); vibecode làm hạng mục A, B, phần C, D giao Supporter hoặc dev team |
| Dưới 30% | **3 · Red** | Vibecode làm prototype để chốt nghiệp vụ và các hạng mục A; dev team build sản phẩm chính với BRD làm input |

Mọi đánh giá kèm 1–3 cách **nâng %** (Excel import/export thay integration, one-way thay two-way sync, single-level approval trước, nhân viên gửi link/QR thanh toán thay payment gateway cho khách, PWA thay native app) và % sau khi đổi; user quyết định có đổi không.

## 6. B3 — Definition of Ready

Chỉ chuyển sang Bước 3 của user (project docs setup, build prototype) khi đủ:

- [ ] `PROPOSAL.md` Verified; `PROJECT_CHARTER.md` Approved; `BRD.md` v1.0 Baseline; `SYSTEM_DESIGN.md` đã được Supporter duyệt, `STYLE_DESIGN.md` đã được user duyệt.
- [ ] Legal Gate Đạt; mỗi yêu cầu có phương án và kết luận khả thi theo năm khía cạnh hai phía; đã ghi MOV, payback hoặc `[Chưa xác nhận]` (§5.0).
- [ ] Đã ghi % khả năng làm được, level và rationale (§5).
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
| 1.3 | 2026-11-09 | Thuan | §5 chấm khả năng làm được theo % (mức A–E từng hạng mục, có trọng số công sức), bỏ level "Not feasible"; scope lớn hoặc có user ngoài công ty vẫn lập BRD đầy đủ; thêm checklist % vào §2.3, §6 |
| 1.4 | 2026-11-10 | Thuan | Thêm §5.0 Legal Gate (lý do duy nhất để ngưng) và đánh giá giá trị dự án (MOV, SWOT, payback) theo FDVC-S01 §V; mức E chỉ áp dụng cho dự án đã qua Legal Gate; thêm dòng checklist §6 |
| 1.5 | 2026-11-11 | Thuan | Trỏ số mục BRD theo chuẩn FDVC-S03 (giá trị dự án ở mục 6.5, ID `FR-xxx`) |
| 1.6 | 2026-11-11 | Thuan | §5: đánh giá khả thi theo từng yêu cầu trên năm khía cạnh từ hai phía (thay SWOT), kết quả ghi PROPOSAL; Definition of Ready thêm PROPOSAL Verified, Charter Approved, BRD Baseline; skill `handle-requirements` |
| 1.7 | 2026-11-11 | Thuan | Bỏ `SPEC.md`: đầu ra khai thác là PROPOSAL rồi BRD; mapping questionnaire và checklist B2 trỏ số mục BRD; thiết kế ở `SYSTEM_DESIGN.md`, `STYLE_DESIGN.md` |
