# Review Checklist

Rà theo thứ tự nhóm. Cột **Mức** là mức mặc định khi lỗi được xác nhận; nâng mức nếu hậu quả nặng hơn (ví dụ dữ liệu lương, số tiền). Cột **Script** cho biết mục nào `precheck.mjs` đã kiểm tra sơ bộ — vẫn cần đọc code để xác nhận các mục `review`.

Chuẩn đối chiếu: FDVC-D05 (Auth & Data), FDVC-D06 §7 (go-live), skill `init-project` (`fado-sso.md`, `supabase-prisma.md`, `enterprise-baseline.md`), FDVC-G04 (Integration Guide).

## A. Secrets & Configuration

| # | Kiểm tra | Cách kiểm tra | Mức | Script |
|---|---|---|---|---|
| A1 | `.env` không nằm trong git, kể cả trong lịch sử | `git ls-files`, `git log --all --oneline -- .env` | Cao | S01 |
| A2 | Không có mật khẩu, khoá, token, chuỗi kết nối trong code, `docs/`, Dockerfile, CI | Đọc các hit của S02; tìm thêm chuỗi dài lạ trong `lib/`, `app/` | Cao | S02 |
| A3 | Biến bí mật không có tiền tố `NEXT_PUBLIC_` (tiền tố này đóng gói biến vào trình duyệt) | S03; tìm `process.env.NEXT_PUBLIC_` trong code | Cao | S03 |
| A4 | Biến đọc qua `lib/env.ts` có kiểm tra (Zod); thiếu biến thì build báo lỗi | Đọc `lib/env.ts`, `next.config.ts` | Trung bình | — |
| A5 | `.env.example` đủ tên biến, không có giá trị thật | S12 | Trung bình | S12 |
| A6 | Không log token, secret, thông tin cá nhân (`console.log(session)`, `console.log(tokens)`) | Tìm `console.log` trong `app/api/auth`, `lib/auth*` | Trung bình | — |

## B. Authentication & Authorization (Fado SSO)

| # | Kiểm tra | Cách kiểm tra | Mức | Script |
|---|---|---|---|---|
| B1 | Mọi route handler (trừ `api/auth`, `api/health`) và mọi server action gọi `requireUser()` / `requireRole()` **ở server** | S07 + đọc từng file; hàm bọc riêng (wrapper) cũng được nếu thật sự kiểm tra session | Cao | S07 |
| B2 | Truy vấn danh sách / chi tiết lọc theo phạm vi dữ liệu của vai trò (của mình / của nhóm / toàn bộ) theo `SYSTEM_DESIGN.md` §3.4 | Đọc `findMany`, `findUnique`, `update`, `delete`: có `where` theo `ownerId` / `teamId` / `scopeWhere(user)` không. Thử nghĩ: đổi `id` trên link thì sao | Cao | — |
| B3 | Thao tác chỉ dành cho quản lý / admin (duyệt, xoá, đổi quyền, sửa số tiền) kiểm tra đúng vai trò | Đối chiếu ma trận quyền `SYSTEM_DESIGN.md` §3.3 với `requireRole(...)` | Cao | — |
| B4 | `proxy.ts` chỉ chuyển hướng nhanh; **không** là nơi duy nhất chặn quyền | Có trang / API nào chỉ dựa vào `proxy.ts` mà không kiểm tra ở server | Cao | — |
| B5 | Dùng `proxy.ts`, không `middleware.ts` (Next.js 16) | S10 | Trung bình | S10 |
| B6 | Luồng SSO: kiểm tra `state`, `nonce`, verify `id_token` bằng JWKS (issuer, audience); `returnTo` chỉ nhận đường dẫn tương đối | Đọc `app/api/auth/login|callback` | Cao | — |
| B7 | Cookie session `httpOnly`, `SameSite=Lax`, `Secure` ở production; có hạn | Đọc nơi set cookie | Trung bình | — |
| B8 | Admin đầu tiên đọc từ `ADMIN_EMAILS` / `INITIAL_ADMIN_EMAILS`, không gán cứng; không có chức năng tự cấp quyền admin ngoài danh sách | S11 + đọc callback / trang quản trị user | Trung bình (Cao nếu tự nâng quyền được) | S11 |
| B9 | User bị khoá / chưa duyệt không truy cập được dữ liệu | Đọc `getCurrentUser()` có kiểm tra `status` | Cao | — |
| B10 | Công cụ owner-only (Strategy 1A): mọi email ngoài owner list bị từ chối | Đọc callback / `requireUser()` | Cao | — |

## C. Input & Output

| # | Kiểm tra | Cách kiểm tra | Mức | Script |
|---|---|---|---|---|
| C1 | Mọi input của server action, route handler được validate (Zod) trước khi dùng | Đọc action / handler: có `schema.parse` / `safeParse` | Trung bình (Cao nếu input đi thẳng vào truy vấn hoặc số tiền) | — |
| C2 | Không ghép chuỗi vào SQL (`$queryRawUnsafe`, `$executeRawUnsafe`, template thủ công) | S09 | Cao | S09 |
| C3 | Không render HTML từ dữ liệu người dùng (`dangerouslySetInnerHTML`), không `eval` | S09 | Cao | S09 |
| C4 | Số tiền, số lượng, trạng thái tính ở server, không tin giá trị client gửi lên | Đọc action tạo / sửa đơn, thanh toán | Cao | — |
| C5 | Thông báo lỗi trả về client không lộ stack trace, câu SQL, đường dẫn nội bộ | Đọc `catch` trong route handler, `app/error.tsx` | Thấp | — |

## D. Data & Files

| # | Kiểm tra | Cách kiểm tra | Mức | Script |
|---|---|---|---|---|
| D1 | Database chỉ truy cập từ server; `lib/db.ts` có `import "server-only"` | S08 | Cao | S08 |
| D2 | Không dùng `@supabase/*` (Production không có Supabase) | S04 | Cao | S04 |
| D3 | Không lưu ảnh, tệp vào database (`Bytes`, chuỗi base64) | S05 | Cao | S05 |
| D4 | Có lưu tệp: dùng RustFS qua skill `minio-storage-integration`; bucket riêng tư; kiểm tra loại và dung lượng; xem tệp qua link tạm; kiểm tra quyền trước khi cấp link | Đọc module upload | Cao | — |
| D5 | Migration đầy đủ, đã commit; file SQL mới không có `DROP` / đổi kiểu cột làm mất dữ liệu mà chưa có kế hoạch expand/contract | S06 + đọc migration trong phạm vi | Cao | S06 |
| D6 | Seed chỉ có dữ liệu thử, không chạy ở Production | S15 + đọc `docker/entrypoint.sh` không gọi seed | Thấp (Cao nếu seed chạy ở Production) | S15 |
| D7 | Thao tác nhạy cảm (duyệt, xoá, đổi quyền, sửa số tiền) có ghi `AuditLog` | Đọc action tương ứng | Trung bình | — |
| D8 | Schema giữ chuẩn hóa **BCNF** (3NF trở lên) theo `SYSTEM_DESIGN.md` §4.6: không cột danh sách / cột lặp / JSON chứa dữ liệu cần lọc; không cột chép từ bảng khác trừ `snapshot` đã ghi; giá trị suy ra được lưu lại (tổng, số dư, tồn) có ADR và được cập nhật cùng transaction với dữ liệu nguồn | Đọc `prisma/schema.prisma`, đối chiếu §4.6, §8.3 | Trung bình (Cao nếu số dư, tồn, tiền có thể lệch nguồn) | — |
| D9 | Toàn vẹn dữ liệu do database giữ theo §4.7: mọi quan hệ có `@relation` (FK) với `onDelete` đúng (không `Cascade` trên bảng có lịch sử); khoá nghiệp vụ có `@unique` / `@@unique`; `CHECK`, `EXCLUDE`, unique một phần có trong file SQL migration | Đọc schema và `prisma/migrations/*/migration.sql`; tìm cột `*Id` không có `@relation` | Trung bình (Cao nếu thiếu FK / unique làm dữ liệu trùng, mồ côi) | — |
| D10 | Thao tác ghi nhiều bảng hoặc kiểm-rồi-ghi chạy trong `db.$transaction` với cách chống tranh chấp ở §4.8 (cập nhật có điều kiện, `FOR UPDATE`, `version`, `Serializable` + thử lại); không có mẫu `findUnique` → kiểm → `update` ngoài transaction cho số dư, tồn, trạng thái; không gọi email / HTTP / upload trong transaction | Đọc server action của các dòng §4.8 và mọi chỗ cập nhật số lượng, tiền, trạng thái; thử nghĩ: hai người bấm "Duyệt" cùng lúc thì sao | Cao | — |

## E. Integrations (nếu có)

| # | Kiểm tra | Mức |
|---|---|---|
| E1 | Mọi lời gọi ra ngoài nằm ở `lib/integrations/*`, chỉ chạy ở server, có timeout | Trung bình |
| E2 | Webhook / IPN kiểm tra chữ ký, kiểm tra số tiền và mã đơn, xử lý trùng (idempotent) | Cao |
| E3 | Trạng thái "đã thanh toán" chỉ cập nhật từ IPN đã xác thực, không từ đường link quay về | Cao |
| E4 | Đang dùng thông tin sandbox ở Local; thông tin thật chỉ đặt trên Coolify | Cao |
| E5 | Có nhật ký gửi / nhận và cách gửi lại khi lỗi (MISA, đồng bộ) | Trung bình |

## F. Deploy Readiness (Coolify)

| # | Kiểm tra | Mức | Script |
|---|---|---|---|
| F1 | `pnpm build` chạy được | Cao | — |
| F2 | `app/api/health/route.ts`, `Dockerfile`, `docker/entrypoint.sh` chạy `prisma migrate deploy`, `output: "standalone"` | Trung bình | S14 |
| F3 | Header bảo mật trong `next.config` | Trung bình | S13 |
| F4 | Không có lỗ hổng high/critical ở thư viện chạy thật (`pnpm audit --prod`) | Cao | — |
| F5 | Trang lỗi, không tìm thấy, đang tải, `/forbidden` có chữ tiếng Việt thân thiện | Thấp | — |
| F6 | Các mục go-live chỉ làm được trên Production (FDVC-D06 §7: callback SSO cho tên miền thật, `DATABASE_URL` Coolify, backup, HTTPS) — **ghi vào báo cáo để đội triển khai làm**, không đánh giá được ở Local | — | — |

## G. Product Quality — bước người dùng tự thử (P-10)

Sinh danh sách bước thử cụ thể cho người dùng, theo AC ở BRD Phần 5 và màn hình ở `STYLE_DESIGN.md` §2:

- Mỗi trang và nút chính: làm gì, kết quả đúng trông thế nào.
- Mỗi vai trò: đăng nhập bằng tài khoản thử của vai trò đó, thử xem / sửa dữ liệu của người khác (phải bị chặn).
- Dữ liệu khó: ô trống, chuỗi rất dài, tiếng Việt có dấu, số rất lớn, bấm "Lưu" hai lần liền.
- Hai người cùng lúc: hai tài khoản mở cùng một phiếu / đơn, cùng bấm duyệt hoặc cùng trừ một số dư, tồn kho — chỉ một thao tác thành công, số liệu không lệch.
- Điện thoại: mở trên điện thoại, kiểm tra bố cục.
- Có tệp: tải lên sai loại, quá dung lượng, tên tệp có dấu.

Mục này không chặn phát hành ở báo cáo AI, nhưng phải xong trước khi TS đồng ý go-live (gate Phase 5.1).
