---
title: Test Case Design — Thiết kế testcase từ AC (chuẩn)
doc_id: FDVC-S08
audience: Technical Supporter, Product Owner, Business Analyst, Tech Lead, QA, AI agent
author: Thuan
version: 1.0
created: 2026-11-12
updated: 2026-11-12
status: Draft
language: vi
related: [FDVC-S04 BRD, FDVC-S05 Traceability, FDVC-S06 System Design, FDVC-S09 TDD, FDVC-S10 Verification, FDVC-S11 Validation, FDVC-D01 Delivery Workflow]
---

# TEST CASE DESIGN — THIẾT KẾ TESTCASE TỪ AC

## I. Overview & Scope

Tài liệu chuẩn hoá cách biến **acceptance criteria (AC)** của BRD thành bộ **testcase (TC)** ít nhất mà lỗi nghiêm trọng vẫn không lọt. Quy trình là **AC-first**: kết quả mong đợi được chốt trước, rồi mới có code. AI viết code rất nhanh và trông hợp lý, nên thứ duy nhất phân biệt "đúng" với "trông có vẻ đúng" là một chuẩn đã có từ trước.

**Phạm vi:** mọi thay đổi có AC (tính năng mới, sửa lỗi, refactor lớn), gồm cả tính năng có AI/LLM bên trong. Không gồm kiểm thử hiệu năng chuyên sâu, pentest; chúng chỉ được nối vào qua NFR có ngưỡng (FDVC-S11 §VI).

**Vị trí trong quy trình** (FDVC-D01 Phase 4):

```
BRD Baseline (AC, FDVC-S04) + SYSTEM_DESIGN (hợp đồng giao diện, FDVC-S06)
   → skill generate-testcase Pha 1: AC lint → tier → ma trận TC   ← tài liệu này
   → người duyệt → Pha 2: mã test, Red, khoá (FDVC-S09)
   → vibecode Green → Verify: cổng CI, đối chiếu AC (FDVC-S10)
   → UAT, exploratory, eval AI (FDVC-S11) → pre-release-check
```

**Bốn tài liệu kiểm thử, mỗi tài liệu trả lời một câu hỏi:**

| Tài liệu | Câu hỏi |
|---|---|
| FDVC-S08 Test Case Design | AC nào đủ để test, test bao nhiêu, bằng kỹ thuật nào, ghi TC ra sao |
| FDVC-S09 TDD | Ai viết test, ai viết code, theo thứ tự nào, chặn gian lận thế nào |
| FDVC-S10 Verification | Code đã làm **đúng cách** theo AC chưa: cổng CI, mutation, đối chiếu AC |
| FDVC-S11 Validation | Sản phẩm có **đúng thứ** người dùng cần không: UAT, exploratory, eval AI, phi chức năng |

Cách làm chi tiết, script và mẫu mã nằm ở skill `generate-testcase` ([SKILL.md](../../skills/generate-testcase/SKILL.md)); tài liệu này nêu chuẩn và lý do, không chép lại skill. Mọi con số (ngưỡng rủi ro, số TC, mutation score) là mặc định đề xuất, hiệu chỉnh trong `config` của ma trận theo dự án.

## II. Principles — Nguyên tắc

1. **AC không kiểm thử được thì không bắt đầu code.** AC không đo được bị trả lại Product Owner.
2. **Kết quả mong đợi có trước code.** TC sinh từ AC và hợp đồng giao diện, không sinh từ code.
3. **Con người giữ oracle.** Agent đề xuất; Product Owner và Technical Supporter duyệt AC, tier và ma trận TC tier 1. Agent không tự định nghĩa thế nào là đúng.
4. **Mỗi TC trả lời được "bỏ TC này thì lỗi nào lọt?"** Không trả lời được thì xoá.
5. **Test theo rủi ro.** Tier 1 test sâu, tier 3 gần như không có TC riêng. Số TC là hệ quả, không phải chỉ tiêu.
6. **Một TC, một mục đích, một kết quả đo được.** Không viết "hoạt động bình thường".
7. **Mọi TC chạy tự động và gắn ID AC.** Test thủ công chỉ dành cho exploratory (FDVC-S11 §IV).
8. **Đo chất lượng bộ test bằng mutation score** ở module tier 1, không bằng phần trăm dòng lệnh (FDVC-S10 §IV).

**Giữ lại từ testing truyền thống:** testing nhằm tìm lỗi, không chứng minh phần mềm hoàn toàn đúng; TC = (input, condition, expected output); nguyên lý Pareto (lỗi dồn vào ít module) là cơ sở xếp tier; test cả input sai và cả việc phần mềm làm điều không được làm.

**Thay thế:**

| Cách cũ | Vì sao bỏ | Thay bằng |
|---|---|---|
| Test đặt cuối chuỗi, code xong mới test | Lỗi phát hiện muộn; AI viết code nhanh hơn nhiều lần | AC-first + TDD hai vòng (FDVC-S09) |
| Coverage = số trường hợp đã test / tổng số trường hợp | Mẫu số gần như vô hạn | AC coverage, risk coverage, mutation score |
| Viết càng nhiều TC càng tốt, "không bỏ sót trường hợp nào" | Không khả thi, sinh TC trùng | Ngân sách TC theo tier (§VI) |
| White-box để định nghĩa TC | Đảo thứ tự: TC phải xuất phát từ AC | Black-box từ AC; white-box (mutation) chỉ để phản hồi |
| Tài liệu TC dài trong Word/Excel, bước đánh số | Nặng, khó bảo trì, tốn token | Schema YAML ngắn, máy đọc được (§VIII) |
| Gieo lỗi thủ công, regression thủ công | Tốn công, không lặp lại được | Mutation testing và regression tự động trong CI |

## III. Process — Quy trình thiết kế

```
AC Baseline → IV. AC lint → V. Rủi ro, tier → VI. Ngân sách → VII. Kỹ thuật → VIII. Ma trận YAML → IX. Duyệt
                 │ AC không đạt: gửi câu hỏi một lần cho Product Owner, AC khác vẫn làm tiếp
```

Skill `generate-testcase` làm Pha 1 theo đúng thứ tự này (SKILL.md Bước 0–5): chỉ đọc AC và hợp đồng giao diện (SYSTEM_DESIGN §3–§6, schema Prisma, chữ ký `export`), **không đọc code cài đặt**; chạy tăng dần theo hash AC; dừng ở cổng duyệt.

## IV. AC Gate — Cổng Definition of Ready cho AC

AC là đầu vào duy nhất để sinh TC. Một AC **đạt** khi agent viết được TC từ chính nó mà không phải hỏi lại.

| Mã | Điều kiện | AC không đạt khi |
|---|---|---|
| L0 | Đã viết xong | Còn ô mẫu `[...]` |
| L1 | Một hành vi, một AC | When có hai hành động độc lập, hoặc Then có hai kết quả không phụ thuộc nhau |
| L2 | Given–When–Then có dữ liệu cụ thể | Không có số, giá trị, trạng thái |
| L3 | Kết quả quan sát được | Then không nói output, trạng thái lưu, tác dụng phụ (giao dịch, thông báo, log), mã lỗi, và điều **không** được xảy ra |
| L4 | Không từ mơ hồ | "nhanh", "bình thường", "thân thiện", "hợp lệ" chưa định nghĩa; NFR không có ngưỡng |
| L5 | Có metadata | Không có FR cha (loại và tier do agent đề xuất) |
| L6 | FR tier 1 có AC từ chối / lỗi | FR chạm tiền, quyền, dữ liệu khó khôi phục chỉ có AC thành công |

| AC xấu | Vấn đề | AC tốt |
|---|---|---|
| "Đăng nhập hoạt động bình thường" | L2, L3, L4 | **Given** tài khoản bị khoá sau 5 lần sai liên tiếp, **When** nhập đúng mật khẩu, **Then** từ chối với `LOGIN_LOCKED` và không tạo session |
| "Hệ thống chuyển tiền nhanh" | L4 | **Then** phản hồi ≤ 2 giây ở p95 với 100 yêu cầu đồng thời |
| "Xử lý số tiền hợp lệ" | L4 | **Given** số tiền từ 10.000 đến 50.000.000 VND (gồm hai đầu), **When** chuyển, **Then** giao dịch `SUCCESS`, số dư hai ví đổi đúng số tiền |

**AC lint.** Agent đọc từng AC, gắn cờ AC không đạt, và với FR tier 1 rà thêm AC còn thiếu (đối tượng không hợp lệ, quyền, lặp và đồng thời, giới hạn, trạng thái, tác dụng phụ). Mọi câu hỏi gom lại gửi **một lần**, bằng ngôn ngữ nghiệp vụ, mỗi câu kèm đề xuất cụ thể để Product Owner chỉ cần "đồng ý" hoặc sửa số. Agent chỉ đề xuất; AC chỉ được chốt khi BRD được sửa và tăng version (FDVC-S05 §IX.4). Dừng ở đây rẻ hơn nhiều so với viết TC trên AC sai.

**Không phải lỗi AC:** thiếu tên hàm, tên bảng, mã lỗi kỹ thuật. Chúng lấy từ SYSTEM_DESIGN §3–§5; SYSTEM_DESIGN cũng không có thì ghi `[Chưa có contract]` và hỏi Technical Supporter, không hỏi Product Owner.

Chi tiết và mẫu câu hỏi: [references/ac-lint.md](../../skills/generate-testcase/references/ac-lint.md).

## V. Risk Tiering — Chấm rủi ro, xếp tier

Mỗi AC được chấm **R = I × L**, mỗi điểm từ 1 đến 5.

| Điểm | Tác động I (Product Owner xác nhận) | Khả năng lỗi L (Technical Supporter xác nhận) |
|---|---|---|
| 5 | Mất tiền, rò rỉ hoặc mất dữ liệu, vi phạm pháp lý, hệ thống ngừng | Logic phức tạp, nhiều nhánh, tích hợp ngoài, xử lý đồng thời |
| 4 | Người dùng không hoàn thành được luồng lõi | Nhiều code mới, ít tiền lệ |
| 3 | Sai lệch dữ liệu sửa được, tính năng chính suy giảm | Thay đổi vừa phải |
| 2 | Phiền toái, có cách vòng | Logic đơn giản, dùng thư viện chuẩn |
| 1 | Thẩm mỹ, ít người dùng | Cấu hình hoặc nội dung tĩnh |

**Tier:** tier 1 (sống còn) khi R ≥ 15, hoặc I = 5, hoặc một câu "có" dưới đây; tier 2 (quan trọng) khi R từ 8 đến 14; tier 3 (thấp) khi R ≤ 7.

**Năm câu hỏi sống còn** (một câu "có" là tier 1): đụng tới **tiền**, giá, thanh toán, đối soát? Liên quan **xác thực, phân quyền**, phạm vi dữ liệu, dữ liệu cá nhân? Ghi, xoá, migrate **dữ liệu khó khôi phục**? Hỏng thì người dùng **không dùng được sản phẩm**? Gọi hệ thống ngoài với hành động **không hoàn tác được**, hoặc cho agent quyền làm vậy?

**Chấm L bằng dữ liệu khi có:** lịch sử lỗi của module, số nhánh trong BR, tích hợp ngoài, tần suất sửa gần đây. Cộng 1 điểm L khi code sẽ do AI viết mới và dự án **chưa có tiền lệ**; dự án vibecode gần như mọi code do AI viết, nên không cộng mặc định.

**Ai quyết định:** agent đề xuất `i`, `l`, `tier` kèm lý do một dòng (`tier_status: proposed`); người duyệt xác nhận (`confirmed`). Đổi tier phải có lý do; agent không tự đổi tier đã xác nhận. Chi tiết: [references/risk-budget.md](../../skills/generate-testcase/references/risk-budget.md) §1–2.

## VI. Test Budget — Ngân sách testcase

| Tier | Số TC mỗi AC (điển hình) | Trần | Bắt buộc |
|---|---|---|---|
| 1 | 2–4 | 5 | 1 happy path; biên **hai phía** cho mọi điều kiện số hay khoảng; ít nhất 1 TC từ chối / lỗi mỗi FR; invariant nếu có; phân quyền nếu AC liên quan; ít nhất 1 TC ẩn mỗi FR (FDVC-S09 §VIII) |
| 2 | 1–2 | 3 | 1 happy path + 1 TC cho lỗi hay biên rủi ro cao nhất |
| 3 | 0 | 1 | Không có TC riêng: nằm trong smoke, journey, hoặc test mức thấp sẵn có |

Toàn dự án thêm **1–3 journey E2E** cho luồng sống còn, không tính theo AC. Mọi AC tier 1, 2 có ít nhất một TC truy vết được. Một TC được phủ nhiều AC khi dữ liệu của nó thật sự kiểm cả hai.

**Đơn vị đếm** là một kịch bản có kết quả mong đợi riêng (một dòng ma trận). Tham số hoá (`it.each`) trên nhiều giá trị cùng lớp vẫn là một TC.

**Ước lượng để lập kế hoạch:** N ≈ 3·A1 + 1,5·A2 + 0,5·A3 + J (A = số AC mỗi tier, J = số journey). Đây là con số ước chi phí, không phải chỉ tiêu.

**Năm quy tắc lọc TC thừa:**

1. **"Lỗi nào lọt?"** Mỗi TC có `catches` một dòng. "Kiểm tra chức năng chuyển tiền" không phải `catches`; "Chấp nhận 9.999 VND" là `catches`.
2. **Một lớp tương đương, một đại diện;** với biên giữ cả đúng biên và sát ngoài biên.
3. **Gộp TC trùng:** cùng lớp, cùng biên, cùng kết quả.
4. **Giảm tổ hợp:** pairwise thay tổ hợp đầy đủ, bảng quyết định đã rút gọn luật, property-based thay nhiều ví dụ của cùng một bất biến.
5. **Vượt trần chỉ khi có bằng chứng:** lỗi thật đã lọt (`bug`), mutant sống sót ở tier 1 (`mutant`), hoặc người duyệt yêu cầu kèm lý do (`reviewer`); ghi `over_cap_reason`.

## VII. Techniques — Kỹ thuật thiết kế testcase

Mỗi dạng AC có một kỹ thuật cho ra ít TC nhất mà vẫn phủ đúng lớp lỗi hay gặp. Lớp, biên, luật, chuyển trạng thái rút **từ chữ của AC và BR**, không từ code.

| Dạng AC | Kỹ thuật (`tech`) | Cách áp dụng | Số TC điển hình |
|---|---|---|---|
| Giá trị số, khoảng, độ dài | Equivalence partitioning + boundary value (`EP`, `BVA`) | Mỗi biên: 1 giá trị đúng biên, 1 giá trị sát ngoài | 2–4 mỗi khoảng |
| Nhiều điều kiện kết hợp | Decision table (`DT`) | Rút gọn luật trùng, mỗi luật còn lại 1 TC | Số luật sau rút gọn |
| Vòng đời, trạng thái | State transition (`ST`) | Mỗi chuyển hợp lệ 1 TC; chuyển cấm chỉ ở tier 1 | Chuyển hợp lệ + 1–2 chuyển cấm |
| Nhiều tham số độc lập | Pairwise (`PW`) | Phủ mọi cặp giá trị, không phủ mọi tổ hợp | Vài TC thay hàng chục |
| Bất biến nghiệp vụ (bảo toàn tiền, tồn không âm, idempotent) | Property-based (`PBT`) | 1 property, input ngẫu nhiên trong miền AC, cố định seed | 1 |
| Phân quyền, phạm vi dữ liệu | Ma trận vai trò × hành động (`AUTHZ`) | Ô cấm quan trọng + 1 ô cho phép mỗi vai trò, từ SYSTEM_DESIGN §3.3–3.4 | Theo hành động tier 1 |
| Lỗi, ngoại lệ, độ bền | Error guessing (`EG`) | Rỗng / null, trùng lặp, quá dài, timeout, đồng thời, gửi lại yêu cầu | 1–2 mỗi rủi ro thật |
| Luồng người dùng lõi | Journey (`E2E`) | 1 happy path xuyên các tầng | 1–3 cả dự án |
| Phi chức năng | Ngưỡng + công cụ (`NFR`) | FDVC-S11 §VI | Theo ngưỡng |
| Tính năng AI/LLM | Eval set (`EVAL`) | FDVC-S11 §V | Theo bộ eval |

**Thứ tự ưu tiên** (rẻ, phủ rộng trước): PBT, BVA, DT → ST → PW → EG → E2E.

**Chọn `level` thấp nhất kiểm được điều AC nói:** `unit` cho quy tắc, công thức, validation thuần; `integration` cho server action / API + database (trạng thái lưu, transaction, quyền ở server); `e2e` chỉ cho journey. AI giỏi liệt kê lớp, biên, tổ hợp; con người kiểm các lớp đó có đúng nghiệp vụ không.

Bảng chọn đầy đủ và mẫu mã theo từng kỹ thuật: [references/techniques.md](../../skills/generate-testcase/references/techniques.md).

## VIII. Test Case Schema — Định dạng testcase

Một TC là một bản ghi có cấu trúc trong `docs/testing/test-matrix.yaml`, một dòng mỗi trường, không văn xuôi: ngắn để agent đọc ghi ít token, máy đọc được để sinh bảng duyệt và ma trận truy vết.

```yaml
- id: TC-002-a                # TC-<số AC chính>-<chữ>
  ac: AC-002                  # truy vết, bắt buộc; nhiều AC thì [AC-001, AC-002]
  tier: 1
  level: integration          # unit | integration | e2e | eval | nfr
  tech: BVA                   # EP | BVA | DT | ST | PW | PBT | EG | AUTHZ | E2E | EVAL | NFR
  kind: reject                # happy | boundary | reject | error | invariant | authz | state | nfr | eval
  catches: "Chấp nhận 9.999 VND (sát dưới mức tối thiểu)"
  given: {fixture: wallet_pair, balance: 1000000}
  when: {amount: 9999}
  then: {code: INVALID_AMOUNT, balance_a: 1000000, tx_count: 0}
  hidden: false               # true = TC ẩn, Agent Dev không thấy
```

**Quy tắc trường:**

- `ac`, `tier`, `tech`, `catches` bắt buộc.
- `then` là **hằng số chép từ AC / BR** (số, mã lỗi, trạng thái, thông báo), gồm cả trạng thái lưu và tác dụng phụ; không tính bằng hàm đang test.
- Tiền điều kiện dùng **fixture có tên**, không mô tả từng bước; bước thực hiện nằm trong mã test.
- Mã test đặt tên chứa ID TC và thẻ AC: `it("TC-002-a @AC-002 từ chối 9.999 VND")`, để truy vết bằng công cụ (FDVC-S05 §III.1 mức 7).
- TC cho tính năng AI dùng cùng khung, thay `then` bằng `checks`, `runs`, `pass_rate` (FDVC-S11 §V).

**Hai dạng từ một nguồn:** YAML là nguồn sự thật cho agent và CI; bảng duyệt `docs/testing/TEST_REVIEW.md` sinh từ YAML bằng script, không sửa tay. Định dạng đầy đủ (config, acs, fixtures, journeys, smoke, questions): [references/schema.yaml](../../skills/generate-testcase/references/schema.yaml).

**File kiểm thử trong dự án:**

| File | Vai trò |
|---|---|
| `docs/testing/test-matrix.yaml` | Nguồn sự thật: config, AC + tier + hash, TC, journey, smoke, câu hỏi |
| `docs/testing/TEST_REVIEW.md` | Bảng duyệt cho người, sinh bằng script |
| `docs/testing/test-lock.json` | Hash file test + bản ghi Red (FDVC-S09 §VI) |
| `docs/testing/TEST_REPORT.md` | Đối chiếu AC sau Green (FDVC-S10 §V) |
| `tests/{unit,integration,holdout,e2e,evals}/` | Mã test |
| `docs/TRACEABILITY.md` cột Test, Kết quả | Truy vết AC → test (FDVC-S05 §IX.1) |

## IX. Review & Approval — Duyệt ma trận

Ma trận dừng ở cổng duyệt trước khi sinh mã test. AC tier 1 luôn cần duyệt; tier 2 theo `config.tier2_review` (`all`, `sample`, `auto`).

| Người duyệt | Xác nhận |
|---|---|
| Product Owner | Điểm I và tier; `then` đúng điều họ muốn; trả lời câu hỏi AC |
| Technical Supporter | Điểm L; lớp và biên đủ chưa; TC ẩn; AC `[Chưa có contract]` |

**Checklist duyệt** (mỗi module tier 1; tier 2 chọn mẫu):

- [ ] Mọi AC tier 1, 2 đã qua lint có ít nhất một TC; không TC nào thiếu AC.
- [ ] `then` là hằng số đo được lấy từ AC, không tính bằng code.
- [ ] Mỗi TC có `catches` hợp lý; không còn TC thừa; số TC trong ngân sách hoặc có lý do vượt trần.
- [ ] Biên hai phía cho mọi điều kiện số hay khoảng ở tier 1.
- [ ] Mỗi FR tier 1 có TC từ chối / lỗi, TC phân quyền nếu liên quan, và TC ẩn.
- [ ] Câu hỏi AC đã gửi một lần, có đề xuất.

Duyệt xong, ma trận ghi `approved: {by, date, tc_hash}` cho từng AC; skill mới được sang Pha 2 (FDVC-S09).

## X. Example — Ví dụ chuyển tiền giữa hai ví nội bộ (giả định)

FR chuyển tiền có 5 AC sau khi qua cổng AC:

| AC | Nội dung rút gọn | Tier |
|---|---|---|
| AC-001 | Ví A đủ số dư (≥ tiền + phí), chuyển 10.000–50.000.000 VND tới ví B đang hoạt động → A giảm tiền + phí, B tăng đúng số tiền, 1 giao dịch `SUCCESS`, tổng tiền bảo toàn | 1 |
| AC-002 | Số tiền dưới 10.000 hoặc trên 50.000.000 → từ chối `INVALID_AMOUNT`, số dư không đổi | 1 |
| AC-003 | Số dư không đủ → từ chối `INSUFFICIENT_FUNDS`, không tạo giao dịch | 1 |
| AC-004 | Cùng idempotency key gửi hai lần → chỉ trừ tiền một lần | 1 |
| AC-005 | Người nhận được thông báo trong 60 giây | 3 |

Ma trận thu được: 7 TC + 1 journey, so với ước lượng ≈ 13,5.

| TC | AC | Kỹ thuật | Bắt lỗi gì | Ẩn |
|---|---|---|---|---|
| TC-001-a | 001, 002, 003 | EP + BVA | Sai số dư khi số tiền = 10.000 và số dư đúng bằng tiền + phí | Không |
| TC-001-b | 001 | PBT | Mất hoặc sinh ra tiền với số tiền ngẫu nhiên trong khoảng | Có |
| TC-002-a | 002 | BVA | Chấp nhận 9.999 | Không |
| TC-002-b | 002 | BVA | Chấp nhận 50.000.001 | Không |
| TC-002-c | 002 | BVA | Từ chối nhầm 50.000.000 (biên trên hợp lệ) | Không |
| TC-003-a | 003 | BVA | Chấp nhận khi số dư = tiền + phí − 1 | Không |
| TC-004-a | 004 | EG | Trừ tiền hai lần khi gửi lặp đồng thời | Có |
| E2E-01 | 001, 005 | E2E | Luồng chuyển tiền không hoàn tất từ màn hình tới thông báo | Không |

TC-001-a vừa là happy path vừa là biên dưới của số tiền và biên số dư, nên mỗi lớp biên chỉ phủ một lần; liệt kê đủ 5 lớp số tiền × 3 lớp số dư sẽ là 15 tổ hợp. AC lint còn gắn cờ L6: chưa có AC khi ví nhận bị khoá hoặc không tồn tại; nếu Product Owner thêm AC đó (tier 1), chỉ cần thêm một TC từ chối.

## Appendix A. Terminology — Thuật ngữ

| Thuật ngữ | Nghĩa trong tài liệu này |
|---|---|
| Acceptance criteria (AC) | Tiêu chí nghiệm thu Given–When–Then trong BRD Phần 5; là oracle gốc của mọi TC |
| Oracle | Nguồn quyết định kết quả đúng; ở đây là AC và BR, không phải code |
| Definition of Ready (DoR) | Điều kiện để AC được đưa vào sinh TC (§IV) |
| Testcase (TC) | Bộ (input, condition, expected output) có ID, kiểm một điều của AC |
| Tier | Mức rủi ro 1–3 của AC, quyết định ngân sách TC |
| Equivalence partitioning, Boundary value analysis | Chia miền input thành lớp xử lý như nhau; test ở đúng biên và sát ngoài biên |
| Decision table, State transition, Pairwise | Bảng điều kiện → hành động; chuyển giữa các trạng thái; phủ mọi cặp giá trị tham số |
| Property-based testing | Kiểm một bất biến trên nhiều input sinh ngẫu nhiên, cố định seed |
| Error guessing | Đoán lỗi theo danh mục (rỗng, trùng, đồng thời, timeout…) |
| Fixture | Bộ dữ liệu chuẩn bị có tên, dùng chung giữa các TC |
| Journey E2E | Kịch bản end-to-end xuyên các tầng cho một luồng sống còn |

## Appendix B. References

- Glenford J. Myers, *The Art of Software Testing*, 3rd Edition, Wiley, 2011 — nguyên tắc testing, equivalence partitioning, boundary value.
- ISO/IEC/IEEE 29119-4 — Test techniques.
- Tài liệu *Quy trình Testing & Sinh Testcase cho SDLC Agentic (AC-first, TDD thời đại AI)*, Thuan, 2026-11-12 — nguồn của bộ chuẩn FDVC-S08 → S11.
- Skill `generate-testcase`: `SKILL.md`, `references/ac-lint.md`, `risk-budget.md`, `techniques.md`, `schema.yaml`.
- FDVC-S04 BRD, FDVC-S05 Traceability, FDVC-S06 System Design, FDVC-S09 TDD, FDVC-S10 Verification, FDVC-S11 Validation.

## Changelog

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-12 | Thuan | Bản đầu tiên (chờ duyệt cùng skill `generate-testcase`): nguyên tắc AC-first, cổng AC L0–L6, chấm rủi ro I×L và tier, ngân sách TC và năm quy tắc lọc, bảng kỹ thuật, schema `test-matrix.yaml`, duyệt ma trận, ví dụ chuyển tiền |
