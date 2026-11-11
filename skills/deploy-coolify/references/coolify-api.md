# Coolify API — chi tiết kỹ thuật

Máy chủ: `https://deploy.fadoai.com`, API ở `/api/v1`, xác thực `Authorization: Bearer <token>`. Mọi lời gọi đi qua [../scripts/coolify.mjs](../scripts/coolify.mjs) để token và bí mật không lọt vào dòng lệnh hay transcript.

**Phiên bản Coolify có thể khác lúc viết tài liệu này.** Tên trường và endpoint dưới đây là điểm xuất phát:

1. Gọi theo mẫu.
2. HTTP 422 `{"message":"Validation failed.","errors":{...}}` → `errors` nói chính xác trường nào sai / thiếu / không được phép. Sửa đúng trường đó, gọi lại.
3. 404 → sai endpoint hoặc uuid. `api GET <danh-sách>` để kiểm tra lại.
4. 401 / 403 → token sai, hết hạn, hoặc thiếu quyền. Nhờ người dùng xin lại token có quyền triển khai.
5. Cùng một lỗi 2–3 lần → dừng đoán, báo rõ đang vướng gì.

Xem phiên bản đang chạy: `coolify.mjs ping`.

## 1. Đọc mã nguồn (Bước 1)

| Cần biết | Tìm ở đâu | Chuẩn `init-project` |
|---|---|---|
| Kiểu đóng gói (build pack) | `Dockerfile` → `dockerfile`; `docker-compose.yml` → `dockercompose`; không có cả hai → `nixpacks` | `dockerfile` |
| Cổng | `EXPOSE`, `ENV PORT` trong Dockerfile | `3000`, `HOSTNAME=0.0.0.0` |
| Health check | `app/api/health/route.ts` (hoặc `/health`, `/healthz`). Phải nằm trong danh sách đường dẫn công khai của `proxy.ts` | `/api/health`, công khai |
| Migration | `docker/entrypoint.sh`; script `db:migrate` trong `package.json` | `prisma migrate deploy` trong entrypoint, `set -e` |
| Thư mục migration | `prisma/migrations/*/migration.sql` | Có, đã commit |
| Seed lúc khởi động | entrypoint có `db seed` / `prisma db seed` | Không có |
| Biến môi trường | `lib/env.ts` (nguồn chính), `.env.example`, `grep -rhoE "process\.env\.[A-Z0-9_]+" --include=*.ts . \| sort -u` (bỏ `node_modules`) | `DATABASE_URL`, `OIDC_*`, `SESSION_SECRET`, `ADMIN_EMAILS` |
| Lưu tệp | `@aws-sdk/client-s3` trong `package.json`, biến `S3_*` / `RUSTFS_*`; cột `Bytes` trong `schema.prisma` | RustFS nếu thiết kế có lưu tệp (`SYSTEM_DESIGN.md` §1.3, BRD 4.2) |
| Đóng gói Next.js | `output: "standalone"` trong `next.config.ts` | Có |
| Xuống dòng của `*.sh` | `.gitattributes` có `*.sh text eol=lf` | Có |
| Phiên bản Prisma | `ARG PRISMA_VERSION` trong Dockerfile trùng `prisma` trong `package.json` | Trùng |
| Nhánh, địa chỉ repo | `git branch --show-current`, `git remote get-url origin` | `main`, GitLab công ty |

## 2. Thư mục tạm và token (Bước 2)

Tạo **một** thư mục tạm ngoài repo cho cả phiên — ưu tiên thư mục scratchpad của công cụ AI nếu có, nếu không thì `mktemp -d`. Ghi lại đường dẫn tuyệt đối (mỗi lần gọi Bash là một shell mới, biến shell không còn).

```bash
WORK="<đường-dẫn-tuyệt-đối-ngoài-repo>"; mkdir -p "$WORK"; chmod 700 "$WORK"
: > "$WORK/token"; chmod 600 "$WORK/token"     # người dùng dán token vào file này, hoặc bạn ghi giúp
export COOLIFY_TOKEN_FILE="$WORK/token"
node <skill>/scripts/coolify.mjs ping
```

Trong tài liệu này `coolify.mjs` là viết tắt của `node <đường-dẫn-skill>/scripts/coolify.mjs`. Mọi lệnh sau đều cần `COOLIFY_TOKEN_FILE="$WORK/token"` đứng trước (hoặc `export` trong cùng lệnh). Trên Git Bash (Windows), viết đường dẫn API **không có `/` đầu** (`applications/x`) để Git Bash không tự đổi thành `C:/Program Files/Git/...`; script cũng tự sửa trường hợp này.

Trong thư mục tạm: `token`, `deploy_key` / `deploy_key.pub`, `prod.env`, các file body `*.json`. Xoá cả thư mục ở Bước 10.

## 3. Tra máy chủ, dự án, tên miền (Bước 2–3, chỉ đọc)

```bash
coolify.mjs api GET servers                     # uuid, name, ip; chọn máy chủ được dùng cho ứng dụng nội bộ (hỏi TS nếu có nhiều)
coolify.mjs api GET servers/<server_uuid>       # settings.wildcard_domain: tên miền chung, nếu máy chủ có
coolify.mjs api GET servers/<server_uuid>/domains
coolify.mjs api GET projects                    # có dự án trùng tên dự án chưa
coolify.mjs api GET applications                # có ứng dụng trùng tên / cùng repo chưa (lần đầu mà đã có → hỏi, có thể là bản người khác tạo)
```

**Tên miền chung:** máy chủ có `wildcard_domain` (ví dụ `https://apps.<miền>`) → đề xuất `https://<tên-dự-án>.apps.<miền>`, không cần IT trỏ tên miền. Tên miền riêng → IT phải trỏ bản ghi DNS (A) về IP máy chủ trước, nếu không chứng chỉ HTTPS không cấp được.

**Trùng tên miền:** tên miền nằm trong `servers/<uuid>/domains` hoặc trong `fqdn` / `domains` của một ứng dụng khác → không ghi đè; hỏi người dùng đổi tên miền hay chấp nhận ứng dụng kia mất tên miền (khi đó báo TS).

**Dự án:** chưa có → tạo (nằm trong kế hoạch Bước 3):

```bash
coolify.mjs api POST projects --data '{"name":"<tên-dự-án>","description":"FDVC — <mô tả một dòng>"}'
coolify.mjs api GET projects/<project_uuid>      # dự án mới thường có sẵn môi trường "production"
```

Chưa có môi trường `production` thì `api POST projects/<project_uuid>/environments --data '{"name":"production"}'`.

## 4. Deploy key cho repo GitLab riêng tư (Bước 4)

```bash
ssh-keygen -t ed25519 -N "" -C "coolify-<tên-dự-án>" -f "$WORK/deploy_key" -q
node -e 'const fs=require("fs");fs.writeFileSync(process.argv[2],JSON.stringify({name:"<tên-dự-án>-deploy-key",description:"Deploy key (chỉ đọc) cho <tên-dự-án>",private_key:fs.readFileSync(process.argv[1],"utf8")}))' "$WORK/deploy_key" "$WORK/key.json"
coolify.mjs api POST security/keys --body "$WORK/key.json"    # -> uuid của khoá
cat "$WORK/deploy_key.pub"                                     # khoá CÔNG KHAI, đưa người dùng dán vào GitLab
rm -f "$WORK/deploy_key" "$WORK/key.json"                      # khoá riêng chỉ còn trên Coolify
```

Địa chỉ repo dạng SSH: `git@<gitlab-host>:<nhóm>/<tên-dự-án>.git`. `git remote` đang là HTTPS thì tự đổi sang dạng SSH tương ứng. GitLab công ty dùng cổng SSH khác 22 → `ssh://git@<gitlab-host>:<cổng>/<nhóm>/<tên-dự-án>.git`; nếu endpoint tạo ứng dụng từ chối dạng `ssh://`, tạo bằng dạng `git@...` rồi `PATCH` trường `git_repository` sau.

## 5. Database PostgreSQL (Bước 5)

```bash
coolify.mjs secret POSTGRES_PASSWORD --out "$WORK/db.env"     # hex: an toàn trong chuỗi kết nối
node -e '
const fs=require("fs");const pw=fs.readFileSync(process.argv[1],"utf8").match(/POSTGRES_PASSWORD="(.*)"/)[1];
fs.writeFileSync(process.argv[2],JSON.stringify({
  server_uuid:"<server_uuid>", project_uuid:"<project_uuid>", environment_name:"production",
  name:"<tên-dự-án>-db", description:"PostgreSQL Production của <tên-dự-án>",
  postgres_user:"<ten_du_an>", postgres_password:pw, postgres_db:"<ten_du_an>",
  image:"postgres:17-alpine", is_public:false, instant_deploy:true }))' "$WORK/db.env" "$WORK/db.json"
coolify.mjs api POST databases/postgresql --body "$WORK/db.json"   # -> uuid của database
rm -f "$WORK/db.json"
```

- `postgres_user`, `postgres_db`: tên dự án đổi `-` thành `_`.
- Trường có thể khác theo phiên bản (bản cũ: `postgresql_user`…); tin `errors` của 422.
- `instant_deploy:false` hoặc database chưa chạy → `api GET databases/<uuid>/start` (bản mới có thể là `POST`).
- Chờ `api GET databases/<uuid>` cho tới khi `status` bắt đầu bằng `running` rồi mới triển khai ứng dụng.
- Lấy địa chỉ nội bộ (dạng `postgres://<user>:<pass>@<uuid>:5432/<db>`, chỉ dùng được trong mạng Docker của Coolify) vào file biến:

```bash
coolify.mjs db-url <database_uuid> --out "$WORK/prod.env"
```

- Không đặt `is_public:true`, không mở cổng ra ngoài. Ai cần xem dữ liệu bằng công cụ trên máy → việc của TS, có thời hạn.
- **Sao lưu:** chỉ bật khi người dùng đồng ý ở Bước 3 và công ty đã cấu hình nơi lưu S3 trên Coolify; thường làm trên giao diện Coolify (Database → Backups) hoặc `api POST databases/<uuid>/backups` nếu phiên bản có. Không bật được → ghi "chờ TS" trong `DEPLOYMENT.md`.

## 6. Ứng dụng và tên miền (Bước 6)

Tạo từ repo riêng tư bằng deploy key:

```bash
cat > "$WORK/app.json" <<'EOF'
{
  "project_uuid": "<project_uuid>",
  "server_uuid": "<server_uuid>",
  "environment_name": "production",
  "private_key_uuid": "<uuid khoá ở §4>",
  "git_repository": "git@<gitlab-host>:<nhóm>/<tên-dự-án>.git",
  "git_branch": "main",
  "build_pack": "dockerfile",
  "dockerfile_location": "/Dockerfile",
  "ports_exposes": "3000",
  "name": "<tên-dự-án>",
  "description": "FDVC — <mô tả một dòng>",
  "domains": "https://<tên-miền>",
  "health_check_enabled": true,
  "health_check_path": "/api/health",
  "health_check_port": "3000",
  "instant_deploy": false
}
EOF
coolify.mjs api POST applications/private-deploy-key --body "$WORK/app.json"   # -> uuid của ứng dụng
coolify.mjs api GET applications/<app_uuid>                                     # kiểm tra lại các trường đã nhận
```

- Bản cũ dùng `fqdn` thay `domains`. Coolify từ chối tên miền khi tạo → tạo không kèm, rồi `api PATCH applications/<uuid> --data '{"domains":"https://<tên-miền>"}'`.
- Repo công khai (hiếm với dự án nội bộ): `applications/public`, bỏ `private_key_uuid`.
- Không có route health → `"health_check_enabled": false`, đừng để Coolify chờ một route không tồn tại.
- **Không tự triển khai khi có commit mới:** không cấu hình webhook GitLab; nếu ứng dụng có `is_auto_deploy_enabled` thì đặt `false`. Bản thật chỉ nhận bản đã qua `pre-release-check` và được triển khai có chủ đích.
- Không có migrate trong entrypoint (ngoài chuẩn) → `api PATCH applications/<uuid> --data '{"pre_deployment_command":"<lệnh migrate>"}'` (tên trường xác nhận bằng `GET`). Không bao giờ đặt lệnh seed ở đây.

## 7. Biến môi trường (Bước 7)

Soạn `$WORK/prod.env` theo [production-env.md](production-env.md) §1, mỗi dòng `KEY="value"`. Biến bí mật do bạn sinh: `coolify.mjs secret <KEY> --out "$WORK/prod.env"`. Biến không bí mật (tên miền, email) ghi thẳng:

```bash
printf '%s\n' 'OIDC_REDIRECT_URI="https://<tên-miền>/api/auth/callback"' >> "$WORK/prod.env"
coolify.mjs env-names "$WORK/prod.env"        # đối chiếu với lib/env.ts; dòng (RỖNG) là còn thiếu
coolify.mjs set-env <app_uuid> --from "$WORK/prod.env"
coolify.mjs api GET applications/<app_uuid>/envs                  # kiểm tra tên biến (giá trị đã bị che)
```

- `set-env` gửi `PATCH applications/<uuid>/envs/bulk` với `{"data":[{"key","value"}]}` và ghi đè biến cùng tên. Coolify báo sai dạng → đọc `errors`, gọi lại bằng `api PATCH ... --body` (bản khác có thể nhận mảng thô, hoặc cần thêm `is_preview:false`).
- Biến `NEXT_PUBLIC_*` (và mọi biến được đọc lúc `next build`) phải đánh dấu dùng lúc build: thêm `is_build_time:true` (bản mới: `is_buildtime:true`) cho đúng các biến đó. Biến thường để mặc định (chỉ lúc chạy).
- Không đặt `SKIP_ENV_VALIDATION` ở Production: thiếu biến thì ứng dụng phải báo lỗi ngay lúc khởi động.

## 8. Triển khai, theo dõi, quay về bản trước (Bước 8)

**Ghim đúng commit của tag** (để bản thật chạy đúng bản đã rà soát, dù nhánh có commit mới hơn):

```bash
SHA=$(git rev-list -n 1 vX.Y)
coolify.mjs api PATCH applications/<app_uuid> --data "{\"git_commit_sha\":\"$SHA\"}"
```

Phiên bản không nhận `git_commit_sha` → để mặc định (đầu nhánh), và sau khi triển khai so `commit` với `$SHA`.

```bash
coolify.mjs api GET "deploy?uuid=<app_uuid>&force=false"   # -> deployments[0].deployment_uuid
coolify.mjs wait-deploy <deployment_uuid>                  # mã thoát 2 = thất bại / hết giờ, có 40 dòng log cuối (đã che)
coolify.mjs api GET applications/<app_uuid>                # status: running:healthy
coolify.mjs api GET "applications/<app_uuid>/logs?lines=100"   # log lúc chạy của container, khi cần
```

- `force=true` (bỏ bộ nhớ đệm khi đóng gói) chỉ dùng khi lần trước lỗi lạ ở bước cài thư viện.
- Log phải có dòng của `prisma migrate deploy` ("All migrations have been successfully applied" / "No pending migrations") trước dòng Next.js khởi động.
- `wait-deploy` chạy tới 30 phút; chạy ở chế độ nền nếu công cụ AI giới hạn thời gian một lệnh.

**Quay về bản trước** (bản mới lỗi sau khi lên): đặt `git_commit_sha` về commit của tag cũ (lấy trong `DEPLOYMENT.md`) rồi triển khai lại như trên; hoặc dùng mục Rollback trên giao diện Coolify (dùng lại image cũ còn lưu trên máy chủ). Nếu bản mới đã chạy migration đổi cấu trúc bảng, mã cũ có thể không chạy được trên bảng mới — dừng, báo TS trước. Ghi lần quay về vào `DEPLOYMENT.md`.

## 9. Bảng lỗi thường gặp

| Triệu chứng | Nguyên nhân | Cách xử lý |
|---|---|---|
| `Permission denied (publickey)`, `Host key verification failed` khi lấy mã | Chưa dán deploy key vào GitLab, dán nhầm dự án, hoặc sai địa chỉ SSH | Nhờ người dùng kiểm tra Deploy keys của đúng dự án; kiểm tra `git_repository` dạng `git@host:nhóm/repo.git` |
| `connect to host ... port 22: Network unreachable` / timeout | Máy chủ chặn cổng 22 ra ngoài | Dùng cổng SSH khác của GitLab (`ssh://git@host:<cổng>/...`), hỏi TS cổng đúng |
| `ERR_PNPM_OUTDATED_LOCKFILE`, `frozen-lockfile` | `pnpm-lock.yaml` lệch `package.json` | Ở máy: `pnpm install`, commit lockfile. Đây là thay đổi mã → tag mới |
| `exec /entrypoint.sh: no such file or directory` | `entrypoint.sh` xuống dòng CRLF | Thêm `*.sh text eol=lf` vào `.gitattributes`, `git add --renormalize .`, commit, tag mới |
| `Cannot find module '/app/server.js'` | Thiếu `output: "standalone"` | Thêm vào `next.config.ts`, commit, tag mới |
| `Invalid environment variables` / Zod báo thiếu biến lúc khởi động | Thiếu biến hoặc sai định dạng (URL, độ dài) | `env-names` đối chiếu `lib/env.ts`, bổ sung bằng `set-env`, triển khai lại |
| Prisma `P1001` không kết nối được database | Database chưa `running`, dùng nhầm địa chỉ công khai, sai `DATABASE_URL` | Chờ database chạy; lấy lại địa chỉ nội bộ bằng `db-url`; ứng dụng và database phải cùng máy chủ |
| Prisma `P3005` "database schema is not empty" | `DATABASE_URL` trỏ nhầm vào database có sẵn bảng không phải của dự án | Dừng ngay, kiểm tra lại database. Không `migrate resolve` hay xoá bảng khi chưa có TS |
| Prisma `P3009` / `P3018` migration lỗi | Một migration hỏng giữa chừng | Container dừng (`set -e`), bản cũ vẫn chạy. Báo TS; sửa migration ở máy rồi triển khai lại. Không tự `migrate resolve` |
| Phiên bản Prisma CLI không khớp client | `PRISMA_VERSION` trong Dockerfile khác `package.json` | Sửa `ARG PRISMA_VERSION`, commit, tag mới |
| Ứng dụng `unhealthy` dù log cho thấy đã chạy | Sai cổng, `/api/health` bị `proxy.ts` chặn (chuyển hướng tới đăng nhập), hoặc health gọi database đang lỗi | Kiểm tra `ports_exposes` = cổng thật; thêm `/api/health` vào đường dẫn công khai của `proxy.ts`; xem log |
| `502 Bad Gateway`, "no available server" | Container dừng hoặc lắng nghe sai địa chỉ | Dockerfile phải có `HOSTNAME=0.0.0.0`; xem `applications/<uuid>/logs` |
| Trình duyệt báo chứng chỉ không hợp lệ | DNS chưa trỏ về máy chủ, chứng chỉ đang được cấp | Kiểm tra DNS với IT; đợi vài phút rồi thử lại |
| Fado SSO báo `redirect_uri` không khớp / `invalid_client` | Client bản thật đăng ký sai địa chỉ, hoặc vẫn dùng `test-fado` | Đối chiếu `OIDC_REDIRECT_URI` với địa chỉ đã đăng ký (khớp từng ký tự, có `https://`); thay đúng client id/secret bản thật |
| Đăng nhập xong không ai có quyền quản trị | `ADMIN_EMAILS` rỗng hoặc khác email trả về từ SSO | Sửa `ADMIN_EMAILS`, khởi động lại, đăng nhập lại |
| Trang chạy nhưng báo thiếu bảng | Migration không chạy | Kiểm tra entrypoint / Pre-deployment Command, xem log migrate |
| `401 Unauthenticated` từ API Coolify | Token sai, hết hạn, bị thu hồi | Nhờ người dùng xin token mới |
| `403` hoặc thiếu quyền khi tạo | Token chỉ có quyền đọc | Xin token có quyền triển khai và tạo tài nguyên |
