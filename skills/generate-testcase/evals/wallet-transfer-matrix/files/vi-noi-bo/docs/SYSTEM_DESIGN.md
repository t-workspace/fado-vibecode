---
title: SYSTEM DESIGN — Ví nội bộ
version: "1.0"
status: Approved
source_brd: "1.0"
---

# SYSTEM DESIGN — VÍ NỘI BỘ

## 2. Domain & Functional Design

### 2.1 Modules

| ID | Module | Thư mục | FR |
|---|---|---|---|
| MOD-01 | wallet | `features/wallet/` | FR-001, FR-002 |

### 2.3 FR-001 Chuyển tiền

- Điểm vào: `API-001` server action `transfer` trong `features/wallet/actions.ts`, gọi `transferFunds` trong `features/wallet/service.ts`.
- Transaction: trừ ví A, cộng ví B, ghi `wallet_transactions` và phí trong một transaction `SERIALIZABLE`; khoá dòng ví A (`SELECT … FOR UPDATE`).
- Invariant: tổng số dư các ví + tổng phí đã thu không đổi sau mỗi giao dịch (BR-002).

## 3. Security & Authorization

### 3.3 Permission Matrix

| Hành động | EMPLOYEE | FINANCE_ADMIN |
|---|---|---|
| Chuyển từ ví của mình | ✅ | ✅ |
| Chuyển từ ví người khác | ❌ | ❌ |

## 4. Database

| Bảng | Cột chính | Ràng buộc |
|---|---|---|
| `wallets` | `id`, `owner_id`, `balance` (BigInt, VND), `status` (ACTIVE, LOCKED) | `CHECK (balance >= 0)` |
| `wallet_transactions` | `id`, `from_wallet_id`, `to_wallet_id`, `amount`, `fee`, `status`, `idempotency_key` | `UNIQUE (from_wallet_id, idempotency_key)` |

## 5. API

| ID | Tên | Chữ ký | Kết quả | Mã lỗi |
|---|---|---|---|---|
| API-001 | `transfer` (server action) | `transfer(input: { toWalletId: string; amount: number; idempotencyKey: string }): Promise<TransferResult>` | `{ ok: true, txId }` | `INVALID_AMOUNT`, `INSUFFICIENT_FUNDS`, `RECEIVER_INVALID`, `FORBIDDEN` |
| — | `transferFunds` (service) | `transferFunds(actorId: string, input: TransferInput): Promise<TransferResult>` | như trên | như trên |

`TransferResult = { ok: true; txId: string } | { ok: false; code: string }`

## 6. Standards

### 6.9 Testing Standards

- Unit test cho BR và công thức; integration test cho action + database (database test riêng, `.env.test`); e2e cho luồng chính.
- Mỗi AC của FR P0 có ít nhất một test tự động, tên test chứa ID AC.
- CI: typecheck, lint, test, build.
