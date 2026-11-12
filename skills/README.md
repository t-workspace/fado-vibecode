---
title: Skill Catalog
doc_id: FDVC-K01
audience: User vibecode, Technical Supporter
author: Thuan
version: 2.5
created: 2026-11-05
updated: 2026-11-12
status: Released — cột "How to Get" chờ điền
language: vi
---

# SKILL CATALOG

**Skill** là bộ hướng dẫn đóng gói sẵn giúp AI agent làm đúng một loại việc theo chuẩn công ty. Skill dùng được trong các AI tool hỗ trợ skill như Claude Code. Technical Supporter sẽ cung cấp skill cho bạn; bảng dưới giúp bạn biết có những skill nào và dùng ở bước nào.

**How to invoke:** nêu tên skill trong prompt, ví dụ: *"Dùng skill deploy-coolify để deploy project này lên Production."*

## 1. Core Workflow Skills

| Skill | Workflow step | Capability | Users | How to Get |
|---|---|---|---|---|
| `init-project` | 4. Implementation (nền tảng) | Chỉ dựng nền tảng, không làm chức năng nghiệp vụ. Khởi tạo dự án ngay trong thư mục có sẵn `docs/`: `create-next-app .` + shadcn/ui (Inter, lucide, Tailwind 4, bản ổn định mới nhất), áp dụng phong cách đã chốt ở `docs/STYLE_DESIGN.md` (chưa có thì chọn preset theo loại hình và ghi file này); dự án internal gắn sẵn Fado SSO, khung phân quyền theo `SYSTEM_DESIGN.md` §3, menu theo danh sách màn hình, Supabase + Prisma 7 (chỉ bảng người dùng), Dockerfile tự migrate cho `deploy-coolify`; sản phẩm có người dùng ngoài công ty thì dừng để Technical Supporter chuyển đội phát triển. **Thay thế `init-web`** | User, Supporter | [dist/init-project.skill](dist/init-project.skill) — xem §4 |
| `publish-to-git` | 5. Iterate, 6. Release | Commit và push source code lên GitLab hoặc GitHub an toàn: tạo repository, commit, push; chặn secret file như `.env` | User | [điền] |
| `minio-storage-integration` | 2. Scoping, 4. Prototype (khi có file upload) | Tích hợp S3-compatible object storage (MinIO, RustFS): upload, lưu metadata, resolve URL (proxy hoặc presigned URL), xoá file | User, Supporter | [điền] |
| `deploy-coolify` | 6. Release (Phase 5.2 Deploy) | Deploy lên Coolify (`deploy.fadoai.com`): chặn khi chưa có báo cáo `pre-release-check` hoặc tag `vX.Y`; đọc scaffold `init-project` (Dockerfile tự migrate, `/api/health`) để suy cấu hình; trình kế hoạch chờ user đồng ý; tạo deploy key cho repo GitLab riêng tư, PostgreSQL riêng (không Supabase), ứng dụng ghim đúng commit của tag; đặt env vars bản thật (SSO client bản thật, `SESSION_SECRET` mới, `ADMIN_EMAILS`, RustFS) qua script không lộ secret; theo dõi, smoke test trên domain thật, ghi `docs/releases/DEPLOYMENT.md`; triển khai lại và quay về bản trước. **Thay bản tổ chức dựa trên `init-web`** | **Chỉ user internal** | [dist/deploy-coolify.skill](dist/deploy-coolify.skill) — xem §4 |
| `skill-creator` | Khi sản phẩm là một Skill | Tạo mới, chỉnh sửa và evaluate skill | User build Skill | [điền] |
| `handle-requirements` | 1. Requirements & Proposal | Ứng xử với yêu cầu (thay `brd-analyst`): phỏng vấn hoặc phân tích yêu cầu thô, kiểm tra pháp lý ngay từ đầu (chỉ ngưng khi vi phạm pháp luật), vấn đề trước tính năng sau, danh sách `REQ-xx` có phương án và đánh giá khả thi năm khía cạnh từ hai phía, % làm được bằng vibecode, thống nhất cách hợp tác; chế độ bổ sung yêu cầu có phân tích tác động. Sinh `docs/PROPOSAL.md` Draft để Supporter thẩm định | User (Supporter cài), Supporter | [dist/handle-requirements.skill](dist/handle-requirements.skill) — xem §4 |
| `generate-docs` | 2. Agreement | PROPOSAL Verified → `docs/PROJECT_CHARTER.md` (9 mục), `docs/BRD.md` (7 phần: use case, FR, business rules, NFR, acceptance criteria Given – When – Then), `docs/TRACEABILITY.md` (ma trận sống); danh sách cần duyệt; chốt Approved / Baseline; cập nhật khi PROPOSAL có phiên bản mới | Supporter | [dist/generate-docs.skill](dist/generate-docs.skill) — xem §4 |
| `pre-release-check` | 6. Release (Phase 5.1 Pre-deploy) | Review code và check bảo mật trước khi phát hành: script kiểm tra tĩnh 15 mục (`.env` trong git, secret, `NEXT_PUBLIC_`, Supabase SDK, tệp trong database, migration, phân quyền ở server…), chạy lint/typecheck/test/build/audit, rà theo checklist công ty (Fado SSO, RustFS, Coolify), gọi `security-review` / `code-review` có sẵn khi có thay đổi đang chờ; kết luận Phát hành được / có điều kiện / chưa, ghi `docs/releases/PRE-RELEASE-*.md`. Chỉ đọc và báo cáo, không tự sửa hay deploy | User, Supporter | [dist/pre-release-check.skill](dist/pre-release-check.skill) — xem §4 |
| `design-docs` | 3. Design | Thay `brd-to-docs`: BRD Baseline + Charter → `SYSTEM_DESIGN.md` (một file: kiến trúc, thiết kế nghiệp vụ theo module, bảo mật và phân quyền, database (bắt buộc BCNF, ràng buộc toàn vẹn, transaction ACID), API, quy chuẩn, ma trận truy vết thiết kế, ADR; chỉ tách `DATABASE_DESIGN`, `API_DESIGN`, `SECURITY_DESIGN`, `decisions/` khi dự án rất lớn), `STYLE_DESIGN.md` (UI/UX theo loại hệ thống: ERP, CRM, fintech, game…), `BACKLOG.md` chia theo use case, `GUIDE.md`, `AGENT.md`; điền cột Design, Task của `TRACEABILITY.md`; danh sách điểm kỹ thuật cho Supporter rà; dừng hỏi lại nếu BRD còn Draft. Chạy **trước** `init-project` | Supporter | [dist/design-docs.skill](dist/design-docs.skill) — xem §4 |
| `generate-testcase` | 4. Implementation (test trước code), Verification | AC-first + TDD: từ AC Given–When–Then trong `BRD.md` và hợp đồng giao diện trong `SYSTEM_DESIGN.md` (không đọc code cài đặt) → lint AC, gửi câu hỏi một lần; chấm rủi ro I×L xếp tier; chọn kỹ thuật (giá trị biên, bảng quyết định, chuyển trạng thái, pairwise, property-based, error guessing, E2E, eval AI); ngân sách TC tối thiểu theo tier; ghi `docs/testing/test-matrix.yaml` và `TEST_REVIEW.md`, **dừng chờ duyệt** tier 1; sau duyệt sinh mã test Vitest / Playwright gắn `@AC-xxx`, chạy Red, khoá hash test (`test-lock.json`), có TC ẩn cho Verify; chế độ Verify đối chiếu AC, mutation score, phản hồi gọn cho Agent Dev; chạy tăng dần theo hash AC. Script Node làm phần máy làm được để tiết kiệm token | Supporter, User | [dist/generate-testcase.skill](dist/generate-testcase.skill) — xem §4 |

```
① Requirements → ② Agreement → ③ Design → ④ Implementation → ⑤ Release
   & Proposal
handle-          generate-docs  design-docs     init-project (nền)  pre-release-check
requirements     (CHARTER, BRD, (SYSTEM_DESIGN, vibecode theo UC    publish-to-git
(PROPOSAL)       TRACEABILITY)  STYLE_DESIGN,   publish-to-git      deploy-coolify
                                BACKLOG)        minio-storage-integration (nếu có tệp)
                                                generate-testcase (test trước code, Verify)
```

### 1.1 Skill Interaction — đầu vào, đầu ra

Các skill nối với nhau qua **file trong `docs/` của dự án**: đầu ra của skill trước là đầu vào của skill sau, và mỗi chỗ chuyển có một gate do người chốt. Skill nào cũng dừng và hỏi lại nếu đầu vào chưa qua gate (ví dụ `generate-docs` gặp PROPOSAL còn Draft).

```mermaid
flowchart LR
  classDef skill fill:#F1EFE8,stroke:#5F5E5A,color:#444441
  classDef doc fill:#FAEEDA,stroke:#854F0B,color:#633806
  classDef gate fill:#E1F5EE,stroke:#0F6E56,color:#085041
  classDef input fill:#EEEDFE,stroke:#534AB7,color:#3C3489

  RAW["Yêu cầu thô / phỏng vấn<br/>phiếu FDVC-T08, Excel, biểu mẫu"]:::input
  HR["handle-requirements"]:::skill
  PRO[/"PROPOSAL.md"/]:::doc
  G1{"TS thẩm định<br/>→ Verified"}:::gate
  GD["generate-docs"]:::skill
  AGR[/"PROJECT_CHARTER.md<br/>BRD.md<br/>TRACEABILITY.md"/]:::doc
  G2{"Phê duyệt<br/>→ Approved, Baseline"}:::gate
  DD["design-docs"]:::skill
  DES[/"SYSTEM_DESIGN · STYLE_DESIGN<br/>BACKLOG · GUIDE · AGENT<br/>+ RTM: Design, Task"/]:::doc
  G3{"TS rà kỹ thuật"}:::gate
  IP["init-project"]:::skill
  APP[/"Nền tảng code<br/>token STYLE_DESIGN · CLAUDE.md"/]:::doc
  GT["generate-testcase"]:::skill
  TST[/"test-matrix · tests/ · test-lock<br/>+ RTM: Test"/]:::doc
  G4{"Duyệt ma trận tier 1"}:::gate
  VC["vibecode theo UC<br/>(AGENT.md §7.1)"]:::skill
  UPD[/"Code · BACKLOG · CHANGELOG<br/>+ RTM: Code, Test, Status"/]:::doc
  PG["publish-to-git"]:::skill
  PRC["pre-release-check"]:::skill
  DC["deploy-coolify"]:::skill
  REL[/"releases/ · Production<br/>AS-BUILT"/]:::doc

  RAW --> HR --> PRO --> G1 --> GD --> AGR --> G2 --> DD --> DES --> G3 --> IP --> APP --> GT --> G4 --> TST --> VC --> UPD
  UPD -. "Verify: đối chiếu AC" .-> GT
  UPD --> PG
  UPD --> PRC --> DC --> REL
  VC -. "thay đổi lớn: REQ mới, PROPOSAL v1.x" .-> HR
  GD -. "chế độ cập nhật: BRD v1.x" .-> DD
```

| Skill | Ai chạy | Cần có trước (input) | Sinh ra / cập nhật (output) | Gate trước bước sau | Câu gọi mẫu |
|---|---|---|---|---|---|
| `handle-requirements` | User (Supporter cài) hoặc Supporter | Ý tưởng, yêu cầu thô (tin nhắn, email, ghi chú họp), phiếu FDVC-T08, file đang dùng | `docs/PROPOSAL.md` Draft; chế độ bổ sung: PROPOSAL v1.x | Supporter thẩm định → Verified | *"Dùng skill handle-requirements, phân tích giúp mình yêu cầu này: …"* |
| `generate-docs` | Supporter | `PROPOSAL.md` Verified (bổ sung: PROPOSAL mới + Charter, BRD, TRACEABILITY hiện có) | `PROJECT_CHARTER.md`, `BRD.md`, `TRACEABILITY.md`; danh sách cần duyệt | Sponsor, user, Supporter phê duyệt → Approved, Baseline | *"Proposal đã thẩm định, dùng skill generate-docs lập Charter và BRD."* |
| `design-docs` | Supporter | `BRD.md` Baseline, `PROJECT_CHARTER.md`, `TRACEABILITY.md` | SYSTEM_DESIGN, STYLE_DESIGN, BACKLOG theo use case, GUIDE, AGENT; cột Design, Task của RTM | Supporter duyệt SYSTEM_DESIGN, user duyệt STYLE_DESIGN | *"BRD duyệt rồi, dùng skill design-docs sinh tài liệu thiết kế."* |
| `init-project` | User hoặc Supporter | SYSTEM_DESIGN, STYLE_DESIGN, BACKLOG | Nền tảng code theo STYLE_DESIGN, `CLAUDE.md`; phiên bản thật ở SYSTEM_DESIGN §1.3; task M0 trong BACKLOG `done` | `pnpm build` đạt, đăng nhập được từng role | *"Dùng skill init-project dựng nền tảng dự án theo docs/."* |
| `generate-testcase` | Supporter (Pha 1, duyệt), User | `BRD.md` Baseline (AC), `SYSTEM_DESIGN.md` §3–§6; khi chạy lại: `docs/testing/test-matrix.yaml` | `docs/testing/` (ma trận, bảng duyệt, khoá, báo cáo), mã test trong `tests/`, cột Test, Kết quả của RTM | PO, Supporter duyệt ma trận tier 1; Red đạt trước khi Agent Dev code | *"Dùng skill generate-testcase sinh testcase cho UC-001."*, *"AC đạt chưa?"* |
| Vibecode (theo `AGENT.md`) | User | BACKLOG, BRD (UC, FR, AC), SYSTEM_DESIGN, STYLE_DESIGN | Code, test theo AC; BACKLOG, CHANGELOG, cột Code, Test, Status của RTM | Mọi AC của FR P0 trong release đạt | *"Làm UC-001"*, *"Tới đâu rồi?"*, *"Tiếp tục"* |
| `publish-to-git` | User | Thay đổi đã thử đạt | Commit, push; tag `vX.Y` khi phát hành | — | *"Lưu mốc chức năng gửi đơn."* |
| `pre-release-check` | User hoặc Supporter | Repo, tag dự kiến | `docs/releases/PRE-RELEASE-*.md` | Không còn lỗi mức Cao; UAT đạt | *"Dùng skill pre-release-check kiểm tra trước khi phát hành."* |
| `deploy-coolify` | User nội bộ, Supporter | Báo cáo pre-release đạt, tag `vX.Y` | Production, `docs/releases/DEPLOYMENT.md` | Supporter rà Production | *"Dùng skill deploy-coolify đưa bản v1.0 lên Production."* |

**Khi user muốn thêm yêu cầu giữa chừng:** thay đổi Nhỏ, Vừa làm thẳng trong phiên vibecode. Thay đổi Lớn đi lại vòng nét đứt: `handle-requirements` (chế độ bổ sung, REQ mới, phân tích tác động trên `TRACEABILITY.md`) → Supporter thẩm định → `generate-docs` (chế độ cập nhật, BRD v1.x) → `design-docs` (cập nhật SYSTEM_DESIGN, STYLE_DESIGN, BACKLOG) → vibecode tiếp.

> Tổ chức cũng có một skill tên `deploy-coolify` (hiện trong Claude là `anthropic-skills:deploy-coolify`), viết cho dự án `init-web` (Drizzle, `npm run db:migrate`) và không kiểm tra cổng `pre-release-check`. Dự án vibecode dùng bản trong bộ tài liệu này; khi cài cả hai, gọi rõ *"skill deploy-coolify của Fado Vibecode"* hoặc gỡ bản tổ chức khỏi máy user.
>
> `init-web` (skill của tổ chức) vẫn tồn tại nhưng **không dùng cho dự án vibecode**: nó dùng npm, `src/`, Drizzle, `middleware.ts`, mẫu TailAdmin, trong khi chuẩn hiện tại là pnpm, shadcn, Prisma 7, `proxy.ts` (Next.js 16) và `STYLE_DESIGN.md`. Nếu user gọi `init-web`, AI nên đề xuất `init-project`.

## 2. Business Document Skills (Optional)

| Skill | Capability |
|---|---|
| `docx`, `xlsx`, `pptx`, `pdf` | Tạo hoặc đọc tài liệu Word, Excel, PowerPoint, PDF: export báo cáo, đọc biểu mẫu user gửi, chuyển BRD thành file gửi đối tác |

## 3. Proposed Skills (Not Yet Available)

| Proposed skill | Workflow step | Capability | Status |
|---|---|---|---|
| `review-docs` | 2. Scoping (Phase 2 Review & Baseline) | Rà BRD: nhất quán, mục trống, `[Giả định]` chưa xác nhận, feature thiếu acceptance criteria | Proposed |
| `as-built-report` | 6. Release (Phase 5.2) | Sinh ma trận truy vết BRD ↔ sản phẩm thật, đề xuất re-baseline | Proposed |

## 4. Installing a Packaged Skill

Skill do bộ tài liệu này đóng gói nằm ở [dist/](dist/), mã nguồn để chỉnh sửa nằm ở thư mục cùng tên (ví dụ [handle-requirements/](handle-requirements/)). File `.skill` và `.zip` có cùng nội dung, chọn file mà AI tool của bạn nhận.

| AI tool | Cách cài |
|---|---|
| Claude app (web, desktop) | Mở phần quản lý Skills trong Settings, tải lên file `.skill` hoặc `.zip` |
| Claude Code — cho mọi project trên máy | Giải nén `.zip` vào `~/.claude/skills/` (kết quả: `~/.claude/skills/<tên-skill>/SKILL.md`) |
| Claude Code — chỉ một project | Giải nén vào `<project>/.claude/skills/` |

| Skill | Version | File | Gọi bằng câu như |
|---|---|---|---|
| `handle-requirements` | 2.0.2 | `dist/handle-requirements.skill`, `.zip` | *"Dùng skill handle-requirements lập đề xuất cho dự án quản lý nghỉ phép."* hoặc dán yêu cầu có sẵn kèm *"phân tích giúp mình"* |
| `generate-docs` | 1.0.2 | `dist/generate-docs.skill`, `.zip` | *"Proposal đã thẩm định, dùng skill generate-docs lập Charter và BRD trong fanaro-erp/docs/."* |
| `design-docs` | 3.1.0 | `dist/design-docs.skill`, `.zip` | *"BRD duyệt rồi, dùng skill design-docs sinh tài liệu thiết kế trong fanaro-erp/docs/."* |
| `init-project` | 1.4.0 | `dist/init-project.skill`, `.zip` | *"Dùng skill init-project dựng nền tảng dự án fanaro-erp theo docs/."* |
| `pre-release-check` | 1.1.0 | `dist/pre-release-check.skill`, `.zip` | *"Dùng skill pre-release-check kiểm tra fanaro-erp trước khi phát hành."* |
| `generate-testcase` | 1.0.0 | `dist/generate-testcase.skill`, `.zip` | *"Dùng skill generate-testcase sinh testcase cho chức năng chuyển tiền trong vi-noi-bo/docs/."* hoặc sau khi code xong: *"Đối chiếu AC giúp mình."* |
| `deploy-coolify` | 1.0.1 | `dist/deploy-coolify.skill`, `.zip` | *"Dùng skill deploy-coolify đưa fanaro-erp bản v1.0 lên Production, tên miền fanaro.fadoai.com."* |

Skill cũng tự kích hoạt khi user mô tả đúng nhu cầu. **`init-project` cần điền trước khi phân phối nội bộ:** secret của Fado SSO test client trong `references/fado-sso.md` §2 (để trống trong repo vì repo tài liệu có thể được chia sẻ ra ngoài).

**Đóng gói lại sau khi sửa:** nén thư mục skill (bỏ thư mục `evals/`) thành `dist/<tên-skill>.zip`, đường dẫn bên trong dạng `<tên-skill>/SKILL.md`; copy thành `dist/<tên-skill>.skill`. Tăng `metadata.version` trong `SKILL.md` mỗi lần phát hành. `design-docs/assets/templates/` là bản gốc của bộ template; `templates/project-docs/docs/` là bản sao đầy đủ, `init-project/assets/STYLE_DESIGN.md` và `init-project/references/style-presets.md` là bản sao của `STYLE_DESIGN.md` và `design-docs/references/style-presets.md`: khi sửa, sửa bản gốc, copy sang các bản sao rồi đóng gói lại. Thư mục `evals/` chứa test case, chạy được bằng `claude plugin eval .` từ thư mục skill.

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản phát hành đầu tiên |
| 1.1 | 2026-11-05 | Thuan | Đổi tên file, heading tiếng Anh, chuẩn hoá thuật ngữ chuyên ngành |
| 1.2 | 2026-11-06 | Thuan | Phát hành skill `brd-analyst` 1.0.0 (đóng gói tại `dist/`); thêm §4 hướng dẫn cài skill |
| 1.3 | 2026-11-06 | Thuan | Phát hành `init-project` 1.0.0 thay `init-web` cho dự án vibecode; cập nhật workflow diagram |
| 1.4 | 2026-11-06 | Thuan | Phát hành `brd-to-docs` 1.0.0 (thay đề xuất `init-docs`); `brd-analyst` 1.0.1 trỏ bàn giao sang `brd-to-docs` |
| 1.5 | 2026-11-09 | Thuan | Chuyển sang `skills/` (FDVC), đổi tên thành README; `init-project` 1.1.0 dựng ngay trong thư mục dự án (`create-next-app .`, `.env`); `brd-analyst` 1.0.2, `brd-to-docs` 1.0.1 cập nhật mã tài liệu, đường dẫn; đóng gói lại `dist/` |
| 1.6 | 2026-11-09 | Thuan | Phát hành `pre-release-check` 1.0.0 (Phase 5.1 Pre-deploy: review code + check bảo mật); thêm `review-docs`, `as-built-report` vào danh sách đề xuất |
| 1.7 | 2026-11-09 | Thuan | Phát hành `deploy-coolify` 1.0.0 trong bộ tài liệu (thay bản tổ chức dựa trên `init-web`): cổng pre-release + tag, script `coolify.mjs` không lộ secret, `DEPLOYMENT.md`, triển khai lại / quay về bản trước |
| 1.8 | 2026-11-09 | Thuan | `brd-analyst` 1.1.0: chấm % khả năng làm được (mức A–E từng hạng mục, `references/feasibility.md`), scope lớn / có user ngoài công ty vẫn lập BRD đầy đủ, thêm eval `external-portal-still-analyzed`; `brd-to-docs` 1.0.2 và `pre-release-check` 1.0.1 đọc feasibility dạng %; đóng gói lại `dist/` |
| 1.9 | 2026-11-10 | Thuan | `brd-analyst` 1.2.0 theo FDVC-S01 §V: Gate pháp lý là lý do duy nhất để ngưng; BRD mục 7.0 ghi MOV, SWOT, mức hữu dụng, thu hồi vốn (không tự đặt đơn giá); thêm eval `illegal-purpose-hard-stop`, `lawful-project-noncompliant-feature`; đóng gói lại `dist/` |
| 2.0 | 2026-11-11 | Thuan | `brd-analyst` 1.3.0: BRD theo chuẩn 7 phần FDVC-S03 (AS-IS, TO-BE, Gap Analysis; Use Case có luồng thay thế và ngoại lệ kèm trạng thái dữ liệu; Business Rules có Condition / Expected Behavior / Exception; NFR 7 nhóm; Acceptance Criteria Given – When – Then; ma trận truy vết), ID `FR-xxx`, `UC-xxx`, `BR-xxx`, `AC-xxx`; thêm grader cho eval `small-leave-request`. `brd-to-docs` 1.1.0: mapping theo số mục mới, giữ ID `AC-xxx` sang SPEC §6 và DESIGN §12, vẫn nhận BRD bản cũ (mapping §5); template dự án đổi ví dụ ID. `init-project` 1.1.1 trỏ số mục BRD mới; đóng gói lại `dist/` |
| 2.1 | 2026-11-11 | Thuan | `handle-requirements` 2.0.0 (thay `brd-analyst`, sinh PROPOSAL), `generate-docs` 1.0.0 (mới: Charter, BRD, TRACEABILITY), `design-docs` 2.0.0 (thay `brd-to-docs`, BACKLOG theo use case), `init-project` 1.2.0 (chỉ dựng nền); sơ đồ workflow 5 chặng; đóng gói lại `dist/`, bỏ gói `brd-analyst`, `brd-to-docs` |
| 2.2 | 2026-11-11 | Thuan | Thêm §1.1 Skill Interaction: sơ đồ Mermaid các skill nối nhau qua file trong `docs/`, bảng đầu vào, đầu ra, gate, câu gọi mẫu; vòng bổ sung yêu cầu |
| 2.3 | 2026-11-11 | Thuan | `design-docs` 3.0.0: bộ thiết kế mới `SYSTEM_DESIGN.md` (gộp SPEC, DESIGN, DECISIONS; 10 phần, tách DATABASE / API / SECURITY / ADR chỉ khi rất lớn) và `STYLE_DESIGN.md` (lõi + phần mở rộng theo loại hệ thống, thêm preset fintech, game); bỏ SPEC, DESIGN, DECISIONS, STYLE. `init-project` 1.3.0 áp dụng `STYLE_DESIGN.md`; `handle-requirements` 2.0.1, `generate-docs` 1.0.1, `pre-release-check` 1.0.2, `deploy-coolify` 1.0.1 trỏ sang tài liệu mới; đóng gói lại `dist/` |
| 2.4 | 2026-11-11 | Thuan | Bắt buộc chuẩn hóa và toàn vẹn dữ liệu: `design-docs` 3.1.0 thêm `references/database-design.md` (quy trình khoá ứng viên, phụ thuộc hàm, 1NF→BCNF; bốn loại ràng buộc toàn vẹn; khi nào cần transaction ACID và cách chống tranh chấp), SYSTEM_DESIGN §4.6 Normalization (BCNF), §4.7 Data Integrity, §4.8 Transactions & Concurrency, §4.9 Migration, gate tự rà và eval grader mới; AGENT v1.4 thêm quy tắc database. `init-project` 1.4.0: `supabase-prisma.md` §9 (ràng buộc CHECK/EXCLUDE qua SQL migration, `lib/transaction.ts` có thử lại, mẫu cập nhật có điều kiện, khoá dòng, `version`). `pre-release-check` 1.1.0: mục D8–D10 (BCNF, ràng buộc, transaction và tranh chấp); đóng gói lại `dist/` |
| 2.5 | 2026-11-12 | Thuan | Phát hành `generate-testcase` 1.0.0 theo quy trình Testing AC-first + TDD: AC lint, tier rủi ro I×L, ngân sách TC theo tier, kỹ thuật theo dạng AC, `docs/testing/test-matrix.yaml`, cổng duyệt tier 1, Red và khoá hash test, TC ẩn, Verify bằng `trace.mjs` (trạng thái AC, mutation); 4 script Node không cần cài gói, 3 eval; thêm vào sơ đồ workflow và bảng Skill Interaction |
