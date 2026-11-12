# Techniques — chọn kỹ thuật và mẫu mã test

Không dùng một kỹ thuật cho mọi AC. Nhận dạng **dạng AC**, chọn kỹ thuật cho ra ít TC nhất mà vẫn phủ đúng lớp lỗi hay gặp. Lớp, biên, luật, chuyển trạng thái rút **từ chữ của AC và BR**, không từ code.

## 1. Bảng chọn

| Dạng AC | `tech` | Cách áp dụng | Số TC điển hình |
|---|---|---|---|
| Giá trị số, khoảng, độ dài | `EP` + `BVA` | Mỗi biên: 1 giá trị đúng biên + 1 giá trị sát ngoài; 1 đại diện giữa khoảng chỉ khi chưa có happy path | 2–4 mỗi khoảng |
| Nhiều điều kiện kết hợp quyết định kết quả | `DT` | Bảng điều kiện → hành động, rút gọn luật trùng (ô "không quan tâm"), mỗi luật còn lại 1 TC | Số luật sau rút gọn |
| Vòng đời, trạng thái (đơn, giao dịch) | `ST` | Mỗi chuyển hợp lệ 1 TC; chuyển bị cấm chỉ test ở tier 1, chọn chuyển nguy hiểm nhất | Chuyển hợp lệ + 1–2 chuyển cấm |
| Nhiều tham số / cấu hình độc lập | `PW` | Phủ mọi cặp giá trị thay vì mọi tổ hợp (tự lập bảng pairwise, ghi trong `given`) | Vài TC thay cho hàng chục |
| Bất biến nghiệp vụ (bảo toàn tiền, tồn không âm, idempotent, tổng = chi tiết) | `PBT` | 1 property, input sinh ngẫu nhiên trong miền của AC, **cố định seed** | 1 |
| Phân quyền, phạm vi dữ liệu | `AUTHZ` | Ma trận vai trò × hành động từ SYSTEM_DESIGN §3.3–3.4: test ô **cấm** quan trọng và 1 ô cho phép mỗi vai trò | Theo hành động tier 1 |
| Lỗi, ngoại lệ, độ bền | `EG` | Danh mục: rỗng / null, trùng lặp, quá dài, timeout, đồng thời, gửi lại yêu cầu | 1–2 cho mỗi rủi ro thật |
| Luồng người dùng lõi | `E2E` | 1 happy path xuyên các tầng, ở `journeys` | 1–3 cả dự án |
| Phi chức năng (hiệu năng, bảo mật) | `NFR` | Ngưỡng trong AC + công cụ (benchmark, SAST, header bảo mật) | Theo ngưỡng |
| Tính năng AI / LLM | `EVAL` | [ai-eval.md](ai-eval.md) | Theo bộ eval |

**Thứ tự ưu tiên** (rẻ, phủ rộng trước): PBT, BVA, DT → ST → PW → EG → E2E.

**Cách làm cho mỗi AC:** (1) nhận dạng dạng AC; (2) liệt kê lớp / biên / luật từ AC; (3) mỗi mục thành một dòng ma trận; (4) khử trùng theo [risk-budget.md](risk-budget.md) §4; (5) thêm error guessing tối đa 1–2 TC mỗi AC tier 1; (6) chọn `level`.

**Chọn `level` thấp nhất kiểm được điều AC nói** (test nào chạy được ở tầng thấp thì không đẩy lên):

| `level` | Khi | Ví dụ `then` |
|---|---|---|
| `unit` | Quy tắc, công thức, validation thuần (BR tính phí, tính ngày phép) | `{fee: 1000}` |
| `integration` | Server action / API + database: trạng thái lưu, tác dụng phụ, transaction, quyền ở server | `{code: INVALID_AMOUNT, balance_a: 1000000, tx_count: 0}` |
| `e2e` | Chỉ cho journey | `{screen: SCR-004, text: "Chuyển thành công"}` |

## 2. TC ẩn (holdout)

Với mỗi FR có AC tier 1, chọn ít nhất 1 TC làm `hidden: true` (theo `config.holdout`). Ưu tiên ẩn TC **khác dạng** với TC hiển cùng AC: property-based, biên phía còn lại, hoặc ca lặp / đồng thời. Không ẩn TC happy path duy nhất của một AC (Agent Dev cần ít nhất một test hiển để làm Green). TC ẩn không làm tăng số TC, chỉ đổi chỗ để.

## 3. Bố trí mã test (Next.js + Vitest + Playwright)

```
tests/
├── fixtures/<module>.ts             factory tạo dữ liệu theo tên fixture trong ma trận
├── unit/<module>/<fr>.test.ts       level unit
├── integration/<module>/<fr>.test.ts level integration (database test riêng)
├── holdout/<module>/<fr>.holdout.test.ts  TC ẩn — Agent Dev không đọc, chỉ chạy ở Verify
├── e2e/<journey>.spec.ts            Playwright
└── evals/AC-xxx.jsonl               dataset eval AI
```

**Đặt tên để truy vết bằng công cụ:** `describe("FR-003 Chuyển tiền")`, mỗi test `it("TC-002-a @AC-002 từ chối 9.999 VND")`. Tên test phải chứa ID TC và thẻ `@AC-xxx` (TC phủ nhiều AC thì ghi đủ các thẻ). Một `it` = một TC.

**Import theo hợp đồng**, không theo cài đặt: đường dẫn và chữ ký lấy từ SYSTEM_DESIGN §5 (API, server action) và §4 (bảng). Nếu cần xác nhận chữ ký trong code, chỉ chạy `grep -n "^export" features/<module>/*.ts`; không mở thân hàm.

**Stub khi hàm chưa tồn tại.** Để Red fail đúng lý do (không phải lỗi import), hàm phải tồn tại. Nếu **file chưa tồn tại**, tạo stub đúng chữ ký ở SYSTEM_DESIGN §5, thân chỉ `throw new Error("NOT_IMPLEMENTED")`, và liệt kê trong bàn giao. Nếu file đã có mà thiếu export: không sửa file code; báo Agent Dev thêm stub trước khi chạy Red.

```ts
// features/wallet/service.ts — stub do generate-testcase tạo từ SYSTEM_DESIGN §5 API-003; Agent Dev thay thân hàm
export type TransferInput = { fromWalletId: string; toWalletId: string; amount: number; idempotencyKey: string };
export type TransferResult = { ok: true; txId: string } | { ok: false; code: string };
export async function transfer(input: TransferInput): Promise<TransferResult> {
  throw new Error("NOT_IMPLEMENTED");
}
```

**Dữ liệu test:** database test riêng (`.env.test`, theo SYSTEM_DESIGN §6.9), không chạm database dev có dữ liệu thật và không dùng dữ liệu cá nhân thật. Mỗi TC tự tạo dữ liệu qua fixture và dọn sau khi chạy. Đồng hồ giả lập (`vi.useFakeTimers()` / truyền `now`), seed cố định cho mọi thứ ngẫu nhiên.

**Expected là hằng số chép từ `then`**, không tính bằng hàm đang test, không gọi lại cùng công thức trong test.

## 4. Mẫu theo kỹ thuật

### BVA / EP — `it.each` cho các giá trị cùng lớp, mỗi biên một TC

```ts
import { describe, it, expect } from "vitest";
import { transfer } from "@/features/wallet/service";
import { walletPair, balanceOf, txCount } from "../../fixtures/wallet";

describe("FR-003 Chuyển tiền", () => {
  it("TC-002-a @AC-002 từ chối 9.999 VND (sát dưới mức tối thiểu)", async () => {
    const { a, b } = await walletPair({ balance: 1_000_000 });
    const r = await transfer({ fromWalletId: a.id, toWalletId: b.id, amount: 9_999, idempotencyKey: "k-002a" });
    expect(r).toEqual({ ok: false, code: "INVALID_AMOUNT" });
    expect(await balanceOf(a.id)).toBe(1_000_000);
    expect(await txCount(a.id)).toBe(0);
  });
});
```

### DT — bảng quyết định đã rút gọn, mỗi luật một TC

```ts
it.each([
  // TC        role        status      amount      → expected
  ["TC-009-a", "MANAGER",  "PENDING",  5_000_000,  "APPROVED"],
  ["TC-009-b", "MANAGER",  "PENDING",  20_000_001, "NEED_DIRECTOR"],
])("%s @AC-009 duyệt theo luật", async (_id, role, status, amount, expected) => { /* ... */ });
```

Mỗi dòng `it.each` ở đây là **một TC riêng** trong ma trận (luật khác nhau, kết quả khác nhau), nên mỗi dòng mang ID TC riêng.

### ST — chuyển trạng thái

```ts
it("TC-011-a @AC-011 PENDING → APPROVED khi quản lý duyệt", async () => { /* ... */ });
it("TC-011-b @AC-012 chặn APPROVED → PENDING (chuyển cấm)", async () => {
  // expect(r).toEqual({ ok: false, code: "INVALID_TRANSITION" }); trạng thái giữ APPROVED
});
```

### PBT — bất biến, seed cố định (fast-check)

```ts
import fc from "fast-check";
it("TC-001-b @AC-001 bảo toàn tổng tiền với số tiền bất kỳ trong khoảng", async () => {
  await fc.assert(
    fc.asyncProperty(fc.integer({ min: 10_000, max: 50_000_000 }), async (amount) => {
      const { a, b } = await walletPair({ balance: 60_000_000 });
      const r = await transfer({ fromWalletId: a.id, toWalletId: b.id, amount, idempotencyKey: `k-${amount}` });
      expect(r.ok).toBe(true);
      expect((await balanceOf(a.id)) + (await balanceOf(b.id)) + (await feeCollected())).toBe(60_000_000);
    }),
    { seed: 20261112, numRuns: 50 },
  );
});
```

### AUTHZ — ô cấm quan trọng + một ô cho phép mỗi vai trò

```ts
it("TC-014-a @AC-014 nhân viên không xem được đơn của người khác", async () => {
  const r = await getLeaveRequest({ actor: employeeB, id: requestOfA.id });
  expect(r).toEqual({ ok: false, code: "FORBIDDEN" });
});
```

### EG — lặp, đồng thời

```ts
it("TC-004-a @AC-004 gửi đồng thời 2 lần cùng idempotency key chỉ trừ tiền một lần", async () => {
  const { a, b } = await walletPair({ balance: 1_000_000 });
  const input = { fromWalletId: a.id, toWalletId: b.id, amount: 100_000, idempotencyKey: "same-key" };
  await Promise.all([transfer(input), transfer(input)]);
  expect(await balanceOf(a.id)).toBe(899_000); // 1.000.000 − 100.000 − phí 1.000 theo BR-004
  expect(await txCount(a.id)).toBe(1);
});
```

Ghi chú nguồn của hằng số (`theo BR-004`) để người duyệt đối chiếu; con số vẫn viết thẳng.

### E2E — journey (Playwright)

```ts
import { test, expect } from "@playwright/test";
test("E2E-01 @AC-001 @AC-005 chuyển tiền từ đầu đến cuối", async ({ page }) => {
  await page.goto("/wallet/transfer");
  // điền form theo SCR-004, bấm Chuyển
  await expect(page.getByText("Chuyển thành công")).toBeVisible();
});
```

## 5. Sau khi có code: mutation (chỉ module tier 1)

Mutation testing là phần white-box được giữ lại, dùng để **phản hồi**, không để sinh TC trước. Stack chuẩn dùng Stryker với Vitest runner (cài thêm `@stryker-mutator/core`, `@stryker-mutator/vitest-runner` — hỏi người dùng trước khi cài):

```json
{
  "testRunner": "vitest",
  "mutate": ["features/wallet/**/*.ts", "!features/wallet/**/*.test.ts"],
  "reporters": ["json", "clear-text"],
  "jsonReporter": { "fileName": "reports/mutation/mutation.json" },
  "thresholds": { "high": 80, "low": 70, "break": 70 }
}
```

Mỗi mutant sống sót chỉ đúng một chỗ thiếu TC: thêm đúng TC đó (bằng chứng `mutant`, ghi `over_cap_evidence` nếu vượt trần), hoặc ghi lý do mutant tương đương (không đổi hành vi).
