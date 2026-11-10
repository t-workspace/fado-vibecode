---
title: Requirements Engineering — Ứng xử với yêu cầu
doc_id: FDVC-S01
audience: Product Manager, Business Analyst, Tech Lead, QA
author: Thuan
version: 1.0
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
| **2. Feasibility Analysis** | Năm chiều: economic, operational, technical, schedule, socio-political | Kiểm chứng bằng spike, PoC, experiment nhỏ | Dựng risk register, so sánh giải pháp tương tự, mô hình chi phí sơ bộ |
| **3. Commitment & Prioritization** | Negotiation win-win, MOV so với chi phí, BPP | Progressive commitment, roadmap theo outcome | So sánh phương án theo RICE, WSJF; soạn tài liệu đàm phán |
| **4. Specification & Decomposition** | User, System, Component requirements; FR + NFR; SMART | User story, acceptance criteria (Gherkin), NFR đo được | Sinh user story, acceptance criteria, NFR checklist; rà ambiguity, conflict, missing |
| **5. Validation & Verification** | Peer review, inspection, prototype | BDD, canary release, A/B test | Dựng prototype chạy được; sinh test case từ acceptance criteria |
| **6. Tracking & Change Control** | Tracking & oversight, Configuration Management | Backlog refinement, feature flag, automated traceability | Impact analysis; phát hiện lệch spec, code, test; kiểm tra coverage |
| **7. Operation & Evolution** | Ngoài phạm vi (dừng ở acceptance) | Feedback loop, đo MOV sau phát hành | Giám sát metric, tóm tắt phản hồi, đề xuất yêu cầu mới |

## V. AI Involvement Levels for PM

AI hiệu quả nhất ở các bước nhiều thông tin, lặp lại và kiểm tra được kết quả; càng cần phán đoán về giá trị thì PM càng giữ quyền quyết định.

| Mức | Bước áp dụng | Lý do |
|---|---|---|
| **Mức 1 — AI-led, human review** (cao) | Bước 4 (Specification), bước 6 (Change impact analysis, traceability), bước 1 (tổng hợp Elicitation) | Kết quả đối chiếu được ngay với tiêu chí chất lượng yêu cầu và với nguồn gốc |
| **Mức 2 — AI-assisted** (trung bình) | Bước 5 (Validation), bước 7 (Operation) | Cần dữ liệu sạch và xác nhận từ người dùng thật, vì prototype đẹp hay báo cáo trôi chảy chưa chứng minh sản phẩm đúng |
| **Mức 3 — Human-led, AI-supported** (thấp) | Bước 2 (Feasibility), bước 3 (Commitment) | AI dựng phương án, so sánh và soạn tài liệu; PM chốt ưu tiên, đánh đổi và cam kết với các bên |

**Hai việc xuyên suốt mọi bước:** soạn biên bản, cập nhật tiến độ theo từng nhóm stakeholder; và duy trì *single source of truth* cho yêu cầu, quyết định và kết quả.

## VI. AI Risk Management

1. **Accountability:** AI soạn và kiểm tra, PM chịu trách nhiệm về prioritization, commitment và negotiation.
2. **Human-in-the-loop:** mọi đầu ra của AI là bản nháp; kết luận quan trọng phải truy được về nguồn gốc (trích dẫn, dữ liệu) hoặc xác nhận với người dùng thật.
3. **Data privacy & compliance:** ẩn danh dữ liệu khách hàng trước khi đưa vào công cụ AI; tuân thủ chính sách của tổ chức và luật bảo vệ dữ liệu cá nhân.
4. **Hallucination & skill erosion:** đối chiếu chi tiết AI sinh ra với yêu cầu gốc, và duy trì năng lực hiểu problem domain của đội, không giao toàn bộ việc viết yêu cầu cho AI.

## VII. Adoption Roadmap & KPI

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

## VIII. Conclusion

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
