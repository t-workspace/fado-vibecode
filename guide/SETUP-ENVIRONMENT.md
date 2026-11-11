---
title: Project Folder & Environment Setup
doc_id: FDVC-G02
audience: User vibecode — làm một lần trước dự án đầu tiên
author: Thuan
version: 1.3
created: 2026-11-09
updated: 2026-11-11
status: Draft
language: vi
related: [FDVC-G01 HUONG-DAN-VIBECODING, FDVC-G03 PROJECT-INIT, FDVC-K01 Skill Catalog]
---

# PROJECT FOLDER & ENVIRONMENT SETUP

> **Làm xong tài liệu này, bạn sẽ có:** một thư mục dự án đúng chuẩn để lưu BRD và mã nguồn, máy tính đã cài đủ công cụ, và các tài khoản cần thiết.
>
> **Thời gian:** khoảng 45–60 phút, chỉ làm một lần. Từ dự án thứ hai, bạn chỉ cần làm lại mục 1.

**Danh sách cần có**

| # | Hạng mục | Dùng để | Kiểm tra bằng |
|---|---|---|---|
| 1 | Thư mục dự án | Chứa BRD, tài liệu và mã nguồn | Mở thấy thư mục `docs/` |
| 2 | Email công ty / email đã tích hợp Fado SSO | Đăng ký mọi tài khoản bên dưới, đăng nhập ứng dụng nội bộ | Đăng nhập Fado SSO được |
| 3 | Git | Lưu lịch sử thay đổi của mã nguồn | `git --version` |
| 4 | Node.js + pnpm | Chạy và cài thư viện cho dự án web | `node -v`, `pnpm -v` |
| 5 | Claude Code | AI làm việc trực tiếp trong thư mục dự án, dùng skill | `claude --version` |
| 6 | Tài khoản GitLab | Lưu mã nguồn của công ty trên mạng | Đăng nhập được GitLab công ty |
| 7 | Tài khoản Supabase | Kho dữ liệu cho giai đoạn làm và chạy thử | Đăng nhập được supabase.com |

> **Cách gõ lệnh:** trên Windows mở **PowerShell** (bấm phím Windows, gõ "PowerShell", Enter). Trên macOS mở **Terminal**. Gõ hoặc dán từng lệnh rồi bấm Enter. Sau khi cài xong một phần mềm, **đóng và mở lại** cửa sổ lệnh trước khi kiểm tra.

---

## 1. Project Folder

### 1.1 Vì sao tạo thư mục trước tiên

Thư mục dự án là **việc đầu tiên**, làm trước cả khi viết BRD:

- Skill `handle-requirements` lưu bản đề xuất vào `docs/PROPOSAL.md` **ngay trong thư mục bạn đang mở**; các tài liệu sau (Charter, BRD, thiết kế hệ thống…) cũng nằm trong `docs/` này.
- Sau đó mã nguồn được tạo **ngay trong chính thư mục này**, cạnh `docs/`.
- **Một thư mục = một dự án = một kho GitLab = một ứng dụng trên Coolify.** Tên thư mục cũng là tên dự án ở mọi nơi.

### 1.2 Đặt tên

| Quy tắc | Đúng | Sai |
|---|---|---|
| Chữ thường, không dấu | `fanaro-erp` | `Fanaro ERP`, `quản-lý-kho` |
| Nối các từ bằng gạch ngang `-` | `nghi-phep` | `nghi_phep`, `nghi phep` |
| Ngắn, nói đúng sản phẩm | `crm-ban-hang` | `du-an-moi-2026-final` |

Chọn tên kỹ ngay từ đầu: đổi tên về sau phải đổi ở nhiều nơi.

### 1.3 Đặt ở đâu

Gom mọi dự án vào **một thư mục gốc chung**, ví dụ `D:\projects\` (Windows) hoặc `~/projects` (macOS).

**Không** đặt ở: Desktop, Downloads, thư mục đồng bộ OneDrive / Google Drive / Dropbox (đồng bộ hàng chục nghìn file thư viện làm máy chậm và hay lỗi), hoặc đường dẫn có dấu cách, có tiếng Việt có dấu.

### 1.4 Tạo thư mục

**Windows (PowerShell):**

```powershell
mkdir D:\projects\fanaro-erp\docs
```

**macOS (Terminal):**

```bash
mkdir -p ~/projects/fanaro-erp/docs
```

Kết quả:

```
D:\projects\
└── fanaro-erp\          ← thư mục dự án (tên dự án)
    └── docs\            ← BRD.md sẽ được lưu ở đây
```

Sau khi khởi tạo mã nguồn ([PROJECT-INIT.md](PROJECT-INIT.md)), thư mục sẽ thành:

```
fanaro-erp\
├── docs\        BRD.md, SYSTEM_DESIGN.md, STYLE_DESIGN.md, BACKLOG.md…
├── app\         các trang web
├── prisma\      cấu trúc dữ liệu
├── .env         thông tin kết nối bí mật (không đưa lên git)
└── package.json
```

> ⚠️ **Không bao giờ** để ra cấu trúc lồng `fanaro-erp\fanaro-erp\`. Mã nguồn luôn nằm cùng cấp với `docs\`.

---

## 2. Environment Setup

### 2.1 Email

Bạn cần **một trong hai**:

- **Email công ty** (khuyến nghị), hoặc
- **Email cá nhân đã được IT tích hợp vào Fado SSO.**

Dùng **cùng một email** cho GitLab, Supabase và Claude, để Technical Supporter dễ cấp quyền và hỗ trợ.

**Kiểm tra:** mở https://sso.fadoai.com/sdk/demo, đăng nhập bằng email trên. Không đăng nhập được → liên hệ IT để được cấp hoặc tích hợp tài khoản trước khi làm tiếp.

### 2.2 Git

**Git, GitHub và GitLab khác nhau thế nào**

| | Là gì | Ví dụ đời thường | Khi nào dùng |
|---|---|---|---|
| **Git** | Phần mềm cài **trên máy bạn**, ghi lại lịch sử mọi thay đổi của mã nguồn | Tính năng "lịch sử phiên bản" của Word, nhưng cho cả thư mục | Luôn cần, cho mọi dự án |
| **GitHub** | Dịch vụ web lưu kho Git trên mạng (của Microsoft) | Một "Google Drive" cho mã nguồn, công khai phổ biến | Dự án cá nhân, mã nguồn mở |
| **GitLab** | Dịch vụ web tương tự GitHub; công ty dùng GitLab riêng | "Ổ đĩa chung" của công ty cho mã nguồn | **Mọi dự án của công ty** |

> **Quy tắc:** mã nguồn dự án công ty chỉ lưu trên **GitLab công ty**, không đưa lên GitHub cá nhân.

**Cài đặt**

- **Windows:** tải tại https://git-scm.com/downloads/win → chạy file cài, giữ nguyên các lựa chọn mặc định, bấm Next đến hết.
- **macOS:** chạy `xcode-select --install` trong Terminal, hoặc `brew install git` nếu đã có Homebrew.

**Kiểm tra** (mở lại cửa sổ lệnh):

```bash
git --version
```

Thấy dạng `git version 2.xx.x` là được.

**Khai báo tên và email** (dùng email ở mục 2.1):

```bash
git config --global user.name "Nguyen Van A"
```

```bash
git config --global user.email "a@tencongty.com"
```

### 2.3 Node.js và pnpm

Node.js là "động cơ" chạy dự án web trên máy bạn; pnpm là công cụ cài thư viện cho dự án.

**Cài Node.js:** vào https://nodejs.org → tải bản **LTS** (bản ổn định mới nhất, có chữ "LTS") → chạy file cài, giữ mặc định.

**Kiểm tra** (mở lại cửa sổ lệnh):

```bash
node -v
```

```bash
npm -v
```

`node -v` phải ra **v24 trở lên** (ví dụ `v24.18.0`). Ra số nhỏ hơn: gỡ bản cũ và cài lại bản LTS.

**Cài pnpm:**

```bash
npm install -g pnpm@latest
```

```bash
pnpm -v
```

Thấy số phiên bản (ví dụ `10.22.0`) là được.

### 2.4 Claude Code

Claude Code là AI làm việc **trực tiếp trong thư mục dự án** của bạn: đọc BRD, viết mã, chạy lệnh và dùng skill của công ty. Bạn cần tài khoản Claude có quyền dùng Claude Code: [điền: công ty cấp tài khoản Team/Enterprise hay User tự đăng ký gói Pro/Max].

Chọn **một** trong hai cách:

| Cách | Dành cho | Cài đặt |
|---|---|---|
| **A. Ứng dụng Claude Desktop** (khuyến nghị cho người mới) | Thích bấm chuột, không quen cửa sổ lệnh | Tải tại https://claude.ai/download → cài → đăng nhập → mở tab **Code** → chọn thư mục dự án |
| **B. Claude Code trên cửa sổ lệnh** | Quen gõ lệnh | Xem lệnh bên dưới |

**Cách B — cài bằng lệnh** (Windows cần cài Git ở mục 2.2 trước):

Windows (PowerShell):

```powershell
irm https://claude.ai/install.ps1 | iex
```

macOS:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

**Kiểm tra** (mở lại cửa sổ lệnh):

```bash
claude --version
```

Lần đầu chạy `claude`, trình duyệt mở ra để bạn đăng nhập tài khoản Claude.

**Cài skill của công ty:** làm theo [Skill Catalog](../skills/README.md). Tối thiểu cần: `handle-requirements`, `init-project`, `publish-to-git`, `pre-release-check`, `deploy-coolify`. Hỗ trợ kỹ thuật cài thêm `generate-docs`, `design-docs`.

> **Nền tảng khác:** skill viết theo chuẩn mở Agent Skills (file `SKILL.md`), nên một số công cụ AI khác cũng đọc được, ví dụ VS Code / JetBrains có tiện ích Claude Code, hoặc Cursor, GitHub Copilot, OpenAI Codex. Công ty **hỗ trợ chính thức Claude Code**; dùng công cụ khác thì hỏi Technical Supporter trước.

### 2.5 Tài khoản GitLab

1. Vào GitLab công ty: [điền: địa chỉ GitLab công ty, ví dụ `https://gitlab.tencongty.com`].
2. Đăng nhập / đăng ký bằng email ở mục 2.1 (nếu có nút đăng nhập bằng tài khoản công ty thì dùng nút đó). Không tự đăng ký được → xin IT cấp tài khoản.
3. Báo Technical Supporter tên tài khoản để được thêm vào nhóm (group) dự án.

Bạn **chưa cần** tạo kho (repository) lúc này: skill `publish-to-git` sẽ tạo và hướng dẫn khi bạn lưu mã nguồn lần đầu.

### 2.6 Tài khoản Supabase

Supabase là kho dữ liệu trên mạng, **miễn phí**, dùng cho giai đoạn làm và chạy thử. Bản thật (Production) chạy kho dữ liệu riêng của công ty trên Coolify, không dùng Supabase.

1. Vào https://supabase.com → bấm **Start your project**.
2. Đăng ký bằng email ở mục 2.1 (hoặc **Continue with GitHub/GitLab** nếu tiện), xác nhận email.
3. Nếu công ty có organization Supabase chung: xin Technical Supporter mời bạn vào, để dự án thuộc công ty.

Bạn **chưa cần** tạo project Supabase lúc này: việc đó nằm ở [PROJECT-INIT.md](PROJECT-INIT.md) mục 4.

---

## 3. Final Check & First Step

### 3.1 Kiểm tra tổng

Mở **cửa sổ lệnh mới**, chạy lần lượt:

| Lệnh | Kết quả đúng |
|---|---|
| `git --version` | `git version 2.x` |
| `node -v` | `v24` trở lên |
| `pnpm -v` | Một số phiên bản, ví dụ `10.22.0` |
| `claude --version` | Một số phiên bản (bỏ qua nếu dùng ứng dụng Desktop) |

Cộng thêm: đăng nhập được Fado SSO, GitLab công ty và supabase.com.

### 3.2 Bắt đầu dự án: viết BRD

1. Mở Claude Code **tại thư mục dự án**:
   - Ứng dụng Desktop: tab **Code** → chọn thư mục `D:\projects\fanaro-erp`.
   - Cửa sổ lệnh:

     ```powershell
     cd D:\projects\fanaro-erp
     ```

     ```powershell
     claude
     ```

2. Gõ yêu cầu, ví dụ: *"Dùng skill handle-requirements giúp tôi lập đề xuất cho hệ thống quản lý kho của công ty Fanaro."*
3. Trả lời các câu hỏi của AI. BRD được lưu ở `docs/BRD.md`.
4. BRD đã được duyệt → làm tiếp [PROJECT-INIT.md](PROJECT-INIT.md) để dựng mã nguồn ngay trong thư mục này.

---

## 4. Troubleshooting

| Triệu chứng | Cách xử lý |
|---|---|
| `'git' / 'node' / 'claude' is not recognized…` hoặc `command not found` | Đóng **tất cả** cửa sổ lệnh, mở lại. Vẫn lỗi: khởi động lại máy. Vẫn lỗi: cài lại phần mềm đó |
| PowerShell báo `running scripts is disabled on this system` khi chạy `pnpm` hoặc `npm` | Chạy một lần: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, chọn `Y`, rồi mở lại PowerShell. Máy công ty bị chặn lệnh này: nhờ IT |
| `node -v` ra số nhỏ hơn 24 | Gỡ Node.js cũ trong Settings → Apps, cài lại bản LTS |
| `npm install -g pnpm` báo lỗi quyền (`EACCES`, `EPERM`) | Windows: mở PowerShell bằng **Run as administrator** rồi chạy lại. macOS: hỏi Technical Supporter, không dùng `sudo` tuỳ tiện |
| Không đăng nhập được Fado SSO / GitLab | Liên hệ IT, nêu rõ email đang dùng |
| Mạng công ty chặn tải file cài đặt | Liên hệ IT để được cài hộ hoặc mở quyền |

---

**Tài liệu liên quan:** [Hướng dẫn Vibecoding](HUONG-DAN-VIBECODING.md) · [Khởi tạo dự án](PROJECT-INIT.md) · [Tích hợp hệ thống](INTEGRATION-GUIDE.md) · [Danh sách skill](../skills/README.md) · [Từ điển thuật ngữ](../references/GLOSSARY.md)

| Phiên bản | Ngày | Tác giả | Thay đổi |
|---|---|---|---|
| 1.0 | 2026-11-09 | Thuan | Bản đầu tiên: thư mục dự án, cài đặt môi trường, tài khoản |
| 1.1 | 2026-11-09 | Thuan | Thêm `pre-release-check` vào danh sách skill tối thiểu |
| 1.2 | 2026-11-11 | Thuan | Skill tối thiểu và ví dụ gọi skill theo quy trình mới (`handle-requirements`; Supporter dùng `generate-docs`, `design-docs`) |
| 1.3 | 2026-11-11 | Thuan | Tên hồ sơ thiết kế mới trong `docs/`: `SYSTEM_DESIGN.md`, `STYLE_DESIGN.md` |
