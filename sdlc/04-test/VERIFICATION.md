---
title: Verification — Kiểm chứng code theo AC (chuẩn)
doc_id: FDVC-S10
audience: Technical Supporter, Tech Lead, developer, QA, AI agent
author: Thuan
version: 1.0
created: 2026-11-12
updated: 2026-11-12
status: Draft
language: vi
related: [FDVC-S08 Test Case Design, FDVC-S09 TDD, FDVC-S11 Validation, FDVC-S05 Traceability, FDVC-S06 System Design, FDVC-D01 Delivery Workflow]
---

# VERIFICATION — KIỂM CHỨNG CODE THEO AC

## I. Overview & Scope

**Verification** trả lời câu hỏi: *sản phẩm có được làm đúng cách không*, tức code có thoả đúng AC đã chốt không. Tài liệu chuẩn hoá các tầng test, cổng CI, mutation testing, cách đọc kết quả theo AC và xử lý khi TC fail. **Validation** (sản phẩm có đúng thứ người dùng cần không) ở FDVC-S11.

**Vị trí:** sau Green (FDVC-S09 §V), trước UAT và `pre-release-check` (FDVC-D01 Phase 5.1). Lệnh và script cụ thể: skill `generate-testcase` mục Verify ([SKILL.md](../../skills/generate-testcase/SKILL.md)) và [references/tdd-agents.md](../../skills/generate-testcase/references/tdd-agents.md) §5–7.

## II. Principles — Nguyên tắc

1. **Đọc kết quả theo AC, không theo tổng số test pass.** Một AC đạt khi mọi TC của nó đạt, kể cả TC ẩn, và các TC đó thật sự kiểm đúng điều AC nói.
2. **Rẻ trước, đắt sau.** Test nào chạy được ở tầng thấp thì không đẩy lên tầng cao; CI dừng ở cổng đầu tiên fail.
3. **Chất lượng bộ test đo bằng mutation score**, không bằng phần trăm dòng lệnh.
4. **Không bao giờ sửa test để khớp code.**
5. **Mọi kết quả có bằng chứng:** run CI của commit hiện tại, không phải lời agent báo.

## III. Test Levels & CI Gates — Tầng test và cổng CI

| Tầng | Kiểm gì | Tỷ trọng TC | Chạy khi |
|---|---|---|---|
| Unit / component | Quy tắc nghiệp vụ, tính toán, validation | Đa số | Mỗi commit |
| Integration / API | Hợp đồng giao diện, database, dịch vụ ngoài (sandbox hoặc contract mock) | Vừa phải | Mỗi merge request, module đổi |
| E2E journey | Luồng sống còn xuyên hệ thống | 1–3 | Merge vào nhánh chính, trước release |
| Eval AI | Hành vi tính năng AI (FDVC-S11 §V) | Theo bộ eval | Đổi model, prompt; chạy đêm |

**Cổng CI, từ rẻ đến đắt, dừng ở cổng đầu tiên fail** (stack chuẩn Next.js, Vitest, Playwright, Stryker):

| Cổng | Kiểm | Chạy khi |
|---|---|---|
| 0 Tĩnh | Lint, typecheck, secret scan, audit thư viện | Mỗi commit |
| 1 Unit | TC unit của module đổi | Mỗi commit |
| 2 Integration | TC integration của module đổi | Mỗi merge request |
| 3 E2E smoke | Journey sống còn | Merge vào nhánh chính, trước release |
| 4 Mutation | Phần code đổi của module tier 1 | Merge request chạm module tier 1, hoặc chạy đêm |
| 5 Đối chiếu AC | Khoá test còn nguyên; mọi AC tier 1, 2 Đạt, kể cả TC ẩn | Mỗi merge request |

Lệnh từng cổng: tdd-agents §5. Cổng 0–3 cũng là điều kiện "CI checks" trong Definition of Done ở SYSTEM_DESIGN §6.9.

**Giảm thời gian và loại flaky:**

- **Chạy chọn lọc** theo module bị đổi (bảng `config.modules` của ma trận); chạy toàn bộ mỗi đêm hoặc trước release.
- **Loại flaky từ gốc:** dữ liệu cô lập cho từng TC, database test riêng, seed cố định, đồng hồ giả lập. TC không ổn định bị cách ly và sửa trong một ngày làm việc; retry tối đa một lần và phải ghi nhận, không retry mù để che lỗi.
- **Môi trường tái tạo được** bằng container; dịch vụ ngoài dùng sandbox hoặc contract mock.

## IV. Mutation Testing — Đo chất lượng bộ test

Mutation testing là phần white-box được giữ lại, dùng để **phản hồi** sau khi có code, không để sinh TC trước. Công cụ tạo các bản code bị sửa nhỏ (mutant: đổi `>=` thành `>`, bỏ một dòng); bộ test tốt phải làm fail mutant.

- **Chỉ module tier 1**, chỉ phần code đổi. Mặc định đề xuất **mutation score 70–80%** (`config.mutation_threshold`), hiệu chỉnh theo dự án.
- **Mỗi mutant sống sót chỉ đúng một chỗ thiếu TC:** thêm đúng TC đó (bằng chứng `mutant`, được vượt trần ngân sách FDVC-S08 §VI), đi lại Red cho TC này; hoặc ghi lý do mutant tương đương (không đổi hành vi).
- Stack chuẩn: Stryker với Vitest runner; cấu hình mẫu ở [references/techniques.md](../../skills/generate-testcase/references/techniques.md) §5. Cài thêm gói phải hỏi trước.

## V. AC Reconciliation — Đối chiếu AC

Kết quả đọc từ AC. Script `trace.mjs` tính trạng thái mỗi AC từ thẻ `@AC-xxx` trên test, kết quả CI và mutation report, ghi `docs/testing/TEST_REPORT.md`.

| Trạng thái | Nghĩa | Hệ quả |
|---|---|---|
| Đạt | Mọi TC của AC pass trên commit hiện tại; tier 1 còn cần TC ẩn pass và mutation score module đạt ngưỡng | — |
| Chờ mutation | Tier 1, mọi TC pass nhưng chưa có mutation score | Chạy cổng 4 |
| Không đạt | Có TC fail, hoặc mutation dưới ngưỡng | Quay về Green; xử lý theo §VI |
| Chưa kiểm | AC tier 1, 2 không có TC hoặc TC không chạy | **Chặn merge** |
| Mơ hồ | AC chưa qua cổng AC (FDVC-S08 §IV) | Trả Product Owner |
| Chưa kiểm riêng | Tier 3, phủ bởi smoke / journey | Ghi chú |

**Ma trận truy vết là một bảng duy nhất.** Không tạo RTM mới: kết quả mở rộng cột Test và Kết quả của `docs/TRACEABILITY.md` (FDVC-S05 §IX.1), sinh từ phụ lục RTM của `TEST_REPORT.md`.

| REQ | AC | Tier | Test | Kết quả | Bằng chứng |
|---|---|---|---|---|---|
| REQ-01 | AC-002 | 1 | `transfer.test.ts › TC-002-a, -b, -c` | Pass | Run CI của commit hiện tại |
| REQ-01 | AC-005 | 3 | (E2E-01) | Chưa kiểm riêng | Tier 3 |

**Báo cáo cho người duyệt**, không quá một trang: số AC Đạt / Không đạt / Chưa kiểm theo tier; AC tier 1 không đạt; mutation score; TC vượt trần kèm lý do; khoá test có bị vi phạm không; câu hỏi AC còn mở.

## VI. When a TC Fails — Khi TC fail, ai sửa gì

| Nguyên nhân | Dấu hiệu | Hành động | Ai |
|---|---|---|---|
| Code sai | TC khớp chữ AC, code lệch | Sửa code | Agent Dev |
| TC sai | TC không khớp chữ AC | Sửa TC, người duyệt xác nhận, chạy lại Red cho TC đó | Agent Test + Technical Supporter |
| AC sai / thiếu | TC và code đều đúng chữ AC nhưng không phải điều người dùng muốn | Sửa AC trong BRD, sinh lại TC chỉ cho AC đó | Product Owner |
| Môi trường / flaky | Kết quả không ổn định | Cách ly TC, sửa nguyên nhân | Developer |
| Khoá bị vi phạm | Hash test đổi, test bị skip | Báo ngay; là lỗi quy trình, không phải lỗi test | Technical Supporter |
| TC ẩn fail, TC hiển pass | Code bám test thay vì hành vi | Agent Dev sửa theo hành vi của AC, không được xem TC ẩn | Agent Dev |

**Phản hồi cho Agent Dev** chỉ gồm tên TC fail, expected, actual rút gọn và vùng nghi ngờ (`trace.mjs --feedback`), không lộ nội dung TC ẩn, không gửi toàn bộ log.

## VII. Change Impact — Khi AC thay đổi

Mỗi AC có **hash nội dung** trong ma trận. Khi BRD có version mới:

- AC **giữ nguyên** hash: giữ TC, không sinh lại, không tốn token.
- AC **đổi**: lint lại, sinh lại chỉ các TC của AC đó, xoá duyệt cũ, đi lại duyệt → Red → Green → Verify.
- AC **mới**: như lần đầu. AC **bỏ**: liệt kê TC sẽ gỡ, chờ người duyệt xác nhận.

Phạm vi tác động ngoài test (thiết kế, code, task) dò theo FDVC-S05 §IX.3.

## VIII. Metrics — Chỉ số đo lường

Giá trị mục tiêu là mặc định đề xuất, hiệu chỉnh theo dự án.

| Chỉ số | Cách tính | Mục tiêu |
|---|---|---|
| AC coverage (tier 1–2) | AC có ít nhất một TC pass / AC tier 1–2 | 100% |
| Mutation score (tier 1) | Mutant bị bắt / mutant sinh ra | 70–80% |
| Tỷ lệ Red hợp lệ | TC fail đúng lý do trước khi có code / tổng TC | 100% |
| AC vượt trần TC | Số AC có TC nhiều hơn trần | 0, hoặc có lý do |
| Lỗi lọt tier 1 | Lỗi tier 1 phát hiện sau phát hành; mỗi lỗi thành một TC | Giảm theo thời gian |
| Tỷ lệ flaky | TC không ổn định / tổng TC | Gần 0, sửa trong 1 ngày |
| Token và thời gian mỗi AC | Token + phút để sinh ma trận và mã test | Đo baseline rồi giảm |
| Thời gian CI cổng 0–3 | Phút | Đặt ngân sách thời gian |

## IX. Gate — Trước khi sang UAT và pre-release-check

- [ ] Cổng CI 0–5 xanh trên commit hiện tại; khoá test không bị vi phạm.
- [ ] Mọi AC tier 1, 2 Đạt; không AC nào Chưa kiểm; AC tier 1 có TC ẩn pass.
- [ ] Mutation score của module tier 1 đạt ngưỡng, hoặc mutant còn sống có lý do.
- [ ] Không TC nào bị sửa để khớp code; TC sửa vì sai so với AC có người duyệt xác nhận.
- [ ] `TRACEABILITY.md` cột Test, Kết quả đã cập nhật; báo cáo một trang đã gửi người duyệt.

## Appendix A. Terminology — Thuật ngữ

| Thuật ngữ | Nghĩa trong tài liệu này |
|---|---|
| Verification | Kiểm chứng sản phẩm được làm đúng cách theo đặc tả (AC) |
| Validation | Xác nhận sản phẩm đúng thứ người dùng cần (FDVC-S11) |
| Test pyramid | Nhiều test rẻ ở tầng thấp, ít test đắt ở tầng cao |
| Contract test, contract mock | Test và giả lập dựa trên hợp đồng giao diện của dịch vụ |
| Mutation testing, mutant, mutation score | Tạo bản code bị sửa nhỏ; bộ test tốt làm fail mutant; tỷ lệ mutant bị bắt |
| Equivalent mutant | Mutant không đổi hành vi, không test nào bắt được |
| Flaky test | Test cho kết quả không ổn định trên cùng code |
| AC coverage | Tỷ lệ AC tier 1–2 có ít nhất một TC pass |
| RTM | Ma trận truy vết yêu cầu (FDVC-S05) |

## Appendix B. References

- ISO/IEC/IEEE 29119 — Software testing; IEEE 1012 — System, Software, and Hardware Verification and Validation.
- Mike Cohn, *Succeeding with Agile*, 2009 — test pyramid.
- Yue Jia, Mark Harman, *An Analysis and Survey of the Development of Mutation Testing*, IEEE TSE, 2011.
- Stryker Mutator documentation — Vitest runner, thresholds.
- Skill `generate-testcase`: mục Verify, `references/tdd-agents.md` §5–7, `scripts/trace.mjs`, `scripts/test-lock.mjs`.
- FDVC-S05 Traceability, FDVC-S08 Test Case Design, FDVC-S09 TDD, FDVC-S11 Validation.

## Changelog

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-12 | Thuan | Bản đầu tiên (chờ duyệt cùng skill `generate-testcase`): tầng test và cổng CI 0–5, mutation testing cho module tier 1, trạng thái AC và mở rộng RTM, xử lý khi TC fail, tác động khi AC đổi, chỉ số đo lường, gate trước UAT |
