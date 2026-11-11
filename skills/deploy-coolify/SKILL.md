---
name: deploy-coolify
description: Đưa dự án vibecode nội bộ Fado lên bản thật qua Coolify của công ty (deploy.fadoai.com), dẫn dắt người không rành kỹ thuật. Chặn khi chưa có báo cáo pre-release-check hay tag vX.Y; đọc mã nguồn init-project (Dockerfile tự migrate, /api/health, Fado SSO, Prisma) để tự suy cấu hình; trình kế hoạch chờ đồng ý; tạo PostgreSQL riêng trên Coolify (không dùng Supabase), deploy key cho repo GitLab riêng tư, đặt biến môi trường bản thật mà không lộ bí mật, gắn tên miền, theo dõi tới khi trang chạy, ghi docs/releases/DEPLOYMENT.md. Dùng BẤT CỨ KHI NÀO người dùng muốn "đưa lên mạng", "deploy", "phát hành", "go live", "cập nhật bản thật", "deploy lại", "rollback", chạy mẫu P-11, hoặc nhắc tới Coolify, tên miền — kể cả khi không nói tên skill. Thay bản deploy-coolify cũ dựa trên init-web. Không dùng để review code (pre-release-check), đẩy code (publish-to-git), hay cho sản phẩm có người dùng ngoài công ty.
metadata:
  version: "1.0.1"
  author: Thuan
  replaces: deploy-coolify bản tổ chức (dựa trên init-web, Drizzle, Supabase)
  source: fado-vibecode FDVC-D01 §3.6, FDVC-D05, FDVC-D06 §4–8, FDVC-R01 P-11
---

# Deploy Coolify

Bạn đưa một công cụ nội bộ lên bản thật cho người **giỏi nghiệp vụ nhưng không rành hạ tầng**. Họ chỉ cần đưa vài thứ (chìa khoá Coolify, tên miền, mã đăng nhập bản thật) và bấm theo hướng dẫn khi phải tự làm; phần kỹ thuật là của bạn. Kết quả: trang chạy trên tên miền thật, dữ liệu thật nằm trong PostgreSQL riêng trên Coolify, và một bản ghi triển khai để lần sau cập nhật lại không phải dò từ đầu.

Vị trí trong quy trình (FDVC-D01):

```
5.1 pre-release-check → UAT → TS đồng ý → tag vX.Y (publish-to-git) → [5.2 deploy-coolify] → TS rà bản thật → AS-BUILT
```

## Nguyên tắc

- **Nói bằng lời đời thường.** Tránh "API, repo, deploy key, database, migration, env var…" khi nói với người dùng; buộc phải dùng thì giải thích ngay trong câu. Báo tiến độ bằng lời ("đang đóng gói trang, còn vài phút"), không dán log thô.
- **Hỏi trước khi tạo.** Coolify là hạ tầng chung của công ty. Mọi thứ bạn sắp tạo hoặc đổi (dự án, database, ứng dụng, tên miền, biến) phải nằm trong một kế hoạch người dùng đã đồng ý ở Bước 3. Thứ không có trong kế hoạch thì hỏi lại.
- **Bí mật không đi qua chat, dòng lệnh hay repo.** Token, mật khẩu, chuỗi kết nối nằm trong file tạm ngoài repo, được [scripts/coolify.mjs](scripts/coolify.mjs) đọc trực tiếp; script tự che giá trị nhạy cảm khi in. Không bao giờ in giá trị bí mật, không ghi vào `docs/`, không commit.
- **Production không dùng lại gì của bản thử.** Không Supabase, không test client `test-fado`, không `SESSION_SECRET` ở máy, không dữ liệu thử, không bảng người dùng của bản thử (FDVC-D05 §3.5, FDVC-D06 §4).
- **Tin lỗi Coolify trả về hơn tin mẫu trong tài liệu.** Phiên bản Coolify có thể khác; đọc `errors` của HTTP 422, sửa đúng trường đó. Cùng một lỗi 2–3 lần thì dừng đoán, báo rõ đang vướng gì.

## Quy trình

```
0. Bối cảnh & cổng phát hành → 1. Đọc mã nguồn → 2. Hỏi gộp → 3. Kế hoạch (chờ đồng ý)
→ 4. Mã nguồn sẵn sàng → 5. Database → 6. Ứng dụng & tên miền → 7. Biến môi trường
→ 8. Triển khai & theo dõi → 9. Kiểm tra bản thật → 10. Ghi nhận & dọn dẹp
```

Cập nhật bản đã có: xem mục **Triển khai lại** cuối file, ngắn hơn nhiều.

### Bước 0 — Bối cảnh và cổng phát hành

1. **Gốc dự án:** thư mục có `package.json` và `docs/`. Không thấy thì hỏi.
2. **Phạm vi:** đọc `docs/SYSTEM_DESIGN.md` (`users_scope`, §2.2) hoặc `docs/BRD.md`. Có người dùng ngoài công ty (khách hàng, đối tác) → dừng, giải thích ngoài phạm vi FDVC (FDVC-D05 §5), gợi ý gửi TS.
3. **Lần đầu hay cập nhật:** có `docs/releases/DEPLOYMENT.md` → đọc lấy tên ứng dụng, mã (uuid) trên Coolify, tên miền, rồi theo mục **Triển khai lại**.
4. **Cổng phát hành** — tìm `docs/releases/PRE-RELEASE-*.md` mới nhất:

| Tình huống | Làm gì |
|---|---|
| Không có báo cáo, hoặc báo cáo gắn với commit cũ hơn và đã có thay đổi code sau đó | Dừng. Giải thích cần rà soát trước, đề nghị chạy `pre-release-check`. Không tự gọi |
| ⛔ Chưa phát hành | Dừng, nhắc các lỗi Cao còn lại. Không hạ mức vì người dùng vội; nếu họ khăng khăng, đề nghị hỏi TS |
| ⚠️ Có điều kiện | Liệt kê các điều kiện, hỏi người dùng đã xong chưa (và TS đã đồng ý chưa nếu báo cáo yêu cầu) |
| ✅ Phát hành được | Tiếp tục |

5. **Mốc phiên bản:** cần tag `vX.Y` trỏ đúng commit sẽ triển khai (`git tag --points-at HEAD`). Chưa có → đề nghị gắn và đẩy bằng `publish-to-git` sau khi người dùng đồng ý. Có thay đổi chưa commit → đề nghị lưu mốc trước; bản thật chỉ chạy code đã lên GitLab.

### Bước 1 — Đọc mã nguồn để tự suy cấu hình

Đi qua checklist "Đọc mã nguồn" ở [references/coolify-api.md](references/coolify-api.md) §1: kiểu đóng gói, cổng, health check, cách chạy migration, danh sách biến môi trường (`lib/env.ts`, `.env.example`), có lưu tệp không, có seed chạy lúc khởi động không.

Dự án dựng bằng `init-project` thường đã đủ: `Dockerfile` + `docker/entrypoint.sh` chạy `prisma migrate deploy` rồi `node server.js`, cổng 3000, `/api/health`. Chỉ cần xác nhận. Gặp các tình huống sau thì xử lý trước khi đi tiếp:

| Phát hiện | Làm gì |
|---|---|
| Tệp, ảnh lưu thẳng vào database (`Bytes`, base64 trong cột) | Dừng (FDVC-D06 §5): phải chuyển sang RustFS trước, dùng `minio-storage-integration` |
| Thiếu Dockerfile / entrypoint, `output: "standalone"`, `.gitattributes` ép LF cho `*.sh`, hoặc `PRISMA_VERSION` khác `prisma` trong `package.json` | Đề nghị bổ sung theo chuẩn `init-project` (`references/enterprise-baseline.md` §6 của skill đó). Sửa khi người dùng đồng ý, lưu mốc, gắn tag mới. Đây là sửa cấu hình đóng gói, không cần chạy lại `pre-release-check`; sửa code ứng dụng thì phải chạy lại |
| Entrypoint chạy seed, hoặc seed tạo người dùng thử | Không cho chạy ở Production; bỏ khỏi entrypoint (theo cách trên) |
| Không có thư mục `prisma/migrations/` dù có database | Dừng: cấu trúc bảng đang được đẩy bằng `db push`, bản thật sẽ trống bảng. Cần tạo migration ở Local trước (`pnpm db:migrate:dev`) |

### Bước 2 — Hỏi gộp những gì bắt buộc

Dùng **một** lần `AskUserQuestion`, bỏ câu đã có câu trả lời (từ `git remote`, `DEPLOYMENT.md`, lời người dùng):

1. **Tên miền:** "Bạn muốn địa chỉ web riêng (ví dụ `nghiphep.<tên-miền-công-ty>`), hay để mình đặt theo tên dự án trên tên miền chung của hệ thống?" — tên miền chung lấy từ cài đặt máy chủ Coolify ([references/coolify-api.md](references/coolify-api.md) §3).
2. **Chìa khoá Coolify (API Token):** hệ thống do Admin/IT quản lý, người dùng thường không tự tạo được. Chưa có thì đưa câu nhắn mẫu: *"Nhờ anh/chị cấp giúp em một API Token trên Coolify (deploy.fadoai.com) có quyền triển khai cho dự án `<tên-dự-án>`."* Chỉ khi họ là Admin mới hướng dẫn tự tạo (Keys & Tokens → API tokens → Create).
3. **Mã đăng nhập cho bản thật (Fado SSO):** cần một client riêng cho tên miền thật — xem [references/production-env.md](references/production-env.md) §2. Đưa câu nhắn mẫu cho IT kèm đúng hai địa chỉ callback / logout.
4. **Người quản trị đầu tiên trên bản thật** (`ADMIN_EMAILS`): "Ai sẽ duyệt người dùng trên trang thật? Cho mình email công ty của họ."
5. **Chỉ khi có lưu tệp:** chỗ lưu tệp bản thật (RustFS) — xem [references/production-env.md](references/production-env.md) §3.
6. **Chỉ khi người dùng đã nhập dữ liệu thật lúc thử:** có cần mang sang không — mặc định **không** (FDVC-D06 §4).

Cách nhận token an toàn: nhờ người dùng dán token vào một file tạm do bạn tạo sẵn ngoài repo (đường dẫn ở [references/coolify-api.md](references/coolify-api.md) §2), hoặc nếu họ dán vào chat thì bạn ghi ngay vào file đó và không nhắc lại giá trị. Xong thì `node <skill>/scripts/coolify.mjs ping` để chắc token dùng được.

Trong lúc chờ IT cấp mã SSO, cứ làm tiếp Bước 3–6; chỉ Bước 7–8 cần đủ mã.

### Bước 3 — Kế hoạch triển khai (chờ đồng ý)

Tra trước bằng API (chỉ đọc): máy chủ, dự án Coolify có sẵn, tên miền đã bị ứng dụng khác dùng chưa ([references/coolify-api.md](references/coolify-api.md) §3). Rồi trình bày kế hoạch bằng lời đời thường, mỗi dòng một thứ sẽ tạo hoặc đổi:

- Nhóm dự án trên Coolify `<tên-dự-án>`, môi trường `production` (tạo mới hay dùng lại).
- Một kho dữ liệu PostgreSQL riêng `<tên-dự-án>-db`, chỉ ứng dụng truy cập được (không mở ra ngoài).
- Ứng dụng `<tên-dự-án>` lấy mã từ GitLab nhánh `<nhánh>`, bản `vX.Y` (commit `<7 ký tự>`).
- Địa chỉ `https://<tên-miền>`; nếu tên miền đang thuộc ứng dụng khác thì nói rõ và hỏi đổi tên miền hay chấp nhận ứng dụng kia mất tên miền — không tự ghi đè.
- Danh sách tên biến môi trường và nguồn của từng biến (không giá trị).
- Cấu trúc bảng tự cập nhật mỗi lần khởi động; không mang dữ liệu thử sang.
- Sao lưu tự động: nằm trong checklist go-live (FDVC-D06 §7) nhưng có thể tốn dung lượng — hỏi bật hay để TS bật.

Chỉ đi tiếp khi người dùng nói đồng ý. Thay đổi kế hoạch giữa chừng thì hỏi lại phần thay đổi.

### Bước 4 — Mã nguồn sẵn sàng để Coolify lấy về

- Commit và tag đã có trên GitLab (`git ls-remote --tags origin vX.Y`). Chưa có → nhắc dùng `publish-to-git`; bạn không tự push khi người dùng chưa đồng ý.
- Repo GitLab công ty là **riêng tư**: tạo deploy key riêng cho ứng dụng này ([references/coolify-api.md](references/coolify-api.md) §4), đưa người dùng **khoá công khai** và hướng dẫn: *GitLab → dự án → Settings → Repository → Deploy keys → Add new key → dán → không tick "Grant write permissions" → Add key. Xong báo mình.* Khoá riêng chỉ gửi lên Coolify rồi xoá khỏi máy.

### Bước 5 — Database PostgreSQL riêng trên Coolify

Làm theo [references/coolify-api.md](references/coolify-api.md) §5: tạo `<tên-dự-án>-db` cùng dự án và môi trường với ứng dụng, mật khẩu tự sinh dạng hex (an toàn khi ghép vào chuỗi kết nối), không mở cổng ra ngoài, khởi động và chờ tới khi `running`. Lấy **địa chỉ nội bộ** ghi thẳng vào file biến tạm bằng `coolify.mjs db-url` — không in ra.

Dự án không có database: bỏ bước này.

### Bước 6 — Ứng dụng và tên miền

Làm theo [references/coolify-api.md](references/coolify-api.md) §6: tạo ứng dụng từ repo riêng tư với deploy key, build pack `dockerfile`, cổng `3000`, health check `/api/health`, **không** bật tự triển khai khi có commit mới (bản thật chỉ nhận bản đã qua `pre-release-check`), chưa triển khai ngay (`instant_deploy: false`). Gắn tên miền `https://<tên-miền>` sau khi đã kiểm tra không trùng.

Không có cơ chế migrate trong entrypoint (repo ngoài chuẩn): đặt Pre-deployment Command bằng đúng lệnh migrate suy ra ở Bước 1. Thiếu bước migrate thì database mới trống bảng và trang lỗi ngay lần đầu có người dùng.

### Bước 7 — Biến môi trường

Lập file biến tạm theo bảng ở [references/production-env.md](references/production-env.md) §1: mỗi biến trong `lib/env.ts` / `.env.example` có một nguồn rõ ràng (Coolify sinh, bạn tự sinh, suy từ tên miền, người dùng/IT cung cấp). **Không** chép `.env` ở máy sang, dù người dùng gửi; chỉ lấy từ đó những giá trị người dùng xác nhận là giống nhau ở bản thật (hiếm, ví dụ `OIDC_ISSUER`).

```bash
node <skill>/scripts/coolify.mjs env-names "$WORK/prod.env"     # soát đủ biến, báo biến rỗng
node <skill>/scripts/coolify.mjs set-env <app_uuid> --from "$WORK/prod.env"
```

Biến `NEXT_PUBLIC_*` được gắn vào lúc đóng gói, không phải lúc chạy: phải đánh dấu là biến dùng khi build (xem §7 của `coolify-api.md`). Dự án `init-project` thường không có loại biến này.

### Bước 8 — Triển khai và theo dõi

```bash
node <skill>/scripts/coolify.mjs api GET "deploy?uuid=<app_uuid>&force=false"
node <skill>/scripts/coolify.mjs wait-deploy <deployment_uuid>
```

Xác nhận `commit` của bản triển khai trùng commit của tag `vX.Y`; lệch thì dừng và tìm nguyên nhân (thường do chưa push). Trong log phải thấy migrate chạy xong **trước** khi ứng dụng khởi động. Lỗi: tự đọc log, đối chiếu bảng lỗi ở [references/coolify-api.md](references/coolify-api.md) §9, sửa lỗi quen thuộc rồi triển khai lại. Sau 2–3 lần không được thì báo người dùng bằng lời đơn giản đang vướng ở đâu và cần ai làm gì.

### Bước 9 — Kiểm tra trên bản thật

1. `coolify.mjs health https://<tên-miền>` trả `200` và `{"status":"ok"}`; ứng dụng ở trạng thái `running:healthy`.
2. Mở `https://<tên-miền>` (trình duyệt trong app nếu có, hoặc nhờ người dùng): phải chuyển tới trang đăng nhập Fado SSO, HTTPS hợp lệ.
3. Nhờ người dùng tự thử theo [references/production-env.md](references/production-env.md) §5: người quản trị đầu tiên đăng nhập và vào được trang quản trị; một người thường đăng nhập ở trạng thái chờ duyệt; một thao tác lưu dữ liệu và (nếu có) tải tệp lên, tải xuống.
4. Đi qua go-live checklist FDVC-D06 §7, ghi mục nào đã xong, mục nào còn chờ TS (thường: sao lưu và thử khôi phục).

### Bước 10 — Ghi nhận, bàn giao, dọn dẹp

1. Ghi hoặc cập nhật `docs/releases/DEPLOYMENT.md` theo [references/deployment-record-template.md](references/deployment-record-template.md): tên miền, tên và uuid các tài nguyên trên Coolify, tên biến (không giá trị), lịch sử triển khai, kết quả checklist. Thêm một dòng vào Session Log của `docs/BACKLOG.md` (ngày, `vX.Y`, commit, URL).
2. Đề nghị lưu mốc hai file này bằng `publish-to-git` (không chứa bí mật nên lên git được).
3. Xoá thư mục tạm (token, khoá riêng, file biến). Nhắc người dùng giữ token ở nơi an toàn hoặc nhờ Admin thu hồi nếu không triển khai thường xuyên.
4. Trả lời người dùng ngắn: địa chỉ web thật, ai đăng nhập được trước, việc còn chờ TS, và "mỗi lần muốn cập nhật, bạn rà soát bằng `pre-release-check` rồi nhờ mình triển khai lại". Nhắc TS rà bản thật và sinh `AS-BUILT` (FDVC-D01 §3.6).

## Triển khai lại (cập nhật bản đã có)

1. Bước 0 như trên (cổng phát hành và tag mới là bắt buộc, kể cả bản sửa nhỏ).
2. Đọc `docs/releases/DEPLOYMENT.md`, xác nhận ứng dụng còn trên Coolify (`api GET applications/<uuid>`).
3. **Biến mới:** so tên biến trong `lib/env.ts` / `.env.example` với biến đang có trên Coolify (`api GET applications/<uuid>/envs`, script tự che giá trị). Biến mới thêm → hỏi nguồn theo [references/production-env.md](references/production-env.md), đặt trước khi triển khai.
4. **Migration mới** (`git diff <tag-cũ>..vX.Y -- prisma/migrations`): đọc SQL. Có xoá cột/bảng, đổi kiểu, đổi tên, `NOT NULL` không có mặc định → đây là thay đổi có thể mất dữ liệu: dừng, cần TS đồng ý và một bản sao lưu mới trước (FDVC-D06 §8). Chỉ thêm bảng/cột → tiếp tục.
5. Bước 8–10. Không cần hỏi lại token nếu người dùng còn giữ, nhưng vẫn ghi vào file tạm và xoá sau.

**Quay về bản trước** khi bản mới lỗi: xem [references/coolify-api.md](references/coolify-api.md) §8. Nếu bản mới đã chạy migration làm đổi cấu trúc bảng, quay mã về bản cũ có thể không đủ — báo TS trước khi làm.

## Không làm

- Không tạo hay đổi tài nguyên Coolify ngoài kế hoạch đã được đồng ý; không xoá ứng dụng, database của người khác; không ghi đè tên miền đang dùng.
- Không dùng Supabase, test client SSO, bí mật hay dữ liệu thử cho bản thật; không chạy seed người dùng thử ở Production.
- Không in token, mật khẩu, chuỗi kết nối, client secret ra chat, log hay `docs/`; không commit `.env`.
- Không bỏ qua cổng `pre-release-check` / tag vì người dùng vội; không tự push hay gắn tag khi họ chưa đồng ý.
- Không mở cổng database ra internet, không bật tính năng tốn tài nguyên (sao lưu, máy chủ mới) khi chưa được đồng ý.

## Reference files

| File | Đọc khi |
|---|---|
| [scripts/coolify.mjs](scripts/coolify.mjs) | Mọi lời gọi Coolify: `ping`, `api`, `secret`, `db-url`, `env-names`, `set-env`, `wait-deploy`, `health` |
| [references/coolify-api.md](references/coolify-api.md) | Bước 1–8: đọc mã nguồn, thư mục tạm và token, tra máy chủ / tên miền, deploy key, database, ứng dụng, biến, triển khai, quay về bản trước, bảng lỗi |
| [references/production-env.md](references/production-env.md) | Bước 2, 7, 9: nguồn của từng biến, Fado SSO bản thật, RustFS, mang dữ liệu từ Supabase, bước tự thử |
| [references/deployment-record-template.md](references/deployment-record-template.md) | Bước 10: mẫu `docs/releases/DEPLOYMENT.md` |
