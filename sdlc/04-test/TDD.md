---
title: TDD — Test-Driven Development với AI agent (chuẩn)
doc_id: FDVC-S09
audience: Technical Supporter, Tech Lead, developer, QA, AI agent
author: Thuan
version: 1.0
created: 2026-11-12
updated: 2026-11-12
status: Draft
language: vi
related: [FDVC-S08 Test Case Design, FDVC-S10 Verification, FDVC-S11 Validation, FDVC-S04 BRD, FDVC-S06 System Design, FDVC-D01 Delivery Workflow]
---

# TDD — TEST-DRIVEN DEVELOPMENT VỚI AI AGENT

## I. Overview & Scope

Tài liệu chuẩn hoá cách viết test **trước** code khi code do AI agent viết: ai được thấy gì, sửa gì, theo thứ tự nào, và cơ chế nào chặn agent tự chấm bài của mình. Đầu vào là ma trận TC đã duyệt (FDVC-S08); đầu ra là bộ test đã thấy fail đúng lý do, đã khoá, và code làm cho nó pass, sẵn sàng cho Verify (FDVC-S10).

**Phạm vi:** mọi task trong `BACKLOG.md` có AC (FDVC-D01 Phase 4). Cách làm cụ thể, lệnh và script ở skill `generate-testcase` Bước 6–8 ([SKILL.md](../../skills/generate-testcase/SKILL.md)) và [references/tdd-agents.md](../../skills/generate-testcase/references/tdd-agents.md).

## II. Principles — Nguyên tắc

1. **Kết quả mong đợi có trước code.** Test viết từ AC và hợp đồng giao diện, không từ cài đặt.
2. **Đừng tự test chương trình của mình**, giờ áp dụng cho cả agent và là cơ chế bắt buộc, không phải lời khuyên. Cùng một agent viết cả test lẫn code trong cùng ngữ cảnh thì test dễ lặp lại đúng sai lầm của code và luôn pass.
3. **Test phải thấy fail trước.** Test pass ngay từ đầu không chứng minh được gì.
4. **Không bao giờ sửa test để khớp code.** Test chỉ đổi khi AC đổi hoặc test sai so với AC (FDVC-S10 §VI).
5. **Chặn bằng cơ chế, không bằng lời dặn.** Quyền ghi, hash, CI; chỉ dẫn trong prompt chỉ là lớp phụ.
6. **Phản hồi gọn.** Agent Dev chỉ nhận tên TC fail, expected và actual rút gọn, không nhận toàn bộ log.

## III. Two-Loop TDD — TDD hai vòng

```
Vòng ngoài:  AC ──→ acceptance test (API / hành vi) ── Red ─────────────────────────────→ Green khi tính năng xong
                         │
Vòng trong:              └─→ mỗi BR: unit test Red → Green → Refactor → BR tiếp theo …
```

| Vòng | Mức | Giữ điều gì | Kết thúc khi |
|---|---|---|---|
| Ngoài (outside-in) | Integration: server action / API + database | Đúng yêu cầu: hành vi người dùng thấy | Mọi TC của AC pass, kể cả TC ẩn |
| Trong (inside-out) | Unit: quy tắc, công thức, validation | Code nhỏ, mỗi BR có test | BR pass và code đã dọn |

Vòng ngoài là TC trong ma trận; vòng trong là test riêng của Agent Dev khi cần, không thay TC của ma trận và không tính vào ngân sách.

## IV. Agent Roles — Vai trò và quyền hạn

| Vai trò | Là ai | Được thấy | Được sửa | Không được |
|---|---|---|---|---|
| Người duyệt | Product Owner (I, `then` đúng nghiệp vụ); Technical Supporter (L, ma trận tier 1, cơ chế khoá) | AC, `TEST_REVIEW.md`, báo cáo | AC (qua BRD mới), tier, duyệt ma trận | — |
| Agent Test | Phiên chạy `generate-testcase` | AC, SYSTEM_DESIGN §3–§6, schema Prisma, `package.json`, `tests/fixtures/`, dòng `export` của code | `docs/testing/`, `tests/`, stub `NOT_IMPLEMENTED` ở file chưa tồn tại | Đọc thân hàm cài đặt, sửa code, đổi AC hay tier đã xác nhận |
| Agent Dev | Phiên vibecode làm task | AC, test hiển (chỉ đọc), code, phản hồi `--feedback` | Code nguồn | Đọc `tests/holdout/`, `docs/testing/`; sửa, xoá, skip test; đổi tier |
| Agent Verify | Script `trace.mjs`, `test-lock.mjs verify`, CI | Mọi kết quả test | Báo cáo | Sửa code hay test |

Agent Test và Agent Dev chạy ở **hai phiên khác nhau** (khác ngữ cảnh), khác model nếu có thể. Phiên đang vibecode một module không sinh test cho module đó; mở phiên mới hoặc subagent chỉ nhận AC và hợp đồng.

## V. Red, Green, Refactor — Bốn bước

| Bước | Ai | Làm gì | Đạt khi | Giới hạn |
|---|---|---|---|---|
| 1. Red | Agent Test | Viết mã test từ ma trận đã duyệt; tạo stub đúng chữ ký SYSTEM_DESIGN §5 nếu file code chưa có; chạy | Mọi TC fail **đúng lý do**: assertion lệch hoặc `NOT_IMPLEMENTED`. Sai lý do: cú pháp, import, kiểu, fixture, không kết nối database | Sửa test hoặc fixture, không sửa code; tối đa 3 vòng |
| 2. Green | Agent Dev | Viết code đơn giản nhất cho test hiển pass; chạy test trừ `tests/holdout/` | Test hiển pass | Tối đa 5 vòng; quá thì dừng, báo người |
| 3. Refactor | Agent Dev | Dọn code khi mọi test vẫn xanh | Không đổi hành vi, không chạm test | — |
| 4. Verify | Agent Verify | Chạy đủ cổng CI kể cả TC ẩn, đối chiếu AC | FDVC-S10 | — |

Bước Red ghi **bản ghi Red và hash từng file test** vào `docs/testing/test-lock.json`; bước Verify kiểm lại hash đó. Red đạt thì cột Kết quả của `TRACEABILITY.md` ghi `Red` cho các AC vừa làm.

## VI. Enforcement — Cơ chế khoá

| Mức | Cơ chế | Chặn được |
|---|---|---|
| Bắt buộc | `test-lock.mjs verify` trong CI và trước khi đánh dấu task `done` | Sửa, xoá file test sau Red; `.skip`, `.only`, `.todo` |
| Bắt buộc | Bản ghi Red cho mọi TC trong `test-lock.json` | Test pass ngay từ đầu |
| Khuyến nghị | Quy tắc trong `AGENT.md`: Agent Dev không đọc `tests/holdout/`, `docs/testing/`, không sửa `tests/` | Agent Dev nhìn TC ẩn |
| Khuyến nghị | `permissions.deny` của phiên dev cho `Read(tests/holdout/**)`, `Read(docs/testing/**)`, `Edit(tests/**)`, `Write(tests/**)` | Đọc TC ẩn, sửa test |
| Khuyến nghị | GitLab CODEOWNERS / protected path cho `tests/**`, `docs/testing/**`; CI từ chối merge request vừa sửa test vừa sửa code nguồn khi chưa có phê duyệt | Commit lẫn test và code |

Skill chỉ đề xuất các cấu hình khuyến nghị ở bàn giao; Technical Supporter quyết định bật.

## VII. Anti-Gaming — Lỗi đặc trưng của AI và cách chặn

| Hành vi sai | Dấu hiệu | Chặn bằng |
|---|---|---|
| Hard-code kết quả để qua test | Nhánh `if` theo đúng giá trị của test | Property-based, TC ẩn, mutation (FDVC-S10 §IV) |
| Test tautological | Expected tính bằng chính hàm đang test | `then` là hằng số từ AC (FDVC-S08 §VIII) |
| Sửa / xoá / skip test cho pass | Diff chạm file test | Khoá quyền ghi, kiểm hash |
| Test pass ngay lần đầu | Không có bản ghi Red | Từ chối ghi khoá |
| Gọi API hay thư viện không tồn tại | Lỗi runtime, import | Chạy thật trong CI; stub đúng contract |
| Phủ nhiều dòng nhưng assert yếu | Coverage cao, mutation score thấp | Mutation score ở module tier 1 |
| Bám test thay vì hành vi | TC ẩn fail khi TC hiển pass | TC ẩn; báo cáo đánh dấu "nghi code bám test" |

## VIII. Hidden Test Cases — TC ẩn (holdout)

Với mỗi FR có AC tier 1, giữ ít nhất một TC (`hidden: true`) không đưa cho Agent Dev, chỉ chạy ở Verify. TC ẩn fail trong khi TC hiển pass nghĩa là code đang bám vào test thay vì hành vi.

- **Chọn TC khác dạng** với TC hiển cùng AC: property-based, biên phía còn lại, ca lặp hoặc đồng thời.
- **Không ẩn happy path duy nhất** của một AC; Agent Dev cần ít nhất một test hiển để làm Green.
- **Đặt ở `tests/holdout/`**, phản hồi Verify cho Agent Dev không lộ nội dung TC ẩn.
- TC ẩn không làm tăng số TC, chỉ đổi chỗ để. Tính năng AI: một phần dataset eval để riêng (FDVC-S11 §V).

## IX. Checklist — Trước khi bàn giao Green

- [ ] Ma trận đã duyệt; mọi TC đã viết có bản ghi Red đúng lý do và hash trong `test-lock.json`.
- [ ] Agent Test và Agent Dev ở hai phiên khác nhau; Agent Dev không có quyền sửa test (đã kiểm cơ chế, không chỉ dựa vào chỉ dẫn).
- [ ] Mỗi FR tier 1 có TC ẩn ở `tests/holdout/`.
- [ ] Green không quá 5 vòng; Refactor không chạm test.
- [ ] `test-lock.mjs verify` sạch trước khi đánh dấu task `done`.

## Appendix A. Terminology — Thuật ngữ

| Thuật ngữ | Nghĩa trong tài liệu này |
|---|---|
| TDD (Test-Driven Development) | Viết test trước, thấy fail, viết code cho pass, rồi dọn code |
| Red / Green / Refactor | Test fail đúng lý do / code làm test pass / dọn code không đổi hành vi |
| Outside-in, Inside-out | Đi từ acceptance test xuống chi tiết / đi từ unit lên tích hợp |
| Acceptance test | Test mức hành vi kiểm một AC |
| Stub | Hàm đúng chữ ký, thân chỉ `throw new Error("NOT_IMPLEMENTED")`, để Red fail đúng lý do |
| Holdout (TC ẩn) | TC giữ lại không cho Agent Dev thấy, chỉ chạy ở Verify |
| Test lock | Hash file test và bản ghi Red, dùng để phát hiện test bị sửa |
| Tautological test | Test có expected tính bằng chính logic đang test, nên luôn pass |

## Appendix B. References

- Kent Beck, *Test-Driven Development: By Example*, Addison-Wesley, 2002 — Red–Green–Refactor.
- Steve Freeman, Nat Pryce, *Growing Object-Oriented Software, Guided by Tests*, 2009 — TDD hai vòng, outside-in.
- Skill `generate-testcase`: `SKILL.md` Bước 6–8, `references/tdd-agents.md`, `references/techniques.md` §2–4.
- FDVC-S08 Test Case Design, FDVC-S10 Verification, FDVC-D01 Delivery Workflow Phase 4.

## Changelog

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-12 | Thuan | Bản đầu tiên (chờ duyệt cùng skill `generate-testcase`): TDD hai vòng, bốn vai trò agent và quyền hạn, Red / Green / Refactor có giới hạn vòng, cơ chế khoá bắt buộc và khuyến nghị, lỗi đặc trưng của AI, TC ẩn |
