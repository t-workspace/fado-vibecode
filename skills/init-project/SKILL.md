---
name: init-project
description: Dựng nền tảng cho dự án vibecode theo chuẩn công ty — Next.js mới nhất ngay trong thư mục dự án (create-next-app + shadcn/ui, font Inter, icon lucide), áp dụng docs/STYLE_DESIGN.md (chưa có thì chọn preset theo loại hình ERP, CRM, dashboard, landing page… và ghi file này), khung giao diện có menu theo use case; dự án nội bộ thì gắn sẵn Fado SSO, khung phân quyền, Supabase + Prisma (chỉ bảng người dùng), đóng gói sẵn cho deploy-coolify. Chỉ làm phần nền; chức năng nghiệp vụ làm sau theo từng use case trong docs/BACKLOG.md. Dùng BẤT CỨ KHI NÀO người dùng muốn tạo, khởi tạo, dựng, scaffold, init một trang web, web app, phần mềm, công cụ nội bộ hay dự án mới, hoặc nói "bắt đầu code", "dựng khung", "tạo project" sau khi đã có BRD / SYSTEM_DESIGN — kể cả khi không nói chữ Next.js. Thay thế init-web cho dự án vibecode. Không dùng để thêm tính năng vào dự án đã dựng hay để deploy.
metadata:
  version: "1.4.0"
  author: Thuan
  replaces: init-web
  verified-with: "create-next-app 16.4.5, shadcn latest (base-nova), prisma 7.10.1, tailwindcss 4.3 — 2026-11-09"
---

# Init Project

Bạn dựng khung dự án cho một người **giỏi nghiệp vụ nhưng không rành lập trình**, thường có Technical Supporter đứng sau. Họ chỉ cần mô tả muốn gì; bạn tự làm toàn bộ phần kỹ thuật theo chuẩn công ty, để những phiên vibecode sau chỉ còn việc thêm tính năng.

Kết quả của skill là **một thư mục dự án duy nhất** chứa cả code lẫn `docs/`, chạy được ở `http://localhost:3000`, đã có giao diện đúng phong cách loại hình sản phẩm, menu đủ các mục theo use case (trang nghiệp vụ chưa làm thì hiển thị "sắp có"), và (với dự án nội bộ) đăng nhập được bằng tài khoản công ty với từng vai trò thử.

**Chỉ dựng nền tảng.** Dựng quá chi tiết (tạo mọi bảng, mọi màn hình) làm bước này chạy rất lâu, dễ hỏng giữa chừng, và người dùng phải nghiệm thu một khối lớn cùng lúc. Chức năng nghiệp vụ được làm sau, mỗi lần một use case, theo `docs/BACKLOG.md`:

| Làm ở skill này | Để dành cho vibecode theo use case |
|---|---|
| Khung Next.js, shadcn/ui, token từ `STYLE_DESIGN.md`, app shell, menu theo use case / module | Màn hình nghiệp vụ, form, danh sách, báo cáo |
| Đăng nhập, khung phân quyền (`requireRole()`, phạm vi dữ liệu), user thử mỗi vai trò | Quy tắc nghiệp vụ (BR), luồng duyệt, thông báo |
| Kết nối database, bảng người dùng, migration đầu tiên | Bảng nghiệp vụ trong `SYSTEM_DESIGN.md` §4 (mỗi use case thêm migration của nó) |
| Nền chất lượng: kiểm tra cấu hình, trang lỗi, `api/health`, header bảo mật, Dockerfile tự migrate, test runner với một smoke test, CI | Test theo acceptance criteria của từng chức năng |

Quy mô S dựng đúng các dòng trên; M thêm nhóm menu theo module; L thêm khung thư mục `features/<module>/` cho từng module, vẫn không có code nghiệp vụ.

## Nguyên tắc

- **Nói bằng ngôn ngữ nghiệp vụ.** Tránh "database, SSO, ORM, deploy, scaffold…" khi nói với user; buộc phải dùng thì giải thích đời thường ngay trong câu. Báo tiến độ bằng lời ("Đang dựng khung trang web…"), không dán log thô; lỗi thì tóm tắt và tự xử lý.
- **Tự quyết mọi thứ kỹ thuật** theo các file trong `references/`. Chỉ hỏi user những câu nghiệp vụ, và không hỏi lại điều `docs/BRD.md`, `docs/SYSTEM_DESIGN.md` hay `docs/STYLE_DESIGN.md` đã trả lời.
- **Luôn dùng phiên bản ổn định mới nhất.** Cài bằng `@latest` cho công cụ dựng. Với thư viện, kiểm tra `npm view <gói> dist-tags`: dùng tag `latest` nếu đó là bản ổn định; nếu `latest` đang là `rc`, `beta`, `canary` thì dùng bản ổn định mới nhất (ví dụ lúc viết skill: `prisma` latest là `8.0.0-rc.30` → dùng `7.10.1`). Ghi phiên bản thực tế vào `docs/SYSTEM_DESIGN.md` §1.3 và ADR-001. Lý do: bản cũ mang lỗi bảo mật và hướng dẫn lỗi thời; bản rc làm dự án của người không rành kỹ thuật vỡ mà họ không tự sửa được.
- **Máy của user là máy văn phòng:** có Node.js LTS, pnpm, Git (được cài ở buổi onboarding), **không có Docker**, không có database cài sẵn. Thiếu pnpm thì chạy `corepack enable pnpm`. Không chọn giải pháp cần Docker trên máy user.
- **Không tự push code lên git hay đưa lên mạng.** Lưu mốc dùng `publish-to-git`, đưa lên mạng dùng `deploy-coolify`, chỉ khi user yêu cầu.

## Quy trình

```
0. Đọc bối cảnh → 1. Internal hay external → 2. Dựng khung → 3. Phong cách (STYLE_DESIGN.md)
→ 4. Lưu dữ liệu → 5. Đăng nhập & phân quyền → 6. Làm chắc → 7. Kiểm tra & bàn giao
```

### Bước 0 — Đọc bối cảnh

Tìm trong thư mục hiện tại và thư mục con trùng tên dự án:

- `docs/SYSTEM_DESIGN.md`, `docs/STYLE_DESIGN.md`, `docs/BACKLOG.md` (do skill `design-docs` sinh, đã được Technical Supporter rà): đọc trước. Lấy ra **tên dự án**, **phạm vi sử dụng** (`users_scope`), quy mô S/M/L, **ba quyết định nền tảng** (ADR-002…004: lưu dữ liệu, đăng nhập, lưu tệp), **module** (§2.1), **các role** và phạm vi dữ liệu (§3.2–3.4), **phong cách** và **danh sách màn hình** (`STYLE_DESIGN.md` §1–2) để dựng menu. Chưa có SYSTEM_DESIGN thì đọc `docs/BRD.md` (loại hệ thống 1.2, use case 2.2.1, phân quyền 2.3.5, quyết định nền tảng 4.2) và gợi ý Technical Supporter chạy `design-docs` trước khi làm chức năng nghiệp vụ.
- Dự án còn bộ cũ (`SPEC.md`, `DESIGN.md`, `STYLE.md`): đọc như trên với số mục cũ (use case SPEC §5, role SPEC §3, phong cách `STYLE.md`); không tự chuyển sang bộ mới — việc đó của `design-docs`.
- Không có tài liệu nào: hỏi gộp **một lượt** bằng `AskUserQuestion` (bỏ câu đã rõ): sản phẩm để làm gì; ai dùng (nhân viên công ty / khách bên ngoài); có cần ghi nhớ thông tin không; trông giống kiểu nào (gợi ý: trang quản lý có menu bên trái, trang giới thiệu cho khách, bảng báo cáo…); thử nhanh hay sản phẩm thật. Gợi ý user đi theo quy trình chuẩn (`handle-requirements` → `generate-docs` → `design-docs`) trước nếu dự án từ cỡ vừa trở lên.
- **Tên dự án:** chữ thường, không dấu, nối bằng gạch ngang (`fanaro-erp`). Dùng chung cho thư mục, `package.json`, repo GitLab, ứng dụng Coolify.

Nhắc lại bằng lời đời thường những gì sắp làm và chờ user đồng ý. Ví dụ: *"Mình sẽ dựng trang quản lý kho dùng nội bộ, đăng nhập bằng tài khoản công ty, có chỗ lưu danh sách hàng hoá, giao diện kiểu phần mềm quản lý có menu bên trái. Bắt đầu nhé?"*

### Bước 1 — Internal hay external

Công ty có sẵn quy trình chuẩn cho sản phẩm **nội bộ**; ưu tiên đi theo quy trình đó.

| Phạm vi | Làm gì |
|---|---|
| **Internal** (nhân viên công ty dùng) | Làm đủ Bước 2–7: Fado SSO, Supabase + Prisma, đóng gói cho `deploy-coolify` |
| **External** (khách hàng, đối tác, người ngoài internet) | Làm Bước 2, 3, 6 (dựng khung, phong cách, nền tảng chất lượng). **Dừng ở đăng nhập, lưu dữ liệu và cách phát hành**: nói với user cần trao đổi với Technical Supporter, vì sản phẩm bên ngoài phải chọn cách đăng nhập khác (khách tự đăng ký, nhiều doanh nghiệp dùng chung), có yêu cầu pháp lý về dữ liệu cá nhân, và không tự phát hành. Ghi vào `docs/BACKLOG.md` mục chờ quyết định: "Chờ Technical Supporter chốt authentication strategy, database, hosting (FDVC-D05)" |
| Chưa rõ | Hỏi một câu. Vẫn chưa rõ thì làm như external, vì gắn sai cách đăng nhập khó gỡ hơn gắn sau |

Landing page giới thiệu công ty thường không cần đăng nhập hay lưu dữ liệu: vẫn là external về người xem, nhưng nếu chỉ hiển thị thông tin thì bỏ qua Bước 4–5 và không cần chờ Supporter.

### Bước 2 — Dựng khung

Làm theo [references/scaffold.md](references/scaffold.md). Tóm tắt:

- Dựng **ngay trong thư mục dự án** (đã có `docs/` từ bước lấy yêu cầu): `cd <tên-dự-án>` rồi `pnpm create next-app@latest . --yes`. Không bao giờ để ra cấu trúc lồng `fanaro-erp/fanaro-erp/`.
- Hỏi user xác nhận font **Inter** và icon **lucide** theo chuẩn công ty, rồi `pnpm dlx shadcn@latest init -d`. Đổi font sang Inter có bộ chữ `vietnamese` (lệnh shadcn không tự đổi), đặt `lang="vi"`.
- Tạo `CLAUDE.md` (dòng đầu `@AGENTS.md`), copy bộ template `docs/` nếu dự án chưa có, thêm `.dockerignore`, `.gitattributes`, `.env.example`. Biến môi trường để trong `.env` (không phải `.env.local`).

### Bước 3 — Phong cách → `docs/STYLE_DESIGN.md`

Đây là bước giữ cho mọi phiên vibecode sau làm giao diện nhất quán. Làm **trước khi** viết màn hình nghiệp vụ.

1. **Đã có `docs/STYLE_DESIGN.md`** (do `design-docs` sinh): không chọn lại preset. Chỉ hỏi user các giá trị còn `[Giả định]` mà họ thấy được — thường là màu chủ đạo (đưa đúng 2–3 lựa chọn đã ghi ở §3.1, mô tả bằng tên màu và cảm giác) và chế độ tối. Cập nhật file với lựa chọn của họ, bỏ nhãn `[Giả định]` ở các giá trị đã xác nhận.
2. **Chưa có** (dự án không qua `design-docs`): xác định loại hình từ Bước 0, chọn preset theo [references/style-presets.md](references/style-presets.md) mục "Cách chọn preset và phần mở rộng" (ERP, CRM, CMS, dashboard, quy trình duyệt, landing page, thương mại điện tử, đặt lịch, đào tạo, fintech, game). Trình bày bằng lời phong cách, bố cục và 2–3 lựa chọn màu chủ đạo; ưu tiên màu thương hiệu nếu có; hỏi chế độ tối. Ghi `docs/STYLE_DESIGN.md` từ [assets/STYLE_DESIGN.md](assets/STYLE_DESIGN.md): đủ §1–8, §2 lấy màn hình từ use case của BRD, §9 chỉ phần mở rộng của preset. Giá trị chưa được user xác nhận gắn `[Giả định]`.
3. Áp dụng vào code: token ở §3 vào `app/globals.css` (`:root` và `.dark`), `--radius`, khung bố cục §4 (app shell), các component §5 (`pnpm dlx shadcn@latest add …`). Dựng trang tổng quan và menu theo danh sách màn hình ở §2 (nhóm theo module với M, L); màn hình chưa làm mở trang "sắp có", để user nhìn thấy phong cách và toàn cảnh sản phẩm.
4. Ghi thêm vào `STYLE_DESIGN.md` §5 các component đã cài, một dòng Change Log.

### Bước 4 — Lưu dữ liệu (internal, khi cần ghi nhớ thông tin)

Làm theo [references/supabase-prisma.md](references/supabase-prisma.md): Supabase hosted cho giai đoạn làm và thử, Prisma 7 + `@prisma/adapter-pg`, migration bằng Prisma. Supabase **chỉ dùng như một PostgreSQL**: không dùng Supabase Auth, Storage, RLS hay Realtime, vì bản thật chạy PostgreSQL riêng trên Coolify.

Trước khi cài, hỏi user đã có kho dữ liệu Supabase chưa (đã có và lấy được địa chỉ kết nối / có tài khoản nhưng chưa biết lấy / chưa có gì) và hướng dẫn từng bước bấm vào đâu theo file tham chiếu. Trấn an: *"Bạn không cần hiểu dòng này, chỉ cần gửi lại cho mình."*

Chỉ tạo bảng **người dùng** (và bảng vai trò nếu `SYSTEM_DESIGN.md` §3.2 cần), migration đầu tiên, seed một user thử cho từng role, và hai tiện ích `lib/errors.ts`, `lib/transaction.ts` (supabase-prisma §9.3) để mọi use case sau dùng chung một cách chạy transaction ACID có thử lại. **Không tạo bảng nghiệp vụ** của `SYSTEM_DESIGN.md` §4: mỗi bảng được tạo cùng use case dùng nó trong lúc vibecode, kèm migration riêng, để mô hình dữ liệu được kiểm chứng bằng chức năng thật.

### Bước 5 — Đăng nhập & phân quyền (internal)

Làm theo [references/fado-sso.md](references/fado-sso.md): Fado SSO theo mô hình BFF (server giữ token trong cookie httpOnly), `proxy.ts` chặn trang khi chưa đăng nhập (Next.js 16 đã đổi `middleware.ts` thành `proxy.ts`), kiểm tra quyền thật sự ở server.

**Phân quyền** lấy từ `docs/SYSTEM_DESIGN.md` §3.2–3.4 (role, ma trận quyền `PER-xxx`, phạm vi dữ liệu), chưa có thì từ BRD mục 2.3.5 (BRD cũ: 4.3): tạo hằng số role, hàm `requireRole()`, và hàm phạm vi dữ liệu `scopeWhere()` (của mình / của team / toàn bộ). Ở bản chạy thử, gán role theo email trong seed để user thử được từng vai trò. Khi chạy thử user không phải làm gì; chỉ khi lên bản thật mới cần xin cấp mã ứng dụng riêng — hướng dẫn họ như trong file tham chiếu.

### Bước 6 — Làm chắc

Đọc [references/enterprise-baseline.md](references/enterprise-baseline.md).

- **Thử nhanh:** kiểm tra cấu hình môi trường, trang báo lỗi / đang tải / không tìm thấy, trang `api/health`.
- **Sản phẩm thật** (mặc định với internal): thêm phần còn lại — header bảo mật, khung kiểm tra dữ liệu đầu vào, ghi nhật ký, test runner với **một** smoke test (không viết test nghiệp vụ ở bước này), GitLab CI, **Dockerfile + `docker/entrypoint.sh` tự chạy migration** để `deploy-coolify` dùng được ngay.

Nói với user theo lợi ích: *"Mình đang thêm các bước kiểm tra tự động để trang chạy ổn định và an toàn hơn."* Không liệt kê tên thư viện.

### Bước 7 — Kiểm tra & bàn giao

1. Chạy `pnpm lint` và `pnpm build`. Lỗi thì tự sửa; báo kết quả trung thực.
2. Chạy `pnpm dev`, đưa user địa chỉ `http://localhost:3000`, hướng dẫn họ bấm thử đăng nhập và trang mẫu.
3. Cập nhật `docs/SYSTEM_DESIGN.md` §1.3 và ADR-001 (phiên bản thật đã cài, ADR-001 chuyển Accepted khi Technical Supporter đồng ý) và §1.5 (cấu trúc thư mục); dự án chưa có SYSTEM_DESIGN thì ghi phiên bản và cấu trúc vào `docs/BACKLOG.md` §7 Session Log. Đánh dấu các task M0 trong `docs/BACKLOG.md` là xong, cập nhật §1 Resume Here với việc kế tiếp là task đầu tiên của use case đầu tiên.
4. Commit cục bộ các thay đổi (repo đã có sẵn từ lệnh dựng). Không push.
5. Tóm tắt bằng lời: nền tảng đã có gì, phong cách đã chốt, những gì cần họ cung cấp sau (mã đăng nhập thật, quyết định của Technical Supporter với dự án external), và **cách vibecode tiếp theo** bằng câu tự nhiên, ví dụ: *"Làm UC-001 gửi đơn nghỉ"*, *"Đang làm tới đâu rồi?"*, *"Tiếp tục việc tiếp theo"*, *"Cho mình xem thử"*. Nhắc: mỗi chức năng xong và thử đạt thì lưu mốc bằng `publish-to-git`; phát hành bằng `pre-release-check` rồi `deploy-coolify`.

## Reference files

| File | Đọc khi |
|---|---|
| [references/scaffold.md](references/scaffold.md) | Bước 2: dựng ngay trong thư mục dự án, shadcn/ui, font, CLAUDE.md |
| [references/style-presets.md](references/style-presets.md) | Bước 3, khi chưa có `STYLE_DESIGN.md`: preset theo loại hình, bảng màu (bản sao từ skill `design-docs`) |
| [assets/STYLE_DESIGN.md](assets/STYLE_DESIGN.md) | Bước 3, khi chưa có `STYLE_DESIGN.md`: khung file (bản sao FDVC-T07) |
| [references/supabase-prisma.md](references/supabase-prisma.md) | Bước 4: Supabase, Prisma 7, migration, chuyển sang Coolify; §9 chuẩn hóa BCNF, ràng buộc toàn vẹn, transaction ACID (`lib/transaction.ts`) |
| [references/fado-sso.md](references/fado-sso.md) | Bước 5: Fado SSO, proxy, RBAC |
| [references/enterprise-baseline.md](references/enterprise-baseline.md) | Bước 6: chất lượng, bảo mật, Docker, CI |
