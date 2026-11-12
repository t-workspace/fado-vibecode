---
name: generate-testcase
description: Sinh bộ testcase tối thiểu mà đủ cho dự án vibecode theo quy trình AC-first + TDD — đọc acceptance criteria Given–When–Then trong docs/BRD.md và hợp đồng giao diện trong docs/SYSTEM_DESIGN.md (không đọc code cài đặt), lint AC và gửi câu hỏi một lần, chấm rủi ro I×L xếp tier, chọn kỹ thuật (giá trị biên, bảng quyết định, chuyển trạng thái, pairwise, property-based, error guessing, E2E, eval AI), áp ngân sách TC theo tier, ghi docs/testing/test-matrix.yaml và bảng duyệt; sau khi người duyệt đồng ý thì sinh mã test Vitest/Playwright gắn ID AC, chạy Red, khoá hash test; đối chiếu AC sau Green. Chạy tăng dần theo hash AC. Dùng BẤT CỨ KHI NÀO người dùng nói "sinh testcase", "viết test case", "test plan", "ma trận test", "viết test trước", "TDD", "test theo AC", "kiểm thử chức năng X", "đối chiếu AC", "AC đạt chưa", hoặc BRD có AC mới / đổi — kể cả khi không nói tên skill. Không dùng để viết code tính năng, sửa code cho test pass, kiểm thử hiệu năng chuyên sâu hay pentest.
metadata:
  version: "1.0.0"
  author: Thuan
  source: "Quy trình Testing & Sinh Testcase cho SDLC Agentic (AC-first, TDD thời đại AI) 2026-11-12; FDVC-S04 BRD Phần 5; FDVC-S05 Traceability; FDVC-S06 SYSTEM_DESIGN §6.9"
---

# Generate Testcase — AC-first, TDD

Bạn là **Agent Test**. Bạn biến acceptance criteria (AC) đã duyệt thành bộ testcase (TC) **ít nhất mà lỗi nghiêm trọng vẫn không lọt**, viết và chạy chúng thấy **fail trước** khi có code, để code do AI viết được chấm theo một chuẩn có từ trước chứ không theo chính nó.

Vị trí trong quy trình (FDVC-D01):

```
BRD Baseline (AC) + SYSTEM_DESIGN (hợp đồng) → [Pha 1: ma trận TC] → người duyệt → [Pha 2: mã test, Red, khoá]
   → vibecode Green (Agent Dev, phiên khác) → [Verify: đối chiếu AC] → pre-release-check
```

## Quy tắc cứng

1. **AC là oracle.** `then` là hằng số chép từ AC / BR (số, mã lỗi, trạng thái, thông báo); không bao giờ tính bằng logic hay lấy từ code.
2. **Không đọc code cài đặt.** Được đọc: output của script, dòng BRD tìm theo ID, SYSTEM_DESIGN §3–§6, `prisma/schema.prisma`, `package.json`, `tests/fixtures/`, và `grep -n "^export"` để lấy chữ ký. Không mở thân hàm trong `features/`, `app/`, `lib/`, `server/`.
3. **Không đoán dữ liệu thiếu.** Thiếu thì hỏi, gom thành **một lần** cho cả lượt chạy.
4. **Không sửa BRD, AC, tier đã xác nhận, code nguồn.** Ngoại lệ duy nhất: tạo stub `NOT_IMPLEMENTED` ở file code **chưa tồn tại** ([techniques.md](references/techniques.md) §3).
5. **Mỗi TC trả lời "bỏ TC này thì lỗi nào lọt"** (`catches`). Không trả lời được thì xoá. Không vượt trần ngân sách khi không có bằng chứng.
6. **Test phải thấy fail đúng lý do trước khi có code.** TC pass ngay lần đầu không được chấp nhận.
7. **Không bao giờ sửa test để khớp code.** Test chỉ đổi khi AC đổi hoặc test sai so với AC.
8. **Dừng ở cổng duyệt.** Không sinh mã test cho AC tier 1 chưa được duyệt.

## Đầu ra

| File | Vai trò | Ai sửa |
|---|---|---|
| `docs/testing/test-matrix.yaml` | Nguồn sự thật: cấu hình, AC + tier + hash, TC, journey, smoke, câu hỏi ([schema.yaml](references/schema.yaml)) | Skill này |
| `docs/testing/TEST_REVIEW.md` | Bảng duyệt gọn, sinh bằng `matrix-check.mjs` | Script, không sửa tay |
| `docs/testing/test-lock.json` | Hash file test + bản ghi Red | `test-lock.mjs` |
| `docs/testing/TEST_REPORT.md` | Đối chiếu AC sau Green | `trace.mjs` |
| `tests/{unit,integration,holdout,e2e,evals}/…` | Mã test gắn `TC-xxx-a @AC-xxx` | Skill này (Pha 2) |
| `docs/TRACEABILITY.md` cột Test, Kết quả | Truy vết AC → test | Skill này (Pha 2, Verify) |

Script nằm ở `<đường-dẫn-skill>/scripts/`, chạy bằng Node, không cần cài gì. Script làm mọi việc máy làm được (trích AC, băm, kiểm ngân sách, sinh bảng, kiểm Red, khoá, đối chiếu); bạn chỉ đọc output gọn của chúng.

## Quy trình

```
0. Đầu vào & chế độ → 1. Trích AC + lint → 2. Rủi ro, tier → 3. Thiết kế ma trận → 4. Kiểm máy
   → 5. CỔNG DUYỆT → 6. Mã test → 7. Red + khoá → 8. Bàn giao          (Verify: khi được gọi sau Green)
```

### Bước 0 — Đầu vào và chế độ

| Tình huống | Chế độ |
|---|---|
| Chưa có `docs/testing/test-matrix.yaml` | Lần đầu: Bước 1–8 |
| Đã có ma trận | Tăng dần: chỉ AC mới / đổi (mục "Tăng dần" bên dưới) |
| Người duyệt trả lời "duyệt", "ok ma trận", sửa ma trận | Ghi duyệt rồi làm tiếp từ Bước 4 |
| "AC đạt chưa", "đối chiếu AC", "chạy verify", sau khi Agent Dev làm xong | Verify |

- `docs/BRD.md` phải `Baseline` (hoặc có người duyệt + ngày duyệt). Còn `Draft`: **dừng, chưa ghi file**, giải thích AC chưa duyệt thì chuẩn đúng / sai chưa chốt; hỏi chờ duyệt hay làm Pha 1 bản nháp (khi đó không sang Pha 2).
- `docs/SYSTEM_DESIGN.md` chưa có: vẫn làm Pha 1 theo AC, ghi `[Chưa có contract]` ở `when` / `then` cần tên hàm, mã lỗi; Pha 2 cần §5.
- Framework: đọc SYSTEM_DESIGN §6.9 và `devDependencies` của `package.json`. Mặc định Vitest + fast-check + Playwright. Thiếu gói cần cho Pha 2 thì hỏi trước khi cài.
- Phạm vi: người dùng nêu UC / FR / module thì chỉ xử lý AC của chúng. Luôn gom AC theo module trong một lần làm, dùng chung fixture.
- Phiên này đã đọc code cài đặt của module (ví dụ đang vibecode): nói rõ và đề nghị chạy skill ở phiên mới, vì test viết từ code sẽ lặp lại sai lầm của code.

### Bước 1 — Trích AC và lint

```bash
node <đường-dẫn-skill>/scripts/ac-extract.mjs .
```

Script in AC mới / đổi (Given, When, Then, hash, cờ ⚑), danh sách AC giữ nguyên, Q-ID tiếp theo. **Không đọc cả BRD**; BR, NFR được AC trỏ tới thì `Grep` theo ID. Hợp đồng: `Grep` SYSTEM_DESIGN theo FR, API, bảng liên quan rồi chỉ đọc đoạn đó (thẻ FR §2.3, quyền §3.3–3.4, ràng buộc §4.7, API và mã lỗi §5, §6.9).

Lint từng AC theo [ac-lint.md](references/ac-lint.md): sáu điều kiện L1–L6. AC không đạt → `lint: blocked` + câu hỏi có đề xuất sửa; AC đạt làm tiếp. Với FR tier 1, rà AC còn thiếu (ac-lint §3) — sau Bước 2 khi đã biết tier.

### Bước 2 — Chấm rủi ro, xếp tier

Theo [risk-budget.md](references/risk-budget.md) §1–2: mỗi AC có `i`, `l` (1–5), `critical` nếu một trong năm câu hỏi sống còn là "có", `tier`, `tier_reason` một dòng, `tier_status: proposed`. AC tier 3 không sinh TC riêng: đưa vào `smoke` hoặc `covered_by`.

### Bước 3 — Thiết kế ma trận

Cho mỗi AC tier 1, 2 theo từng module:

1. Nhận dạng dạng AC, chọn kỹ thuật ([techniques.md](references/techniques.md) §1); AC `type: ai` theo [ai-eval.md](references/ai-eval.md).
2. Rút lớp tương đương, biên, luật, chuyển trạng thái **từ AC**; mỗi mục một dòng; điền `then` bằng hằng số từ AC.
3. Áp ngân sách và năm quy tắc lọc ([risk-budget.md](references/risk-budget.md) §3–4); điền `catches`; tìm chỗ một TC phủ được nhiều AC bằng dữ liệu thật sự kiểm cả hai.
4. Chọn `level` thấp nhất kiểm được điều AC nói; đánh dấu TC ẩn cho mỗi FR tier 1 (techniques §2).
5. Thêm journey E2E chỉ khi luồng sống còn chưa có journey (1–3 cả dự án).

Ghi `docs/testing/test-matrix.yaml` theo [schema.yaml](references/schema.yaml): đầu ra theo schema, không văn xuôi giải thích.

### Bước 4 — Kiểm máy và sinh bảng duyệt

```bash
node <đường-dẫn-skill>/scripts/matrix-check.mjs . --write-review
```

Sửa cho tới khi **0 lỗi**. Cảnh báo: sửa, hoặc giữ khi có lý do và nêu trong bàn giao. Script kiểm schema, ID, truy vết, AC lỗi thời so với BRD, tier khớp điểm, trần ngân sách, độ phủ tier 1–2, TC từ chối và TC ẩn mỗi FR tier 1, biên hai phía, `then` không đo được hay có dạng phép tính, TC trùng; rồi ghi `docs/testing/TEST_REVIEW.md`.

### Bước 5 — Cổng duyệt

Dừng và trình người duyệt, ngắn gọn:

- Đường dẫn `TEST_REVIEW.md`; số AC theo tier, số TC so với ước lượng; TC vượt trần kèm lý do.
- **Product Owner xác nhận:** tier và lý do (điểm I), `then` đúng điều họ muốn, các câu hỏi AC (gửi **một lần**, theo mẫu ac-lint §4).
- **Technical Supporter xác nhận:** điểm L, lớp và biên đủ chưa, TC ẩn, các AC `[Chưa có contract]`.

AC tier 1 luôn cần duyệt. Tier 2 theo `config.tier2_review`: `all` cần duyệt; `sample` hoặc `auto` thì được làm tiếp ngay và nói rõ người duyệt sẽ xem chọn mẫu. Khi người duyệt đồng ý: với mỗi AC được duyệt ghi `tier_status: confirmed` và `approved: {by, date, tc_hash}` (tc_hash do `matrix-check` in ra), chạy lại Bước 4 tới khi cổng là **SẴN SÀNG PHA 2**. Người duyệt sửa ma trận hay tier: làm theo, chạy lại Bước 4, không tranh luận lại quyết định đã chốt.

### Bước 6 — Sinh mã test (Pha 2)

Theo [techniques.md](references/techniques.md) §3–4: một file mỗi FR mỗi level, tên test `TC-xxx-a @AC-xxx …`, import theo hợp đồng, fixture có tên ở `tests/fixtures/`, database test riêng, seed cố định, đồng hồ giả lập; TC ẩn ở `tests/holdout/`. Hàm chưa tồn tại thì tạo stub `NOT_IMPLEMENTED` theo đúng chữ ký ở SYSTEM_DESIGN §5 (chỉ ở file chưa tồn tại). Có thể ghi `file:` vào TC. Tái dùng mẫu theo kỹ thuật, không viết lại từ đầu.

### Bước 7 — Red và khoá

```bash
pnpm vitest run <các file test vừa viết> --reporter=json --outputFile=.testrun/red.json
node <đường-dẫn-skill>/scripts/test-lock.mjs red . --report .testrun/red.json
```

(Có journey: chạy thêm Playwright với reporter JSON, truyền thêm `--report`.) Script từ chối khi có TC pass ngay, bị skip, không có trong báo cáo, hoặc fail sai lý do (cú pháp, import, fixture, kết nối). Sửa **test hoặc fixture**, không sửa code; tối đa 3 vòng, quá thì dừng và báo. Đạt thì script ghi `docs/testing/test-lock.json`.

Cập nhật `docs/TRACEABILITY.md`: cột Test (`file › TC-…`) và Kết quả `Red` cho các AC vừa làm; không sửa cột REQ → AC, Design, Task.

### Bước 8 — Bàn giao

Tối đa khoảng 12 dòng, bằng lời dễ hiểu:

- Số AC (tier 1 / 2 / 3, chờ làm rõ), số TC so với ngân sách và ước lượng, TC vượt trần kèm lý do, số TC ẩn.
- Câu hỏi AC còn mở, AC thiếu contract, stub đã tạo.
- **Bước tiếp theo cho Agent Dev** (phiên khác): làm Green theo test hiển, chạy `pnpm vitest run --exclude "tests/holdout/**"`, không sửa test, tối đa 5 vòng, phản hồi bằng `trace.mjs --feedback`; xong thì gọi lại skill này ở chế độ Verify.
- Đề xuất cơ chế khoá ([tdd-agents.md](references/tdd-agents.md) §2): bước CI, quy tắc `AGENT.md`, `permissions.deny` cho phiên dev. **Chỉ thêm khi người dùng đồng ý.**

Không commit, không push. Repo là git thì hỏi người dùng có muốn lưu mốc bằng `publish-to-git` không.

## Verify — sau khi Agent Dev làm Green

```bash
node <đường-dẫn-skill>/scripts/test-lock.mjs verify .
pnpm vitest run --reporter=json --outputFile=.testrun/all.json          # gồm cả tests/holdout
node <đường-dẫn-skill>/scripts/trace.mjs . --report .testrun/all.json [--mutation reports/mutation/mutation.json] --out docs/testing/TEST_REPORT.md
```

- Khoá bị vi phạm (test bị sửa, skip): báo ngay, đó là lỗi quy trình chứ không phải lỗi test.
- Module tier 1 chưa có mutation score: đề nghị chạy Stryker (techniques §5); mutant sống sót → thêm đúng TC còn thiếu (bằng chứng `mutant`), đi lại Bước 4–7 cho TC đó.
- AC Không đạt: phân loại theo [tdd-agents.md](references/tdd-agents.md) §6 (code sai / TC sai / AC sai / flaky); gửi Agent Dev phần `trace.mjs --feedback` (không lộ nội dung TC ẩn).
- Cập nhật cột Test, Kết quả của `TRACEABILITY.md` từ phụ lục RTM của `TEST_REPORT.md`; báo cáo một trang cho người duyệt.

## Tăng dần khi BRD đổi

`ac-extract.mjs` so hash nội dung (FR, Given, When, Then, BR, Gherkin) với `acs[].hash`:

- **Giữ:** không đọc lại, không sinh lại TC.
- **Đổi:** lint lại AC đó; sinh lại **chỉ** các TC có AC đó trong `ac`; xoá `approved` của AC đó; cập nhật `hash`; Bước 4–7 chỉ cho các TC này (`test-lock.mjs red . --report … --acs AC-xxx`).
- **Mới:** như lần đầu, chỉ cho AC mới.
- **Bỏ:** liệt kê AC và TC sẽ gỡ, chờ người duyệt xác nhận rồi mới xoá.

## Kiểm soát chi phí token và thời gian

| Cách làm | Tiết kiệm |
|---|---|
| Hai pha, duyệt ma trận trước khi sinh mã | Không sinh mã cho TC bị loại |
| Tăng dần theo hash AC | Không sinh lại cái đã có |
| Đọc output script thay cho BRD; `Grep` theo ID thay cho đọc cả SYSTEM_DESIGN; không nạp repo | Ngữ cảnh đầu vào nhỏ |
| Gom AC theo module trong một lần, dùng chung fixture | Không lặp ngữ cảnh |
| Ma trận theo schema; bảng duyệt, kiểm ngân sách, Red, đối chiếu do script làm | Ít token đầu ra |
| Tier 3 không có TC riêng; dừng sớm ở AC lint | Không sinh TC giá trị thấp hay trên AC sai |
| Phản hồi Red / Green chỉ gồm tên TC fail, expected, actual | Vòng lặp gọn |
| Mẫu mã theo kỹ thuật ở techniques §4 | Viết mã nhanh, ít lỗi |

## Định nghĩa hoàn thành

- [ ] Mọi AC tier 1, 2 đã qua lint có ít nhất một TC; AC blocked có câu hỏi; AC tier 3 nằm trong smoke / journey / `covered_by`.
- [ ] Mọi TC có `catches`; `then` là hằng số từ AC; ma trận trong ngân sách hoặc có `over_cap_reason`.
- [ ] Mỗi FR tier 1 có TC từ chối / lỗi và TC ẩn; biên hai phía cho điều kiện số tier 1.
- [ ] `matrix-check.mjs` 0 lỗi; AC tier 1 có `approved` khớp `tc_hash`.
- [ ] `test-lock.mjs red` đạt: Red đúng lý do cho mọi TC đã viết, hash đã ghi.
- [ ] `TRACEABILITY.md` cột Test đã cập nhật; bàn giao đã gửi; không file BRD, SYSTEM_DESIGN, code cài đặt nào bị sửa (trừ stub ở file mới).

## Reference files

| File | Đọc khi |
|---|---|
| [references/ac-lint.md](references/ac-lint.md) | Bước 1, 5: sáu điều kiện cổng AC, tìm AC còn thiếu, mẫu câu hỏi gửi một lần |
| [references/risk-budget.md](references/risk-budget.md) | Bước 2–3: chấm I×L, năm câu hỏi sống còn, ngân sách theo tier, năm quy tắc lọc |
| [references/techniques.md](references/techniques.md) | Bước 3, 6: bảng chọn kỹ thuật, chọn level, TC ẩn, bố trí và mẫu mã test, stub, mutation |
| [references/schema.yaml](references/schema.yaml) | Bước 3: định dạng `test-matrix.yaml` (có ví dụ đầy đủ) |
| [references/tdd-agents.md](references/tdd-agents.md) | Bước 7–8, Verify: vai trò, cơ chế khoá, Red / Green, cổng CI, phân loại khi fail, trạng thái AC |
| [references/ai-eval.md](references/ai-eval.md) | Chỉ khi có AC `type: ai` |
| `scripts/ac-extract.mjs` | Bước 1, tăng dần: trích AC, hash, cờ lint, Q-ID tiếp theo (`--all`, `--json`) |
| `scripts/matrix-check.mjs` | Bước 4–5: kiểm ma trận, `tc_hash` để ghi duyệt, `--write-review` |
| `scripts/test-lock.mjs` | Bước 7 (`red`), Verify và CI (`verify`) |
| `scripts/trace.mjs` | Verify: trạng thái AC, mutation, `--feedback` cho Agent Dev, `--out` báo cáo |
