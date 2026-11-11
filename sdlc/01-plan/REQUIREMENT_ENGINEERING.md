---
title: Requirements Engineering — Ứng xử với yêu cầu
doc_id: FDVC-S01
audience: Product Manager, Business Analyst, Tech Lead, QA
author: Thuan
version: 1.3
created: 2026-11-10
updated: 2026-11-11
status: Released
language: vi
related: [FDVC-S02 Proposal, FDVC-S03 Project Charter, FDVC-S04 BRD, FDVC-S05 Traceability, FDVC-D01 Delivery Workflow, FDVC-D02 Requirements Elicitation, FDVC-T04 System Design]
---

# REQUIREMENTS ENGINEERING — ỨNG XỬ VỚI YÊU CẦU

## I. Overview & Scope

Tài liệu chuẩn hóa cách tiếp cận **Requirements Engineering (RE)** cho đội phát triển sản phẩm: kế thừa **Requirements Management (RM)** và **Requirements Development (RD)** của CMMI, cải tiến bằng Agile, DevOps và công cụ AI. Đối tượng sử dụng là Product Manager (PM), Business Analyst (BA), Tech Lead và QA.

**Nguyên tắc chủ đạo:** giữ nguyên *"what & why"* (hiểu vấn đề, cam kết có cân nhắc, kiểm chứng, truy vết), đổi *"how"* (chốt dần, tự động hóa, kiểm chứng bằng dữ liệu thật, AI hỗ trợ soạn thảo và đối chiếu).

**Cơ sở tham chiếu:** CMMI-L2-RM và CMMI-L3-RD, ISO/IEC/IEEE 29148 (thay thế IEEE 1233), ISO/IEC 25010:2023.

## II. Foundation: RM & RD theo CMMI

Các nguyên lý sau vẫn đúng, độc lập với phương pháp phát triển.

1. **Requirements Understanding:** xác định gốc của yêu cầu ở *problem domain* (vấn đề bất biến của nghiệp vụ), không chỉ ở lời stakeholder; hiểu môi trường business, operation và development.
2. **Feasibility Analysis:** xét năm chiều: economic, operational, technical, schedule và socio-political (hiệu ứng lề).
3. **Commitment & Negotiation:** đàm phán win-win giữa Measurable Organizational Value (MOV) và chi phí; cam kết bằng Baseline Project Plan (BPP).
4. **Tracking & Oversight, Change Control:** ngăn lệch giữa yêu cầu và việc thực hiện; mọi thay đổi được nhận biết, đánh giá tác động và kiểm soát (Configuration Management).
5. **Requirements Decomposition:** phân rã User, System (Product) rồi Component requirements; phát triển Functional Requirements (FR) và Non-Functional Requirements (NFR) đồng thời.
6. **Validation & Verification:** validation (đúng thứ cần làm) và verification (đúng cách làm), bằng peer review, inspection, prototype.
7. **Requirements Quality:** mạch lạc, nhất quán (consistency), truy vết được (traceability), phủ đủ (coverage); truyền đạt theo tiêu chí SMART.

## III. Improvements: Agile, DevOps & AI

Sáu thay đổi so với cách làm tuần tự truyền thống.

1. **Hypothesis-driven requirements:** yêu cầu là giả thuyết cần kiểm chứng; chuyển từ chốt sớm sang *progressive commitment*, hợp đồng theo giai đoạn hoặc theo outcome.
2. **Continuous validation:** bổ sung acceptance test chạy được (BDD), canary release, A/B test và telemetry bên cạnh review và inspection.
3. **Automated traceability & living documentation:** truy vết tự động qua chuỗi requirement → issue → commit → pull request → test → release; tài liệu nhẹ, sống cùng mã nguồn.
4. **Measurable NFR:** diễn đạt NFR bằng SLO/SLI và fitness function; cập nhật mô hình chất lượng theo ISO/IEC 25010:2023.
5. **Lớp yêu cầu mới:** AI/ML requirements (chất lượng dữ liệu, độ chính xác, fairness, explainability, model drift), security và privacy by design, requirement evolution sau phát hành.
6. **Spec-driven development với AI:** khi AI sinh mã, đặc tả và acceptance criteria là hợp đồng giữa người và AI, nên chất lượng yêu cầu càng quan trọng.

## IV. Integrated RE Process

Bảy bước dưới đây tạo thành một vòng lặp liên tục; mỗi bước nêu phần kế thừa, phần cải tiến và chỗ AI hỗ trợ PM.

```
1 Elicitation → 2 Feasibility → 3 Commitment → 4 Specification → 5 Validation → 6 Change Control → 7 Operation
      ↑                                                                                                │
      └──────────────────────────────── feedback loop (dữ liệu vận hành) ──────────────────────────────┘
```

| Bước | Kế thừa (CMMI RM/RD) | Cải tiến (Agile/DevOps) | Công cụ AI hỗ trợ PM |
|---|---|---|---|
| **1. Elicitation & Understanding** | Tìm gốc ở problem domain; hiểu môi trường business, operation, development | Thêm product analytics và voice of customer | Tổng hợp phỏng vấn, ticket, review thành theme có trích dẫn gốc; gợi ý câu hỏi còn thiếu |
| **2. Feasibility Analysis** | Năm khía cạnh: economic, operational, technical, schedule, socio-political, xét từ hai phía; quy tắc quyết định ở §V | Kiểm chứng bằng spike, PoC, experiment nhỏ | Dựng risk register, so sánh giải pháp tương tự, mô hình chi phí sơ bộ |
| **3. Commitment & Prioritization** | Negotiation win-win, MOV so với chi phí, BPP | Progressive commitment, roadmap theo outcome | So sánh phương án theo RICE, WSJF; soạn tài liệu đàm phán |
| **4. Specification & Decomposition** | User, System, Component requirements; FR + NFR; SMART | User story, acceptance criteria (Gherkin), NFR đo được | Sinh user story, acceptance criteria, NFR checklist; rà ambiguity, conflict, missing |
| **5. Validation & Verification** | Peer review, inspection, prototype | BDD, canary release, A/B test | Dựng prototype chạy được; sinh test case từ acceptance criteria |
| **6. Tracking & Change Control** | Tracking & oversight, Configuration Management | Backlog refinement, feature flag, automated traceability | Impact analysis; phát hiện lệch spec, code, test; kiểm tra coverage |
| **7. Operation & Evolution** | Ngoài phạm vi (dừng ở acceptance) | Feedback loop, đo MOV sau phát hành | Giám sát metric, tóm tắt phản hồi, đề xuất yêu cầu mới |

### IV.1 Áp dụng vào chương trình vibecode

Bảy bước RE được hiện thực bằng năm chặng làm việc, mỗi chặng có một skill và một bộ tài liệu đầu ra (chi tiết vai trò và gate ở FDVC-D01):

| Chặng | Bước RE | Skill | Đầu ra trong `docs/` của dự án | Người chốt |
|---|---|---|---|---|
| 1. Requirements & Proposal | 1 Elicitation, 2 Feasibility | `handle-requirements` | `PROPOSAL.md` (FDVC-S02) | Technical Supporter thẩm định |
| 2. Agreement | 3 Commitment | `generate-docs` | `PROJECT_CHARTER.md` (FDVC-S03), `BRD.md` (FDVC-S04), `TRACEABILITY.md` (FDVC-S05) | Người yêu cầu + Technical Supporter phê duyệt |
| 3. Design | 4 Specification | `design-docs` | `SYSTEM_DESIGN.md`, `STYLE_DESIGN.md`, `BACKLOG.md`, `GUIDE.md`, `AGENT.md` | Technical Supporter duyệt thiết kế, người yêu cầu duyệt giao diện |
| 4. Implementation | 4 Specification (mức component), 5 Validation | `init-project`, rồi vibecode theo `BACKLOG.md` | Mã nguồn; cập nhật `SYSTEM_DESIGN.md`, `BACKLOG.md`, `TRACEABILITY.md` | Người yêu cầu nghiệm thu từng chức năng |
| 5. Release & Evolution | 5 Validation, 6 Change Control, 7 Operation | `pre-release-check`, `deploy-coolify` | `releases/`, AS-BUILT; yêu cầu mới quay về chặng 1 dưới dạng phiên bản mới của `PROPOSAL.md` | Người yêu cầu + Technical Supporter |

Ba nguyên tắc của giai đoạn tiền dự án (chặng 1–2) lấy từ cách lập hồ sơ dự thầu (proposal):

1. Mọi yêu cầu đều có phương án khả thi, và phương án được xem xét từ hai phía: tổ chức thụ hưởng và dự án.
2. Mọi yêu cầu được nêu rõ và lập tài liệu theo từng phiên bản, để thay đổi được mà không mất dấu.
3. Quan hệ hợp tác giữa hai bên được thiết lập trước khi làm: kênh liên lạc, cách nêu và thay đổi yêu cầu, cách chuyển giao và tiêu chí đánh giá, cách kiểm thử và báo lỗi, cách nghiệm thu từng giai đoạn.

Dự án nội bộ không lập hợp đồng (contract): `PROPOSAL.md` đã thẩm định và `PROJECT_CHARTER.md` đã phê duyệt đóng vai trò cam kết giữa các bên. Phần việc thuê ngoài (nếu có) mới cần hợp đồng hoặc hợp đồng phụ (sub-contract) riêng.

## V. Feasibility Decision Rules

Quy tắc này thay cho đánh giá khả thi theo cảm tính, áp dụng cho bước 2 (Feasibility) và là đầu vào của bước 3 (Commitment). Đánh giá **theo từng yêu cầu**, không chỉ cho cả dự án, vì một dự án khả thi vẫn có thể chứa yêu cầu cần đổi phương án.

```
V.1 Gate 0 pháp lý → V.2 Năm khía cạnh × hai phía → V.3 Phương án & đàm phán win-win → V.4 Kết luận & cam kết
   (ngưng / đạt)       (từng yêu cầu, có căn cứ)        (giá trị so với chi phí)          (phase, người làm, BPP)
```

Kết luận cấp dự án chỉ có hai trạng thái:

- **Ngưng:** chỉ khi dự án không qua Gate 0 (§V.1).
- **Triển khai được:** mọi dự án còn lại, từ nhỏ, vừa đến lớn, kèm điều kiện về phạm vi, phase, người làm, ngân sách và thời gian.

Không có kết luận "không khả thi" vì quy mô lớn, độ khó cao hay giá trị thấp. Những yếu tố đó quyết định **làm thế nào**, không quyết định **có làm hay không**.

### V.1 Gate 0 — Kiểm tra pháp lý (bắt buộc ngưng)

Chạy **đầu tiên**, trước khi khai thác chi tiết. Dự án có **mục đích hoặc chức năng cốt lõi** thuộc một trong các nhóm dưới đây thì **ngưng**: không lập PROPOSAL, không chấm khả năng làm được, không dựng prototype.

| Nhóm | Ví dụ |
|---|---|
| Quân sự, quốc phòng, vũ khí | Hệ thống điều khiển, theo dõi, mua bán vũ khí, khí tài; phần mềm phục vụ hoạt động quân sự |
| Bí mật nhà nước, an ninh quốc gia | Lưu trữ, xử lý, khai thác thông tin thuộc danh mục bí mật nhà nước hoặc phục vụ hoạt động an ninh |
| Lừa đảo, gian lận | Giả mạo tổ chức hoặc cá nhân; sổ sách kép để trốn thuế; làm giả chứng từ, hoá đơn, đánh giá |
| Hàng hoá, dịch vụ bị cấm | Cờ bạc, cá cược trái phép; buôn bán hàng cấm; rửa tiền; huy động vốn trái phép, đa cấp bất chính |
| Xâm phạm dữ liệu cá nhân, quyền riêng tư | Thu thập, mua bán dữ liệu cá nhân không có căn cứ pháp lý; theo dõi, giám sát người khác lén lút |
| Tấn công, vượt rào bảo mật | Xâm nhập hệ thống trái phép, phát tán mã độc, bẻ khoá, vượt qua cơ chế bảo vệ của bên khác |
| Xâm phạm sở hữu trí tuệ | Crack phần mềm, phân phối trái phép nội dung có bản quyền |
| Vi phạm pháp luật khác | Mọi mục đích trái pháp luật Việt Nam hoặc pháp luật nơi sản phẩm vận hành |

**Quy tắc áp dụng:**

1. **Xét mục đích, không xét từ khoá.** Chấm công có thông báo và được nhân viên đồng ý là hợp pháp; đọc lén tin nhắn của nhân viên là vi phạm.
2. **Ngưng cả dự án hay chỉ điều chỉnh một yêu cầu.** Mục đích chính vi phạm thì ngưng cả dự án. Mục đích hợp pháp nhưng một yêu cầu làm sai luật (ví dụ lưu ảnh CCCD mà không xin đồng ý, gửi dữ liệu khách hàng ra ngoài) thì không ngưng: yêu cầu đó có kết luận **Cần điều chỉnh** (mức E, 0% ở dạng hiện tại), kèm phương án làm đúng luật.
3. **Chưa rõ thì hỏi, không đoán.** Hỏi lại mục đích sử dụng, dữ liệu xử lý và người dùng cuối. Vẫn chưa rõ thì tạm dừng và chuyển Technical Supporter (cùng bộ phận pháp chế nếu cần) quyết định. AI không tự kết luận cho qua.
4. **Khi ngưng:** nêu nhóm vi phạm và một câu lý do. Không gợi ý cách lách, đổi tên hay chia nhỏ yêu cầu để đi tiếp.
5. **Ngoài Gate 0, không có lý do nào khác để ngưng.**

### V.2 Năm khía cạnh khả thi, xét từ hai phía

Mỗi khía cạnh được xem xét từ **phía tổ chức thụ hưởng** (người yêu cầu, người dùng: giá trị nhận được, khả năng tiếp nhận) và **phía dự án** (đội thực hiện: năng lực, công sức, trợ giúp cần thêm từ bên ngoài).

| Khía cạnh | Câu hỏi | Phía tổ chức thụ hưởng | Phía dự án |
|---|---|---|---|
| **Kinh tế** (economic) | Phần mềm giúp ích được gì cho người dùng, cho tổ chức? Lợi ích có xứng với chi phí? | MOV: vấn đề nào giảm, đo bằng chỉ số nào, hiện tại → mục tiêu | Chi phí xây dựng, vận hành; thời gian thu hồi vốn (§V.5) |
| **Vận hành** (operational) | Phần mềm có kết hợp được với thiết bị, hệ thống, quy trình hiện tại để vận hành tốt không? | Người dùng, thiết bị, mức thay đổi quy trình, mức sẵn sàng thay đổi, người vận hành sau go-live | Hạ tầng chuẩn công ty (Fado SSO, Coolify, RustFS), hỗ trợ sau phát hành |
| **Kỹ thuật** (technical) | Có hiện thực được với công nghệ, năng lực, phương pháp hiện có trong giới hạn chi phí và thời gian? | Dữ liệu đầu vào, hệ thống cần kết nối và tài liệu của chúng | Mức A–E và % làm được bằng vibecode (§V.6); phần cần Technical Supporter hay đội phát triển |
| **Kế hoạch** (schedule) | Có kế hoạch khả thi giải quyết mọi yêu cầu về kỹ thuật, vận hành, thời gian, chi phí? | Mốc mong muốn, thời gian người dùng tham gia thử và nghiệm thu | Ước lượng công sức, chia phase, người làm |
| **Chính trị – xã hội** (socio-political) | Có gây hại hay hiệu ứng lề nào không? | Ảnh hưởng tới nhân viên, khách hàng, quy định nội bộ, vai trò bị thay đổi | Pháp lý, dữ liệu cá nhân, bảo mật (Gate 0; yêu cầu sai luật → Cần điều chỉnh) |

**Đánh giá mỗi ô:** `Đạt` / `Có điều kiện` (ghi rõ điều kiện) / `Chưa đạt` (ghi lý do và cách khắc phục). Mỗi đánh giá có **căn cứ**: lời stakeholder, số liệu hoặc tài liệu; tự suy ra thì gắn `[Giả định]`, thiếu số liệu thì `[Chưa xác nhận]`. Không ghi ý chung chung kiểu "giúp tăng hiệu quả".

**Kết luận theo từng yêu cầu:**

| Kết luận | Khi nào | Ghi kèm |
|---|---|---|
| **Khả thi** | Năm khía cạnh đều Đạt từ cả hai phía | Phương án, phase |
| **Khả thi có điều kiện** | Có khía cạnh Có điều kiện: cần trợ giúp bên ngoài (Technical Supporter, đội phát triển), dời phase, chờ số liệu, đổi phương án | Điều kiện cụ thể, ai đáp ứng, khi nào |
| **Cần điều chỉnh** | Có khía cạnh Chưa đạt ở dạng yêu cầu hiện tại (sai luật, mâu thuẫn quy trình, không có dữ liệu) | Phương án thay thế; chấm lại sau khi điều chỉnh |

### V.3 Phương án và đàm phán win-win

Đàm phán là chuỗi công việc hai bên cùng hợp tác để xây dựng yêu cầu cho sản phẩm, trên quan điểm đôi bên cùng có lợi:

1. **Mỗi yêu cầu có ít nhất một phương án khả thi.** Yêu cầu lớn hoặc khó (mức C, D, E) có từ hai phương án, gồm cả phương án không cần phần mềm (đổi quy trình, dùng công cụ có sẵn) khi phù hợp.
2. **Cân nhắc giá trị so với chi phí:** lợi ích thực tiễn (MOV) đặt cạnh chi phí thực hiện (công sức, thời gian, người làm, rủi ro). Phương án được chọn là phương án hai phía cùng chấp nhận, không phải phương án rẻ nhất hay đầy đủ nhất.
3. **Mọi thay đổi yêu cầu về sau cũng đi qua cùng phép cân nhắc này** và làm tăng phiên bản tài liệu yêu cầu.
4. **Chưa thống nhất được:** ghi câu hỏi mở kèm người quyết định và hạn trả lời. Xung đột nghiệp vụ do người yêu cầu quyết; xung đột kỹ thuật, bảo mật, chi phí hạ tầng do Technical Supporter quyết.

### V.4 Kết luận và cam kết

Cam kết thực hiện các yêu cầu khả thi bằng **kế hoạch cơ sở** (Baseline Project Plan, BPP): phạm vi theo phase, chuyển giao, mốc thời gian, người làm, nguồn lực. Trong chương trình vibecode, BPP được tóm tắt ở `PROJECT_CHARTER.md` §6 (chuyển giao và mốc) và §8 (nguồn lực), chi tiết hoá thành `BACKLOG.md`.

- **Chia phase:** Phase 1 gom các yêu cầu Khả thi có MOV rõ và lợi ích lớn nhất; yêu cầu Khả thi có điều kiện vào Phase 1 khi điều kiện đã được đáp ứng, ngược lại sang phase sau.
- **Gặp giới hạn** thì thu hẹp phạm vi, dời phase hoặc đổi phương án (ví dụ xuất nhập Excel thay cho tích hợp tự động), không ngưng dự án.

### V.5 Thu hồi vốn (khía cạnh kinh tế, phía dự án)

```
Chi phí xây dựng     = công sức (man-days hoặc phiên vibecode) × đơn giá
Lợi ích ròng / tháng = giờ công tiết kiệm × đơn giá giờ + chi phí sai sót giảm + doanh thu tăng thêm − chi phí vận hành / tháng
Thời gian thu hồi    = Chi phí xây dựng / Lợi ích ròng mỗi tháng   (tháng)
```

| Thời gian thu hồi | Đọc kết quả |
|---|---|
| Đến 6 tháng | Nhanh |
| Trên 6 đến 12 tháng | Trung bình |
| Trên 12 tháng | Chậm |
| Thiếu số liệu | `[Chưa xác nhận]`, ghi rõ còn thiếu số nào |

Đơn giá giờ, đơn giá man-day và chi phí vận hành do PM hoặc Technical Supporter cung cấp; AI không tự đặt. Thu hồi chậm **không phải lý do ngưng**: kết quả này dùng để xếp ưu tiên hoặc thu hẹp Phase 1.

### V.6 Khả năng làm được bằng vibecode (khía cạnh kỹ thuật, phía dự án)

Chấm từng hạng mục theo mức A–E (FDVC-D02 §5), tính % có trọng số công sức cho Phase 1 và cho toàn bộ phạm vi. Con số % cho biết **ai làm phần nào** (người dùng cùng AI, Technical Supporter cùng làm, đội phát triển làm chính), không dùng để quyết định có làm hay không.

### V.7 Feasibility Summary — mẫu ghi kết luận

| Khía cạnh | Phía tổ chức thụ hưởng | Phía dự án | Đánh giá |
|---|---|---|---|
| Gate 0 — Pháp lý | Mục đích, dữ liệu xử lý | — | Đạt / Ngưng / Chờ xác nhận |
| Kinh tế | BO-xx: hiện tại → mục tiêu | Chi phí, thu hồi vốn N tháng hoặc `[Chưa xác nhận]` | Đạt / Có điều kiện / Chưa đạt |
| Vận hành | Người dùng, thiết bị, quy trình | Hạ tầng, hỗ trợ sau go-live | … |
| Kỹ thuật | Dữ liệu, hệ thống liên quan | NN% vibecode Phase 1 / toàn bộ; phần cần trợ giúp | … |
| Kế hoạch | Mốc mong muốn | Công sức, phase, người làm | … |
| Chính trị – xã hội | Ảnh hưởng tới người, quy định | Pháp lý, bảo mật | … |
| **Kết luận dự án** | | | **Triển khai được** — điều kiện: … |
| Người chốt | PM hoặc Technical Supporter. AI chạy Gate 0, soạn đánh giá có căn cứ và đề xuất phương án | | |

## VI. AI Involvement Levels for PM

AI hiệu quả nhất ở các bước nhiều thông tin, lặp lại và kiểm tra được kết quả; càng cần phán đoán về giá trị thì PM càng giữ quyền quyết định.

| Mức | Bước áp dụng | Lý do |
|---|---|---|
| **Mức 1 — AI-led, human review** (cao) | Bước 4 (Specification), bước 6 (Change impact analysis, traceability), bước 1 (tổng hợp Elicitation) | Kết quả đối chiếu được ngay với tiêu chí chất lượng yêu cầu và với nguồn gốc |
| **Mức 2 — AI-assisted** (trung bình) | Bước 5 (Validation), bước 7 (Operation) | Cần dữ liệu sạch và xác nhận từ người dùng thật, vì prototype đẹp hay báo cáo trôi chảy chưa chứng minh sản phẩm đúng |
| **Mức 3 — Human-led, AI-supported** (thấp) | Bước 2 (Feasibility), bước 3 (Commitment) | AI dựng phương án, so sánh và soạn tài liệu; PM chốt ưu tiên, đánh đổi và cam kết với các bên |

**Hai việc xuyên suốt mọi bước:** soạn biên bản, cập nhật tiến độ theo từng nhóm stakeholder; và duy trì *single source of truth* cho yêu cầu, quyết định và kết quả.

## VII. AI Risk Management

1. **Accountability:** AI soạn và kiểm tra, PM chịu trách nhiệm về prioritization, commitment và negotiation.
2. **Human-in-the-loop:** mọi đầu ra của AI là bản nháp; kết luận quan trọng phải truy được về nguồn gốc (trích dẫn, dữ liệu) hoặc xác nhận với người dùng thật.
3. **Data privacy & compliance:** ẩn danh dữ liệu khách hàng trước khi đưa vào công cụ AI; tuân thủ chính sách của tổ chức và luật bảo vệ dữ liệu cá nhân.
4. **Hallucination & skill erosion:** đối chiếu chi tiết AI sinh ra với yêu cầu gốc, và duy trì năng lực hiểu problem domain của đội, không giao toàn bộ việc viết yêu cầu cho AI.

## VIII. Adoption Roadmap & KPI

Bắt đầu ở nơi lợi ích cao và rủi ro thấp, rồi mở rộng dần.

| Giai đoạn | Nội dung |
|---|---|
| **Giai đoạn 1** | Áp dụng AI cho Specification (bước 4) và tổng hợp Elicitation (bước 1) |
| **Giai đoạn 2** | Nối requirement với issue, mã và test để AI hỗ trợ traceability và impact analysis (bước 6); dùng prototype do AI dựng cho validation (bước 5) |
| **Giai đoạn 3** | Đưa dữ liệu vận hành về vòng Elicitation (bước 7 → bước 1); dùng AI chuẩn bị tài liệu cho prioritization (bước 2, 3), PM vẫn chốt |

**Chỉ số đánh giá đề xuất:**

| KPI | Định nghĩa |
|---|---|
| Requirement defect rate | Tỷ lệ lỗi có nguyên nhân từ yêu cầu |
| Requirement volatility | Tỷ lệ yêu cầu thay đổi sau khi cam kết |
| Traceability & test coverage | Phần trăm requirement có liên kết tới test |
| Lead time | Thời gian từ ý tưởng đến specification được duyệt |
| MOV achievement | MOV đạt được so với cam kết sau phát hành |

## IX. Conclusion

Nền tảng RM và RD của CMMI vẫn là khung tư duy đúng cho Requirements Engineering: hiểu đúng vấn đề, xét khả thi, cam kết có cân nhắc, kiểm soát thay đổi, validation, verification và traceability. Agile, DevOps và AI không thay thế khung này mà thay đổi cách vận hành: chốt dần, kiểm chứng bằng dữ liệu thật, tự động hóa việc đối chiếu, trong khi PM giữ phần phán đoán giá trị và cam kết.

## Appendix: Glossary

| Thuật ngữ | Ý nghĩa |
|---|---|
| RE, RM, RD | Requirements Engineering; Requirements Management (hiểu, cam kết, theo dõi, kiểm soát thay đổi); Requirements Development (khám phá, phân rã, phân tích, kiểm chứng đặc tả) |
| FR / NFR | Functional / Non-Functional Requirements |
| MOV, BPP | Measurable Organizational Value; Baseline Project Plan |
| SMART | Specific, Measurable, Achievable, Relevant, Time-bound |
| Validation / Verification | Sản phẩm đáp ứng mong đợi / việc làm sản phẩm đúng cách |
| Traceability | Truy vết giữa requirement, thiết kế, mã và test |
| BDD, Gherkin | Behavior-Driven Development; cú pháp Given-When-Then cho acceptance criteria |
| Canary release, feature flag, A/B test | Phát hành thử cho một phần người dùng; công tắc bật tắt tính năng; so sánh hai phiên bản bằng dữ liệu |
| SLO / SLI | Service Level Objective / Indicator |
| RICE, WSJF | Hai khung chấm điểm ưu tiên (Reach-Impact-Confidence-Effort; Weighted Shortest Job First) |
| PoC, spike | Thử nghiệm nhỏ để kiểm chứng tính khả thi kỹ thuật |
| Hallucination, model drift | AI sinh nội dung sai nhưng trông hợp lý; chất lượng mô hình giảm khi dữ liệu thực tế đổi |

## Changelog

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-10 | Thuan | Bản đầu tiên: RE kế thừa CMMI RM/RD, cải tiến theo Agile/DevOps/AI, quy trình 7 bước, mức can thiệp AI, rủi ro, lộ trình và KPI |
| 1.1 | 2026-11-10 | Thuan | Thêm §V Feasibility Decision Rules: Gate 0 pháp lý (ngưng duy nhất khi vi phạm pháp luật, quân sự, bí mật nhà nước…), MOV, SWOT, thu hồi vốn, cách triển khai; đánh số lại §VI–IX |
| 1.2 | 2026-11-11 | Thuan | Thêm §IV.1 áp dụng vào chương trình vibecode (5 chặng, skill và tài liệu mỗi chặng, ba nguyên tắc của proposal). §V viết lại: đánh giá theo từng yêu cầu trên năm khía cạnh kinh tế, vận hành, kỹ thuật, kế hoạch, chính trị – xã hội, xét từ hai phía tổ chức thụ hưởng và dự án; kết luận Khả thi / Khả thi có điều kiện / Cần điều chỉnh; phương án và đàm phán win-win; cam kết bằng BPP. SWOT được thay bằng đánh giá năm khía cạnh |
| 1.3 | 2026-11-11 | Thuan | §IV.1 chặng 3 sinh `SYSTEM_DESIGN.md`, `STYLE_DESIGN.md` (thay SPEC, DESIGN, DECISIONS, STYLE) |
