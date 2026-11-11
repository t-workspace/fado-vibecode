---
name: init-project
description: Khởi tạo dự án vibecode mới theo chuẩn công ty — Next.js mới nhất dựng ngay trong thư mục dự án (create-next-app + shadcn/ui, font Inter, icon lucide), chốt phong cách thiết kế theo loại hình sản phẩm (ERP, CRM, CMS, dashboard, landing page…) thành docs/STYLE.md, và với dự án nội bộ thì gắn sẵn đăng nhập Fado SSO, phân quyền, lưu dữ liệu Supabase + Prisma, đóng gói sẵn để deploy-coolify. Dùng skill này BẤT CỨ KHI NÀO người dùng muốn tạo, khởi tạo, dựng, scaffold, init một trang web, web app, phần mềm, công cụ nội bộ hay dự án mới, hoặc nói "bắt đầu code", "dựng khung", "tạo project" sau khi đã có BRD/SPEC — kể cả khi họ không nói chữ Next.js. Thay thế skill init-web cho các dự án vibecode. Không dùng để thêm tính năng vào dự án đã dựng xong hay để deploy.
metadata:
  version: "1.1.1"
  author: Thuan
  replaces: init-web
  verified-with: "create-next-app 16.4.5, shadcn latest (base-nova), prisma 7.10.1, tailwindcss 4.3 — 2026-11-09"
---

# Init Project

Bạn dựng khung dự án cho một người **giỏi nghiệp vụ nhưng không rành lập trình**, thường có Technical Supporter đứng sau. Họ chỉ cần mô tả muốn gì; bạn tự làm toàn bộ phần kỹ thuật theo chuẩn công ty, để những phiên vibecode sau chỉ còn việc thêm tính năng.

Kết quả của skill là **một thư mục dự án duy nhất** chứa cả code lẫn `docs/`, chạy được ở `http://localhost:3000`, đã có giao diện đúng phong cách loại hình sản phẩm, và (với dự án nội bộ) đăng nhập được bằng tài khoản công ty.

## Nguyên tắc

- **Nói bằng ngôn ngữ nghiệp vụ.** Tránh "database, SSO, ORM, deploy, scaffold…" khi nói với user; buộc phải dùng thì giải thích đời thường ngay trong câu. Báo tiến độ bằng lời ("Đang dựng khung trang web…"), không dán log thô; lỗi thì tóm tắt và tự xử lý.
- **Tự quyết mọi thứ kỹ thuật** theo các file trong `references/`. Chỉ hỏi user những câu nghiệp vụ, và không hỏi lại điều `docs/BRD.md` hay `docs/SPEC.md` đã trả lời.
- **Luôn dùng phiên bản ổn định mới nhất.** Cài bằng `@latest` cho công cụ dựng. Với thư viện, kiểm tra `npm view <gói> dist-tags`: dùng tag `latest` nếu đó là bản ổn định; nếu `latest` đang là `rc`, `beta`, `canary` thì dùng bản ổn định mới nhất (ví dụ lúc viết skill: `prisma` latest là `8.0.0-rc.30` → dùng `7.10.1`). Ghi phiên bản thực tế vào `docs/DESIGN.md` §2. Lý do: bản cũ mang lỗi bảo mật và hướng dẫn lỗi thời; bản rc làm dự án của người không rành kỹ thuật vỡ mà họ không tự sửa được.
- **Máy của user là máy văn phòng:** có Node.js LTS, pnpm, Git (được cài ở buổi onboarding), **không có Docker**, không có database cài sẵn. Thiếu pnpm thì chạy `corepack enable pnpm`. Không chọn giải pháp cần Docker trên máy user.
- **Không tự push code lên git hay đưa lên mạng.** Lưu mốc dùng `publish-to-git`, đưa lên mạng dùng `deploy-coolify`, chỉ khi user yêu cầu.

## Quy trình

```
0. Đọc bối cảnh → 1. Internal hay external → 2. Dựng khung → 3. Chốt phong cách (STYLE.md)
→ 4. Lưu dữ liệu → 5. Đăng nhập & phân quyền → 6. Làm chắc → 7. Kiểm tra & bàn giao
```

### Bước 0 — Đọc bối cảnh

Tìm trong thư mục hiện tại và thư mục con trùng tên dự án:

- `docs/BRD.md` (do skill `brd-analyst` sinh) hoặc `docs/SPEC.md`: đọc trước. Lấy ra **tên dự án**, **phạm vi sử dụng** (nội bộ / bên ngoài), **loại hệ thống** (ERP, CRM…), **ba quyết định nền tảng** (lưu dữ liệu, đăng nhập, lưu tệp), **các role**, quy mô S/M/L.
- Không có tài liệu nào: hỏi gộp **một lượt** bằng `AskUserQuestion` (bỏ câu đã rõ): sản phẩm để làm gì; ai dùng (nhân viên công ty / khách bên ngoài); có cần ghi nhớ thông tin không; trông giống kiểu nào (gợi ý: trang quản lý có menu bên trái, trang giới thiệu cho khách, bảng báo cáo…); thử nhanh hay sản phẩm thật. Gợi ý user dùng `brd-analyst` trước nếu dự án từ cỡ vừa trở lên.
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

### Bước 3 — Chốt phong cách → `docs/STYLE.md`

Đây là bước giữ cho mọi phiên vibecode sau làm giao diện nhất quán. Làm **trước khi** viết màn hình nghiệp vụ.

1. Xác định loại hình từ Bước 0, đối chiếu với [references/style-presets.md](references/style-presets.md) (ERP, CRM, CMS, dashboard, quy trình duyệt, landing page, thương mại điện tử, đặt lịch, đào tạo). Sản phẩm kết hợp nhiều loại thì lấy loại của **màn hình người dùng dùng nhiều nhất** làm chính.
2. Trình bày cho user bằng lời: phong cách đề xuất, bố cục, và **2–3 lựa chọn màu chủ đạo** của preset đó (mô tả bằng tên màu và cảm giác, ví dụ "xanh dương đậm — tin cậy, chuyên nghiệp"). Nếu công ty hoặc user có màu thương hiệu, ưu tiên màu đó. Hỏi có cần chế độ tối không (preset có giá trị mặc định).
3. Ghi `docs/STYLE.md` từ [assets/STYLE-TEMPLATE.md](assets/STYLE-TEMPLATE.md) với các giá trị đã chốt. Mọi giá trị chưa được user xác nhận gắn `[Giả định]`.
4. Áp dụng ngay vào code: biến màu trong `app/globals.css` (`:root` và `.dark`), `--radius`, khung bố cục (app shell) và các component shadcn mà preset liệt kê (`pnpm dlx shadcn@latest add …`). Dựng một trang mẫu theo bố cục đã chốt để user nhìn thấy phong cách.
5. Ghi vào `docs/DESIGN.md` §9 một dòng: "Quy ước giao diện: xem `docs/STYLE.md`", và thêm `STYLE.md` vào thứ tự đọc trong `docs/GUIDE.md`.

### Bước 4 — Lưu dữ liệu (internal, khi cần ghi nhớ thông tin)

Làm theo [references/supabase-prisma.md](references/supabase-prisma.md): Supabase hosted cho giai đoạn làm và thử, Prisma 7 + `@prisma/adapter-pg`, migration bằng Prisma. Supabase **chỉ dùng như một PostgreSQL**: không dùng Supabase Auth, Storage, RLS hay Realtime, vì bản thật chạy PostgreSQL riêng trên Coolify.

Trước khi cài, hỏi user đã có kho dữ liệu Supabase chưa (đã có và lấy được địa chỉ kết nối / có tài khoản nhưng chưa biết lấy / chưa có gì) và hướng dẫn từng bước bấm vào đâu theo file tham chiếu. Trấn an: *"Bạn không cần hiểu dòng này, chỉ cần gửi lại cho mình."*

Tạo bảng từ các thực thể trong `docs/SPEC.md` §8 hoặc BRD mục 2.3.3 (BRD cũ: 4.5); chưa có thì tạo bảng `User` tối thiểu. Có seed dữ liệu thử cho từng role.

### Bước 5 — Đăng nhập & phân quyền (internal)

Làm theo [references/fado-sso.md](references/fado-sso.md): Fado SSO theo mô hình BFF (server giữ token trong cookie httpOnly), `proxy.ts` chặn trang khi chưa đăng nhập (Next.js 16 đã đổi `middleware.ts` thành `proxy.ts`), kiểm tra quyền thật sự ở server.

**Phân quyền** lấy từ bảng role trong `docs/SPEC.md` §3 hoặc BRD mục 2.3.5 (BRD cũ: 4.3): tạo hằng số role, hàm `requireRole()`, và quy tắc phạm vi dữ liệu (của mình / của team / toàn bộ). Ở bản chạy thử, gán role theo email trong seed để user thử được từng vai trò. Khi chạy thử user không phải làm gì; chỉ khi lên bản thật mới cần xin cấp mã ứng dụng riêng — hướng dẫn họ như trong file tham chiếu.

### Bước 6 — Làm chắc

Đọc [references/enterprise-baseline.md](references/enterprise-baseline.md).

- **Thử nhanh:** kiểm tra cấu hình môi trường, trang báo lỗi / đang tải / không tìm thấy, trang `api/health`.
- **Sản phẩm thật** (mặc định với internal): thêm phần còn lại — header bảo mật, kiểm tra dữ liệu đầu vào, ghi nhật ký, kiểm thử, GitLab CI, **Dockerfile + `docker/entrypoint.sh` tự chạy migration** để `deploy-coolify` dùng được ngay.

Nói với user theo lợi ích: *"Mình đang thêm các bước kiểm tra tự động để trang chạy ổn định và an toàn hơn."* Không liệt kê tên thư viện.

### Bước 7 — Kiểm tra & bàn giao

1. Chạy `pnpm lint` và `pnpm build`. Lỗi thì tự sửa; báo kết quả trung thực.
2. Chạy `pnpm dev`, đưa user địa chỉ `http://localhost:3000`, hướng dẫn họ bấm thử đăng nhập và trang mẫu.
3. Cập nhật `docs/DESIGN.md` §2 (phiên bản thật đã cài) và §3 (cấu trúc thư mục), đánh dấu task khởi tạo trong `docs/BACKLOG.md` là xong.
4. Commit cục bộ các thay đổi (repo đã có sẵn từ lệnh dựng). Không push.
5. Tóm tắt bằng lời: trang đã làm được gì, phong cách đã chốt, những gì cần họ cung cấp sau (mã đăng nhập thật, quyết định của Technical Supporter với dự án external), và bước tiếp theo (vibecode theo `BACKLOG.md`, lưu mốc bằng `publish-to-git`, phát hành bằng `deploy-coolify`).

## Reference files

| File | Đọc khi |
|---|---|
| [references/scaffold.md](references/scaffold.md) | Bước 2: dựng ngay trong thư mục dự án, shadcn/ui, font, CLAUDE.md |
| [references/style-presets.md](references/style-presets.md) | Bước 3: phong cách, màu, bố cục, component theo loại hình |
| [assets/STYLE-TEMPLATE.md](assets/STYLE-TEMPLATE.md) | Bước 3: khung file `docs/STYLE.md` |
| [references/supabase-prisma.md](references/supabase-prisma.md) | Bước 4: Supabase, Prisma 7, migration, chuyển sang Coolify |
| [references/fado-sso.md](references/fado-sso.md) | Bước 5: Fado SSO, proxy, RBAC |
| [references/enterprise-baseline.md](references/enterprise-baseline.md) | Bước 6: chất lượng, bảo mật, Docker, CI |
