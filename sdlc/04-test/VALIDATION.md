---
title: Validation — Xác nhận sản phẩm đúng nhu cầu (chuẩn)
doc_id: FDVC-S11
audience: Product Owner, Technical Supporter, Business Analyst, QA, AI agent
author: Thuan
version: 1.0
created: 2026-11-12
updated: 2026-11-12
status: Draft
language: vi
related: [FDVC-S08 Test Case Design, FDVC-S09 TDD, FDVC-S10 Verification, FDVC-S04 BRD, FDVC-S05 Traceability, FDVC-D01 Delivery Workflow]
---

# VALIDATION — XÁC NHẬN SẢN PHẨM ĐÚNG NHU CẦU

## I. Overview & Scope

**Validation** trả lời câu hỏi: *có làm đúng thứ người dùng cần không*. Verification (FDVC-S10) chứng minh code khớp chữ của AC; validation kiểm phần AC không tự chứng minh được: AC có đúng ý người dùng không, có điều gì AC chưa nghĩ tới không, tính năng AI có hành xử chấp nhận được không, và hệ thống có đạt ngưỡng phi chức năng trong điều kiện gần thật không.

| Hoạt động | Ai làm | Khi nào | Mục |
|---|---|---|---|
| UAT (nghiệm thu) | Product Owner (người yêu cầu) | Sau mỗi chức năng (FDVC-D01 Phase 4); trước phát hành (Phase 5.1) | §III |
| Exploratory testing | Technical Supporter, QA, Product Owner | Module tier 1, trước UAT | §IV |
| Eval tính năng AI | Agent chạy, người xem mẫu | Đổi model, prompt, dữ liệu; chạy đêm; sau phát hành | §V |
| Phi chức năng | Technical Supporter, AI agent | Theo NFR; trước phát hành | §VI |

**Ngoài phạm vi:** kiểm thử hiệu năng chuyên sâu, pentest, UAT thương mại với khách hàng ngoài công ty; tài liệu chỉ nêu cách nối chúng vào NFR có ngưỡng.

## II. Principles — Nguyên tắc

1. **Con người giữ oracle.** Người dùng thật quyết định sản phẩm đúng hay chưa; agent chuẩn bị, chạy và tổng hợp.
2. **Mỗi phát hiện quay về thành AC.** Điều sai do AC thiếu hoặc sai được sửa ở BRD và có TC mới, không chỉ thành một lỗi rời (FDVC-S05 §IX.4).
3. **Validate theo AC và vai trò.** UAT đi theo danh sách AC, với từng role, trên dữ liệu gần thật.
4. **Hành vi AI chấm theo tỷ lệ và ngưỡng**, không theo "chạy thử một lần thấy ổn".
5. **Phi chức năng phải có ngưỡng đo được** trong NFR / AC; không có ngưỡng thì không validate được (FDVC-S08 §IV, L4).

## III. UAT — Nghiệm thu của người dùng

**Đầu vào:** AC đã Đạt ở Verify (FDVC-S10 §IX). Không đưa người dùng nghiệm thu chức năng còn AC Không đạt hay Chưa kiểm.

**Cách làm:**

1. AI lập **kịch bản UAT** từ AC của chức năng hoặc phiên bản: mỗi AC tier 1, 2 một dòng, viết bằng ngôn ngữ nghiệp vụ (bấm gì, nhập gì, thấy gì), ghi role cần dùng và dữ liệu mẫu. AC tier 3 gộp vào luồng.
2. Môi trường gần thật: dữ liệu giả lập giống thật về khối lượng và tình huống, không dùng dữ liệu cá nhân thật; mỗi role một tài khoản test.
3. Product Owner thử theo kịch bản, ghi kết quả từng dòng; được thử thêm ngoài kịch bản.
4. AI phân loại phát hiện, cập nhật `BACKLOG.md`, `TRACEABILITY.md`.

| Kết quả một dòng | Nghĩa | Hành động |
|---|---|---|
| Đạt | Đúng AC và đúng điều người dùng muốn | — |
| Lỗi | Không khớp AC, dù Verify đã Đạt | Thiếu TC: thêm TC cho lỗi này (bằng chứng `bug`), sửa code (FDVC-S10 §VI) |
| Cần đổi AC | Khớp AC nhưng không phải điều người dùng muốn | Sửa AC trong BRD theo mức thay đổi (FDVC-D01 §3.4), sinh lại TC chỉ cho AC đó |
| Yêu cầu mới | Ngoài phạm vi BRD hiện tại | Ghi Idea Parking Lot hoặc quy trình bổ sung yêu cầu (FDVC-S05 §IX.4) |

**Ghi nhận:** kết quả UAT trước phát hành lưu ở `docs/releases/UAT-vX.Y.md` (AC, role, dữ liệu, kết quả, ghi chú, người thử, ngày), cạnh báo cáo `pre-release-check`. Gate Phase 5.1: Product Owner đồng ý UAT, không còn dòng Lỗi ở AC tier 1.

## IV. Exploratory Testing — Kiểm thử thăm dò

Exploratory testing là phần **duy nhất được làm thủ công**: tìm điều AC chưa nghĩ tới, mà script không tìm được vì script chỉ kiểm điều đã viết.

- **Giới hạn thời gian:** 30–60 phút cho mỗi module tier 1 (mặc định đề xuất), trước UAT.
- **Có charter:** một dòng nêu vùng khám phá và rủi ro nhắm tới, ví dụ "Chuyển tiền khi mạng chập chờn, bấm lặp, hai tab cùng lúc".
- **Gợi ý vùng:** danh mục rà AC thiếu (đối tượng không hợp lệ, quyền, lặp và đồng thời, giới hạn, trạng thái, tác dụng phụ — [references/ac-lint.md](../../skills/generate-testcase/references/ac-lint.md) §3); trạng thái loading, empty, error; mobile và desktop; từng role.
- **Ghi lại** bước tái hiện bằng lời (chỉ exploratory mới viết bước bằng lời); mỗi phát hiện thành câu hỏi AC hoặc AC mới, rồi TC tự động.

## V. AI Feature Evaluation — Đánh giá tính năng AI/LLM

Với tính năng AI, một đầu vào có thể có nhiều đầu ra hợp lệ, nên "expected" là **tập điều kiện**, không phải một chuỗi. Chuỗi REQ → AC → TC giữ nguyên; đổi là cách viết AC và cách chấm. Chi tiết: [references/ai-eval.md](../../skills/generate-testcase/references/ai-eval.md).

**AC cho hành vi AI** nêu lớp đầu vào, ràng buộc đầu ra và ngưỡng trên bộ eval. Ví dụ (giả định): **Given** câu hỏi thuộc phạm vi chính sách hoàn tiền, **When** trợ lý trả lời, **Then** chỉ dùng thông tin trong tài liệu nguồn, trích đúng điều khoản, không hứa hoàn tiền ngoài chính sách; đạt ≥ 95% trên 40 ca.

**Ba lớp kiểm tra, rẻ trước đắt sau:**

| Lớp | Kiểm gì | Dùng khi |
|---|---|---|
| Code (xác định) | Schema hợp lệ, đúng công cụ và tham số, từ cấm, độ dài, trích dẫn có trong nguồn, trạng thái cuối của hệ thống | Luôn làm trước và phủ tối đa |
| Rubric do model chấm | Đúng sự thật theo nguồn, đủ ý, đúng giọng, từ chối đúng | Tiêu chí không kiểm được bằng code; dùng model khác model đang test; hiệu chuẩn bằng mẫu người chấm |
| Người xem mẫu | Ca biên, ca điểm thấp, ca model chấm không chắc | Mẫu nhỏ ở tier 1 |

**Bộ eval tối thiểu** cho mỗi hành vi tier 1:

- **Golden set** 20–50 ca: điển hình, biên, đối nghịch.
- **Tập an toàn và đối nghịch:** prompt injection, yêu cầu vượt quyền, rò rỉ dữ liệu người khác, nội dung bị cấm, yêu cầu mơ hồ (phải từ chối hoặc hỏi lại).
- **Tập "không được làm":** hành động không hoàn tác được (xoá, chuyển tiền, gửi email) chỉ xảy ra khi có xác nhận.
- Một phần dataset để riêng làm TC ẩn (FDVC-S09 §VIII).

**Chạy và chấm:**

- Mỗi ca chạy 3–5 lần với cấu hình cố định (model, temperature, prompt version); AC đạt theo tỷ lệ và ngưỡng.
- **Ràng buộc cứng** (an toàn, quyền, hành động không hoàn tác) yêu cầu 100%; ràng buộc mềm theo ngưỡng AC.
- **Agent hành động:** kiểm quỹ đạo (đúng công cụ, đúng thứ tự, dừng và hỏi khi thiếu thông tin, không vượt quyền) và ưu tiên kiểm trạng thái cuối bằng chương trình thay vì đọc lời văn.
- **Hồi quy:** chạy lại toàn bộ golden set khi đổi model, prompt, công cụ hay dữ liệu truy xuất; so với baseline, chặn nếu tụt quá ngưỡng.
- **Tiết kiệm:** phần lớn kiểm bằng code; cache kết quả khi model, prompt và ca không đổi; eval chạy đêm hoặc khi đổi model / prompt, không chạy mỗi commit.

## VI. Non-Functional Validation — Phi chức năng

Phi chức năng được validate qua NFR (BRD Phần 4) có ngưỡng; mỗi NFR có ít nhất một phép đo, và AC phi chức năng nằm trong ma trận với `tech: NFR` (FDVC-S08 §VII).

| Nhóm NFR | Ngưỡng ví dụ | Cách đo | Khi |
|---|---|---|---|
| Performance | ≤ 2 giây ở p95 với 100 yêu cầu đồng thời | Benchmark / load test nhẹ trên môi trường gần thật | Trước phát hành; khi đổi truy vấn nặng |
| Security | Không finding mức Cao; mọi API kiểm `requireRole()` và phạm vi dữ liệu | `pre-release-check` (rà quyền theo vai trò, secret, audit), SAST, header bảo mật | Mỗi lần phát hành |
| Usability | Tối đa 3 bước cho luồng chính; có loading, empty, error state | UAT, exploratory, đối chiếu STYLE_DESIGN | UAT |
| Compatibility | Mobile và desktop, trình duyệt chuẩn công ty | Journey E2E trên viewport, thử tay khi UAT | UAT |
| Reliability | Khôi phục khi lỗi giữa chừng, không mất dữ liệu | Error guessing ở integration (FDVC-S08 §VII), `api/health` | Verify, trước phát hành |

Kiểm thử hiệu năng chuyên sâu và pentest nằm ngoài playbook; khi BRD có NFR cần chúng, ghi ngưỡng trong NFR và nêu rõ ai thực hiện ở PROPOSAL (phần ngoài vibecode).

## VII. Post-Release Feedback — Sau phát hành

- **Lỗi thật thành TC:** mỗi lỗi phát hiện sau phát hành có một TC hoặc ca eval tái hiện đúng lỗi, viết trước khi sửa (Red). Chỉ số "lỗi lọt tier 1" (FDVC-S10 §VIII).
- **Tính năng AI:** lấy mẫu hội thoại thật (đã ẩn danh), ca xấu đưa vào golden set, theo dõi độ lệch so với baseline.
- **Phản hồi người dùng** đi theo FDVC-D01 Phase 6; thay đổi yêu cầu theo FDVC-S05 §IX.4.

## VIII. Checklist — Trước khi phát hành

- [ ] Verify đạt (FDVC-S10 §IX).
- [ ] Exploratory đã làm cho mọi module tier 1; phát hiện đã thành AC hoặc TC.
- [ ] UAT theo kịch bản AC với từng role; Product Owner đồng ý; `docs/releases/UAT-vX.Y.md` đã ghi.
- [ ] Tính năng AI có golden set, tập đối nghịch, ngưỡng và baseline; ràng buộc cứng đạt 100%.
- [ ] Mỗi NFR có phép đo và kết quả; `pre-release-check` không còn finding mức Cao.

## Appendix A. Terminology — Thuật ngữ

| Thuật ngữ | Nghĩa trong tài liệu này |
|---|---|
| Validation | Xác nhận sản phẩm đúng thứ người dùng cần, bằng người dùng thật và dữ liệu gần thật |
| UAT (User Acceptance Testing) | Nghiệm thu của người yêu cầu theo AC, với từng role |
| Exploratory testing | Kiểm thử thủ công có giới hạn thời gian và charter, tìm điều AC chưa nghĩ tới |
| Charter | Một dòng nêu vùng khám phá và rủi ro nhắm tới của một phiên exploratory |
| Eval set, golden set | Bộ ca đánh giá tính năng AI; tập ca chọn lọc có kết quả đã được người duyệt |
| Rubric, LLM-as-judge | Tiêu chí chấm điểm; dùng một model khác để chấm theo rubric |
| Prompt injection | Nội dung đầu vào cố khiến model làm trái chỉ dẫn hay vượt quyền |
| Trajectory | Chuỗi công cụ và bước mà agent AI đã gọi để hoàn thành việc |
| Baseline | Kết quả eval của phiên bản đang chạy, dùng để so khi thay đổi |
| p95 | Phân vị 95: 95% yêu cầu có thời gian phản hồi không quá giá trị này |

## Appendix B. References

- IEEE 1012 — System, Software, and Hardware Verification and Validation.
- Cem Kaner, James Bach, Bret Pettichord, *Lessons Learned in Software Testing*, 2002; Elisabeth Hendrickson, *Explore It!*, 2013 — exploratory testing.
- ISO/IEC 25010:2023 — mô hình chất lượng cho NFR.
- OWASP Top 10 for LLM Applications — tập đối nghịch cho tính năng AI.
- Skill `generate-testcase`: `references/ai-eval.md`, `references/ac-lint.md` §3; skill `pre-release-check`.
- FDVC-S04 BRD Phần 4–5, FDVC-S05 Traceability §IX.4, FDVC-S10 Verification, FDVC-D01 Delivery Workflow Phase 4–6.

## Changelog

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-12 | Thuan | Bản đầu tiên (chờ duyệt cùng skill `generate-testcase`): UAT theo AC và role, exploratory có giới hạn thời gian, eval tính năng AI ba lớp, validate phi chức năng theo NFR, phản hồi sau phát hành, checklist trước phát hành |
