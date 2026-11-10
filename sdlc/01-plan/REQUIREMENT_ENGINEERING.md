---
title: Requirements Engineering — Ứng xử với yêu cầu
doc_id: FDVC-S01
audience: Product Manager, Business Analyst, Tech Lead, QA
author: Thuan
version: 1.1
created: 2026-11-10
updated: 2026-11-10
status: Released
language: vi
related: [FDVC-D01 Delivery Workflow, FDVC-D02 Requirements Elicitation, FDVC-D04 Documentation Standard, FDVC-T03 SPEC]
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
| **2. Feasibility Analysis** | Năm chiều: economic, operational, technical, schedule, socio-political; quy tắc quyết định ở §V | Kiểm chứng bằng spike, PoC, experiment nhỏ | Dựng risk register, so sánh giải pháp tương tự, mô hình chi phí sơ bộ |
| **3. Commitment & Prioritization** | Negotiation win-win, MOV so với chi phí, BPP | Progressive commitment, roadmap theo outcome | So sánh phương án theo RICE, WSJF; soạn tài liệu đàm phán |
| **4. Specification & Decomposition** | User, System, Component requirements; FR + NFR; SMART | User story, acceptance criteria (Gherkin), NFR đo được | Sinh user story, acceptance criteria, NFR checklist; rà ambiguity, conflict, missing |
| **5. Validation & Verification** | Peer review, inspection, prototype | BDD, canary release, A/B test | Dựng prototype chạy được; sinh test case từ acceptance criteria |
| **6. Tracking & Change Control** | Tracking & oversight, Configuration Management | Backlog refinement, feature flag, automated traceability | Impact analysis; phát hiện lệch spec, code, test; kiểm tra coverage |
| **7. Operation & Evolution** | Ngoài phạm vi (dừng ở acceptance) | Feedback loop, đo MOV sau phát hành | Giám sát metric, tóm tắt phản hồi, đề xuất yêu cầu mới |

## V. Feasibility Decision Rules

Quy tắc này thay cho đánh giá khả thi theo cảm tính, áp dụng cho bước 2 (Feasibility) và là đầu vào của bước 3 (Commitment). Kết luận khả thi chỉ có hai trạng thái:

- **Ngưng:** chỉ khi dự án không qua Gate 0 (§V.1).
- **Triển khai được:** mọi dự án còn lại, từ nhỏ, vừa đến lớn, kèm điều kiện về phạm vi, phase, người làm, ngân sách và thời gian.

Không có kết luận "không khả thi" vì quy mô lớn, độ khó cao hay giá trị thấp. Những yếu tố đó quyết định **làm thế nào**, không quyết định **có làm hay không**.

```
Gate 0 Pháp lý → R1 Vai trò & MOV → R2 SWOT → R3 Thu hồi vốn → R4 Cách triển khai
   (ngưng/đạt)     (giá trị gì)      (hữu dụng?)   (bao lâu hoàn vốn)  (%, phase, ai làm)
```

### V.1 Gate 0 — Kiểm tra pháp lý (bắt buộc ngưng)

Chạy **đầu tiên**, trước khi khai thác chi tiết. Dự án có **mục đích hoặc chức năng cốt lõi** thuộc một trong các nhóm dưới đây thì **ngưng**: không lập BRD, không chấm khả năng làm được, không dựng prototype.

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
2. **Ngưng cả dự án hay chỉ điều chỉnh một phần.** Mục đích chính vi phạm thì ngưng cả dự án. Mục đích hợp pháp nhưng một chức năng làm sai luật (ví dụ lưu ảnh CCCD mà không xin đồng ý, gửi dữ liệu khách hàng ra ngoài) thì không ngưng: chức năng đó chấm mức E (0% ở dạng hiện tại), đề xuất cách làm đúng luật rồi chấm lại.
3. **Chưa rõ thì hỏi, không đoán.** Hỏi lại mục đích sử dụng, dữ liệu xử lý và người dùng cuối. Vẫn chưa rõ thì tạm dừng và chuyển Technical Supporter (cùng bộ phận pháp chế nếu cần) quyết định. AI không tự kết luận cho qua.
4. **Khi ngưng:** nêu nhóm vi phạm và một câu lý do. Không gợi ý cách lách, đổi tên hay chia nhỏ yêu cầu để đi tiếp. Ghi nhận lại cho Technical Supporter.
5. **Ngoài Gate 0, không có lý do nào khác để ngưng.**

### V.2 R1 — Vai trò của dự án đối với tổ chức (MOV)

Xác định dự án mang lại gì cho tổ chức thụ hưởng, xuất phát từ problem domain chứ không từ giải pháp.

| Thành phần | Câu hỏi | Ví dụ |
|---|---|---|
| Vấn đề | Tổ chức đang gặp vấn đề gì, ảnh hưởng ra sao? | Tổng hợp đơn hàng thủ công mất 2 ngày mỗi tuần, hay sai số liệu |
| Cải tiến | Dự án thay đổi điều gì để giải quyết vấn đề? | Đơn hàng nhập một lần, báo cáo tự tổng hợp |
| MOV | Chỉ số nào đo được giá trị, hiện tại bao nhiêu, mục tiêu bao nhiêu, đo khi nào? | Thời gian tổng hợp: 2 ngày → 2 giờ, đo sau 1 tháng chạy thật |
| Chuyển giao & deadline | Bàn giao gì, khi nào, để chứng minh MOV? | Phase 1 (nhập đơn, báo cáo tuần) trước ngày 15/12 |

- Mọi con số MOV phải đến từ stakeholder hoặc dữ liệu thật; chưa có thì ghi `[Chưa xác nhận]`, không tự đặt số.
- Thiếu MOV không làm ngưng dự án, nhưng là câu hỏi mở bắt buộc phải trả lời trước khi cam kết (bước 3).

### V.3 R2 — Phân tích SWOT

| Nhóm | Nội dung cần xác định | Dùng để đánh giá |
|---|---|---|
| **S — Strengths** | Đặc tính nổi bật mang lại giá trị: giải đúng vấn đề lớn, nhiều người hưởng lợi, dùng lại dữ liệu và hạ tầng có sẵn, quy trình đã rõ | Mức hữu dụng đối với tổ chức |
| **W — Weaknesses** | Hạn chế của giải pháp: phạm vi hưởng lợi hẹp, phụ thuộc một người, dữ liệu đầu vào kém, quy trình chưa thống nhất giữa các bộ phận | Mức hữu dụng đối với tổ chức |
| **O — Opportunities** | Lợi ích quy đổi được: giờ công tiết kiệm, sai sót giảm, doanh thu tăng, khả năng mở rộng cho bộ phận khác | Khả năng thu hồi vốn |
| **T — Threats** | Chi phí, thời gian, độ phức tạp và rủi ro của dự án | Khả năng thu hồi vốn |

- Mỗi dòng SWOT phải có **căn cứ**: lời stakeholder, số liệu hoặc tài liệu. Không có căn cứ thì gắn `[Giả định]`. Không ghi ý chung chung kiểu "giúp tăng hiệu quả".
- **Mức hữu dụng** (từ S và W):
  - **Cao:** có MOV đo được, ít nhất một điểm S gắn trực tiếp với vấn đề chính, và không điểm W nào làm mất MOV.
  - **Trung bình:** có MOV nhưng chưa có số liệu hiện tại, hoặc điểm W thu hẹp phạm vi hưởng lợi.
  - **Thấp:** chưa xác định được MOV.

### V.4 R3 — Khả năng thu hồi vốn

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

- Đây là mốc tham khảo; PM hiệu chỉnh theo thực tế tổ chức. Đơn giá giờ, đơn giá man-day và chi phí vận hành do PM hoặc Technical Supporter cung cấp; AI không tự đặt.
- Thu hồi chậm **không phải lý do ngưng**. Kết quả này đưa vào bước 3 để PM và stakeholder xếp ưu tiên, hoặc thu hẹp Phase 1 vào phần có lợi ích lớn nhất.

### V.5 R4 — Cách triển khai

Mọi dự án qua Gate 0 đều triển khai được, tuỳ theo nhu cầu và giới hạn cho phép (ngân sách, thời gian, nhân lực, chính sách công ty). Kết quả của bước này là **cách làm**, không phải "có làm hay không":

- **% khả năng làm được bằng vibecode**, chấm theo mức A–E cho từng hạng mục (FDVC-D02 §5).
- **Chia phase:** Phase 1 gom phần có MOV rõ và lợi ích lớn nhất.
- **Người làm:** User cùng AI, Technical Supporter cùng làm, hoặc đội phát triển làm chính.
- **Gặp giới hạn** thì thu hẹp phạm vi, dời phase hoặc đổi cách làm (ví dụ xuất nhập Excel thay cho tích hợp tự động), không ngưng dự án.

### V.6 Feasibility Summary — mẫu ghi kết luận

| Mục | Kết quả |
|---|---|
| Gate 0 — Pháp lý | Đạt / Ngưng (nhóm vi phạm, lý do) / Chờ xác nhận (câu hỏi còn mở) |
| R1 — Vai trò & MOV | Vấn đề, chỉ số MOV (hiện tại → mục tiêu, thời hạn đo), chuyển giao chính |
| R2 — Mức hữu dụng (S, W) | Cao / Trung bình / Thấp, kèm căn cứ |
| R3 — Thu hồi vốn (O, T) | N tháng (Nhanh / Trung bình / Chậm) hoặc `[Chưa xác nhận]` |
| R4 — Cách triển khai | NN% vibecode; Phase 1 gồm …; phần cần Supporter / đội phát triển |
| Người chốt | PM hoặc Technical Supporter. AI chỉ chạy Gate 0 và soạn R1–R4 có căn cứ |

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
