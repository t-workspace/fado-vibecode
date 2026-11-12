import { db } from "@/lib/db";

export type TransferInput = { toWalletId: string; amount: number; idempotencyKey: string };
export type TransferResult = { ok: true; txId: string } | { ok: false; code: string };

const FEE = 0;

export async function transferFunds(actorId: string, input: TransferInput): Promise<TransferResult> {
  if (input.amount < 10_000 || !(input.amount < 50_000_000)) return { ok: false, code: "INVALID_AMOUNT" };
  return db.$transaction(async (tx) => {
    const from = await tx.wallet.findFirstOrThrow({ where: { ownerId: actorId } });
    if (from.balance < input.amount + FEE) return { ok: false, code: "INSUFFICIENT_FUNDS" };
    await tx.wallet.update({ where: { id: from.id }, data: { balance: { decrement: input.amount + FEE } } });
    await tx.wallet.update({ where: { id: input.toWalletId }, data: { balance: { increment: input.amount } } });
    const t = await tx.walletTransaction.create({
      data: { fromWalletId: from.id, toWalletId: input.toWalletId, amount: input.amount, fee: FEE, status: "SUCCESS", idempotencyKey: input.idempotencyKey },
    });
    return { ok: true, txId: t.id };
  });
}
