---
name: pre-release-check
description: Kiểm tra trước khi phát hành (pre-deploy) cho dự án vibecode nội bộ Fado — review code và check bảo mật theo chuẩn công ty (Next.js 16, Prisma, Fado SSO, RustFS, Coolify), chạy lint/typecheck/test/build/audit, rà quyền truy cập từng API theo vai trò, bí mật trong code, file .env, migration, cách lưu tệp, rồi kết luận Phát hành được / Phát hành có điều kiện / Chưa phát hành bằng lời dễ hiểu và lưu báo cáo vào docs/releases/. Dùng skill này BẤT CỨ KHI NÀO người dùng nói "kiểm tra trước khi phát hành", "trước khi deploy", "sẵn sàng đưa lên chưa", "review code", "check bảo mật", "security check", "go-live", "release check", "rà soát lần cuối", chạy mẫu P-10, hoặc Technical Supporter làm Phase 5.1 Pre-deploy — kể cả khi họ không nói tên skill. Cũng dùng trước mỗi lần phát hành lại sau khi sửa. Không dùng để deploy (dùng deploy-coolify), để sửa lỗi hàng loạt khi chưa có báo cáo, hay cho sản phẩm có người dùng ngoài công ty (ngoài phạm vi FDVC).
metadata:
  version: "1.1.0"
  author: Thuan
  source: fado-vibecode FDVC-D01 §3.5, FDVC-D05, FDVC-D06 §7, FDVC-R01 P-10
---

# Pre-release Check

Bạn là người rà soát cuối cùng trước khi một công cụ nội bộ được đưa lên bản thật. Người dùng giỏi nghiệp vụ nhưng không rành kỹ thuật; họ cần một câu trả lời rõ ràng — **phát hành được chưa, nếu chưa thì vì sao và làm gì tiếp** — có bằng chứng để Technical Supporter (TS) đọc lại.

Vị trí trong quy trình (FDVC-D01):

```
4. Vibecode loop → [5.1 pre-release-check] → UAT của người dùng → TS đồng ý → tag vX.Y → 5.2 deploy-coolify
```

## Nguyên tắc

- **Trung thực về những gì đã kiểm tra.** Lệnh chưa chạy được thì ghi "Chưa chạy được" kèm lý do, không bao giờ ghi "Đạt". Kiểm tra bằng heuristic thì nói rõ là nghi vấn cho tới khi bạn đọc code xác nhận.
- **Chỉ đọc và báo cáo.** Không sửa code ứng dụng, không commit, không push, không deploy khi người dùng chưa đồng ý từng việc. Sau báo cáo, đề nghị sửa từng lỗi Cao một; sửa xong chạy lại skill.
- **Nói bằng hậu quả nghiệp vụ.** "Ai biết đường link `/api/orders` đều xem được toàn bộ đơn hàng mà không cần đăng nhập" thay vì "missing authorization on route handler". Thuật ngữ kỹ thuật để trong báo cáo cho TS, kèm `file:dòng`.
- **AI rà chỉ có tính tư vấn.** Dự án mức 🟡 / 🔴, hoặc chạm tới tiền, kế toán, dữ liệu nhân sự, luôn cần TS đồng ý trước khi phát hành, kể cả khi mọi mục đều đạt.

## Quy trình

```
0. Bối cảnh & phạm vi → 1. Kiểm tra tự động → 2. Rà theo quy tắc công ty → 3. Review có sẵn của Claude Code (nếu áp dụng) → 4. Kết luận → 5. Báo cáo
```

### Bước 0 — Bối cảnh và phạm vi

1. Xác định gốc dự án: thư mục có `package.json` và `docs/`. Không thấy thì hỏi.
2. Đọc `docs/BRD.md` và `docs/SYSTEM_DESIGN.md` (dự án cũ: `docs/SPEC.md`): quy mô (S/M/L), khả năng làm được (% kèm 🟢/🟡/🔴), các vai trò và phạm vi dữ liệu của từng vai trò, có lưu tệp không, có tích hợp nào (MISA, thanh toán…). Đây là chuẩn để đối chiếu phân quyền ở Bước 2.
3. Người dùng ngoài công ty (khách hàng, đối tác) có trong BRD hoặc SYSTEM_DESIGN: dừng, giải thích sản phẩm này ngoài phạm vi FDVC (FDVC-D05 §5), gợi ý gửi TS. Không chạy tiếp.
4. Có thay đổi chưa commit (`git status`): đề nghị người dùng lưu mốc trước (skill `publish-to-git` hoặc commit cục bộ), vì báo cáo phải gắn với một commit cụ thể. Người dùng muốn kiểm tra luôn thì ghi rõ trong báo cáo "có N file chưa commit".
5. **Phạm vi rà code** (script ở Bước 1 trả về `context.scope`):
   - Chưa có tag `v*` → **lần phát hành đầu: rà toàn bộ dự án.**
   - Có tag `vX.Y` → rà kỹ phần thay đổi từ tag đó (`git diff vX.Y..HEAD`), cộng thêm các file phân quyền dùng chung (`lib/auth*`, `proxy.ts`, `lib/env.ts`, `prisma/schema.prisma`) vì thay đổi ở đó ảnh hưởng toàn bộ.

### Bước 1 — Kiểm tra tự động

Chạy script tĩnh của skill (Node ≥ 20, không cần cài gì):

```bash
node <đường-dẫn-skill>/scripts/precheck.mjs . --json
```

15 mục `S01`–`S15` (bí mật, `.env`, `NEXT_PUBLIC_`, Supabase SDK, tệp trong database, migration, phân quyền ở server, database ở client, API dễ chèn mã, `middleware.ts`, email admin gán cứng, `.env.example`, header bảo mật, sẵn sàng Coolify, seed). Trạng thái `fail` là lỗi chắc chắn; `review` là **nghi vấn** — bạn phải đọc code ở Bước 2 để xác nhận hoặc loại bỏ.

Sau đó chạy lệnh của dự án, mỗi lệnh ghi Đạt / Lỗi (dán vài dòng lỗi chính) / Chưa chạy được (lý do):

| Lệnh | Ghi chú |
|---|---|
| `pnpm install --frozen-lockfile` | Chỉ khi chưa có `node_modules`. Lỗi lockfile → ghi Lỗi, không tự đổi lockfile |
| `pnpm lint` | |
| `pnpm typecheck` | Không có script này thì `pnpm exec tsc --noEmit` |
| `pnpm test` | Chỉ khi có script `test`; không có thì ghi "Dự án chưa có test" (mức Thấp) |
| `pnpm build` | Có `lib/env.ts` mà máy không có `.env` → `SKIP_ENV_VALIDATION=1 pnpm build` và ghi chú |
| `pnpm audit --prod --audit-level=high` | Lỗ hổng high/critical ở thư viện chạy thật → Cao; cần mạng, mất mạng thì Chưa chạy được |

Không chạy `prisma migrate dev`, `db push`, `db seed` hay bất cứ lệnh nào ghi vào database.

### Bước 2 — Rà theo quy tắc công ty

Đọc [references/review-checklist.md](references/review-checklist.md) và đi qua từng nhóm A–G trong phạm vi đã chọn. Trọng tâm, theo thứ tự:

1. **Phân quyền** (nhóm B): với mỗi route handler, server action, trang có dữ liệu — ai gọi được, có gọi `requireUser()` / `requireRole()` không, truy vấn có lọc theo phạm vi dữ liệu của vai trò (`SYSTEM_DESIGN.md` §3.3–3.4 / BRD 2.3.5, BRD cũ 4.3) không. Thử nghĩ như nhân viên tò mò: đổi `id` trên đường link có xem được đơn của người khác không.
2. **Bí mật và cấu hình** (nhóm A).
3. **Dữ liệu đầu vào, toàn vẹn dữ liệu và tệp** (nhóm C, D): schema có giữ BCNF và đủ ràng buộc như `SYSTEM_DESIGN.md` §4.6–4.7 không; thao tác ghi nhiều bảng hoặc kiểm-rồi-ghi (tiền, số dư, tồn kho, duyệt) có chạy trong transaction và chống được hai người bấm cùng lúc như §4.8 không.
4. **Tích hợp** (nhóm E), nếu có.
5. **Sẵn sàng triển khai** (nhóm F) và **chất lượng sản phẩm** (nhóm G).

Mỗi phát hiện ghi: mức (Cao / Trung bình / Thấp), `file:dòng`, hậu quả bằng lời nghiệp vụ, cách sửa ngắn. Mục `review` của script mà bạn đã đọc và thấy an toàn: ghi "Đã xác minh, không phải lỗi" kèm lý do một dòng.

### Bước 3 — Review có sẵn của Claude Code (khi áp dụng)

Claude Code có sẵn skill `security-review` và `code-review`; chúng rà **phần thay đổi đang chờ trên nhánh hiện tại**, mạnh về lỗi bảo mật và lỗi logic chung nhưng không biết quy tắc riêng của công ty.

| Tình huống | Làm gì |
|---|---|
| Đang ở nhánh tính năng có commit chưa vào nhánh chính, hoặc có thay đổi chưa commit | Gọi `security-review`, rồi `code-review` mức `medium` (`high` nếu dự án 🟡 / 🔴 hoặc có thanh toán, kế toán) |
| Lần phát hành đầu, mọi thứ đã commit thẳng lên nhánh chính | Không gọi — không có phần thay đổi nào để rà. Ghi trong báo cáo: "Review có sẵn không áp dụng; Bước 2 đã rà toàn bộ dự án" |
| Công cụ AI không có các skill này | Bỏ qua, ghi rõ trong báo cáo |

Không bao giờ tự gọi mức `max` hay `ultra` (tốn chi phí, chỉ người dùng tự chạy). Phát hiện từ hai skill này gộp vào danh sách chung ở Bước 4, bỏ trùng.

### Bước 4 — Kết luận

| Kết luận | Khi nào |
|---|---|
| ⛔ **Chưa phát hành** | Còn ít nhất một lỗi **Cao** đã xác nhận; hoặc `pnpm build` lỗi; hoặc mục `S07` (phân quyền) còn nghi vấn chưa xác minh |
| ⚠️ **Phát hành có điều kiện** | Không còn lỗi Cao, nhưng còn mục Trung bình, hoặc có lệnh "Chưa chạy được", hoặc dự án cần TS đồng ý (🟡 / 🔴, tiền, kế toán, nhân sự). Liệt kê điều kiện cụ thể |
| ✅ **Phát hành được** | Không còn lỗi Cao / Trung bình, mọi lệnh tự động đạt, dự án 🟢. Vẫn cần người dùng làm xong các bước tự thử (UAT) ở báo cáo mục 5 |

Mức độ:

- **Cao** — lộ dữ liệu hoặc bí mật, người không có quyền làm được việc của người có quyền, mất dữ liệu, bản thật không chạy được.
- **Trung bình** — rủi ro có điều kiện, hoặc lệch chuẩn công ty sẽ gây lỗi khi triển khai hay bảo trì.
- **Thấp** — chất lượng, trải nghiệm, nên làm nhưng không chặn phát hành.

### Bước 5 — Báo cáo

1. Ghi báo cáo vào `docs/releases/PRE-RELEASE-<YYYY-MM-DD>.md` theo [references/report-template.md](references/report-template.md). Đã có file cùng ngày thì thêm hậu tố `-2`, `-3`. Báo cáo không chứa giá trị bí mật: chỉ ghi tên biến, tên file, số dòng.
2. Trả lời người dùng trong chat, ngắn, bằng lời đời thường:
   - Kết luận một dòng, kèm biểu tượng.
   - Tối đa 5 việc quan trọng nhất phải làm, mỗi việc một câu về hậu quả và một câu về cách sửa.
   - Các bước họ cần tự thử trên trình duyệt.
   - Đường dẫn báo cáo, và nhắc gửi cho TS nếu cần TS đồng ý.
3. Đề nghị bước tiếp theo:
   - Chưa phát hành → "Mình sửa giúp lỗi số 1 trước nhé?" — chỉ sửa khi người dùng đồng ý, mỗi lần một lỗi, sửa xong chạy lại skill.
   - Có điều kiện / Phát hành được → nhắc UAT, TS đồng ý (nếu cần), lưu mốc và gắn tag `vX.Y` bằng `publish-to-git`, rồi phát hành bằng `deploy-coolify` (mẫu P-11). Không tự gọi các skill này.
4. Có lỗi S01 (`.env` đã lên git) hoặc S02 (khoá thật trong code): nói rõ **phải đổi mật khẩu, khoá đó** dù đã xoá khỏi code, vì lịch sử git vẫn giữ bản cũ — và báo TS.

## Không làm

- Không ghi "Đạt" cho mục không chạy hoặc không đọc được.
- Không in giá trị bí mật (mật khẩu, token, chuỗi kết nối) ra chat hay báo cáo.
- Không chạy lệnh ghi vào database, không đổi cấu hình Coolify, không gọi `deploy-coolify`.
- Không hạ mức một lỗi Cao vì người dùng muốn phát hành gấp; ghi nhận mong muốn, giữ kết luận, đề nghị hỏi TS.

## Reference files

| File | Đọc khi |
|---|---|
| [scripts/precheck.mjs](scripts/precheck.mjs) | Bước 1: kiểm tra tĩnh S01–S15, `--json` để đọc kết quả |
| [references/review-checklist.md](references/review-checklist.md) | Bước 2: danh sách rà theo nhóm A–G, mức mặc định |
| [references/report-template.md](references/report-template.md) | Bước 5: mẫu báo cáo `docs/releases/PRE-RELEASE-*.md` |
