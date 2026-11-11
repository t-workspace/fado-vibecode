---
title: Vibecoding Glossary
doc_id: FDVC-R02
audience: User vibecode, Technical Supporter
author: Thuan
version: 1.5
created: 2026-11-05
updated: 2026-11-11
status: Released
language: vi
---

# GLOSSARY

Bạn không cần nhớ hết, chỉ cần tra ở đây khi gặp thuật ngữ lạ trong lúc làm việc với AI hoặc đội hỗ trợ.

## 1. Product & Project Documentation

| Term | Giải thích |
|---|---|
| Web app | Ứng dụng chạy trong trình duyệt, mở bằng đường link |
| PWA (Progressive Web App) | Web "cài" được lên màn hình điện thoại hoặc máy tính, dùng như một ứng dụng mà không qua cửa hàng ứng dụng |
| MVP (Minimum Viable Product) | Phiên bản đầu tiên chỉ gồm các chức năng cốt lõi, đủ để dùng thật và lấy phản hồi |
| Scope / Out-of-scope | Những gì sản phẩm sẽ làm / những gì sẽ không làm |
| Over-scope (scope creep) | Phạm vi phình ra do thêm chức năng chưa cần, thường vì làm theo mọi gợi ý của AI |
| Phase, Milestone | Giai đoạn của dự án; mốc kiểm tra trong một giai đoạn |
| Acceptance criteria | Tiêu chí nghiệm thu: điều kiện để một chức năng được coi là đạt |
| CMS | Hệ thống quản lý nội dung: đăng bài, sửa bài, duyệt trước khi hiển thị |
| CRM | Hệ thống quản lý quan hệ khách hàng: hồ sơ khách, lịch sử liên hệ, nhắc việc chăm sóc |
| ERP | Hệ thống quản trị tổng thể doanh nghiệp: kho, mua hàng, bán hàng, kế toán, nhân sự liên thông |
| Dashboard | Trang tổng hợp số liệu, biểu đồ để theo dõi và ra quyết định |
| Proposal (bản đề xuất) | Tài liệu đầu tiên của dự án: vấn đề, danh sách yêu cầu, cách làm cho từng yêu cầu, đánh giá làm được hay cần điều kiện gì, cách hai bên phối hợp. Hỗ trợ kỹ thuật thẩm định trước khi làm tiếp |
| Project Charter (tôn chỉ dự án) | Tài liệu ký thống nhất: dự án giải quyết vấn đề gì, mục tiêu đo bằng gì, bàn giao gì khi nào, ai chịu trách nhiệm và có quyền gì |
| MOV (Measurable Organizational Value) | Giá trị đo được dự án mang lại, ví dụ "giờ tổng hợp báo cáo: 2 ngày → 2 giờ" |
| Năm khía cạnh khả thi | Kinh tế (lợi ích có xứng chi phí), vận hành (dùng được trong công việc thật), kỹ thuật (làm được với công nghệ hiện có), kế hoạch (kịp thời gian, đủ người), chính trị – xã hội (không gây hại, đúng luật); xét từ phía người dùng và phía người làm |
| BRD (Business Requirements Document) | Tài liệu yêu cầu nghiệp vụ: doanh nghiệp cần gì và vì sao |
| System Design (`SYSTEM_DESIGN.md`) | Tài liệu thiết kế hệ thống: phần mềm chia thành những phần nào, ai được làm gì, dữ liệu lưu thế nào, các quyết định kỹ thuật. Thay cho SPEC, DESIGN, DECISIONS cũ |
| Style Design (`STYLE_DESIGN.md`) | Tài liệu giao diện: phong cách, danh sách màn hình, màu, cách hiển thị; AI đọc trước mọi thay đổi giao diện |
| Backlog | Danh sách việc cần làm và tiến độ của dự án |
| ADR (Architecture Decision Record) | Bản ghi quyết định thiết kế (`ADR-xxx`, ở `SYSTEM_DESIGN.md` §8): đã chọn gì, vì sao, đã loại phương án nào |
| UAT (User Acceptance Testing) | Nghiệm thu bởi người dùng: người dùng thật thử và xác nhận sản phẩm đạt yêu cầu |
| Definition of Done (DoD) | Bộ điều kiện để một việc được coi là hoàn thành |
| Stakeholder, Actor | Bên liên quan: người hoặc bộ phận có quyền lợi, quyền quyết định với dự án. Tác nhân: người dùng hoặc hệ thống trực tiếp thao tác với phần mềm |
| AS-IS / TO-BE | Quy trình làm việc hiện tại / quy trình mong muốn sau khi có hệ thống |
| Gap Analysis | Phân tích khác biệt giữa AS-IS và TO-BE: cái gì cần thay đổi và thay đổi bằng cách nào |
| Use Case, User Story | Kịch bản một tác nhân dùng hệ thống để làm một việc (gồm điều kiện trước, các bước, trường hợp lỗi); User Story là cách viết ngắn "Là…, tôi muốn…, để…" |
| Functional / Non-functional Requirement (FR / NFR) | Yêu cầu chức năng: hệ thống phải làm gì. Yêu cầu phi chức năng: hệ thống phải đạt chất lượng nào (tốc độ, bảo mật, thiết bị…) |
| Business Rule | Quy tắc nghiệp vụ hệ thống bắt buộc tuân thủ, ví dụ "đơn trên 10 triệu phải có quản lý duyệt" |
| Given – When – Then | Cách viết acceptance criteria: với điều kiện ban đầu (Given), khi thực hiện hành động (When), thì kết quả mong đợi là (Then) |
| Traceability Matrix | Ma trận truy vết: bảng nối mục tiêu, use case, chức năng, quy tắc và tiêu chí nghiệm thu bằng ID, để biết yêu cầu nào đã được làm và kiểm thử |

## 2. Source Control

| Term | Giải thích |
|---|---|
| Git | Công cụ ghi lại lịch sử mọi thay đổi của dự án, giống "lịch sử chỉnh sửa" nhưng cho cả dự án. Nhờ Git có thể quay về bản cũ khi sửa hỏng |
| GitLab, GitHub | Dịch vụ lưu trữ mã nguồn dùng Git trên mạng để nhiều người cùng làm việc. Công ty có thể tự đặt GitLab riêng |
| Repository (repo) | "Kho" chứa toàn bộ mã nguồn và lịch sử thay đổi của một dự án |
| Commit | Một lần "lưu mốc" các thay đổi kèm ghi chú. Đây là mốc để quay về khi cần |
| Push | Đẩy các thay đổi từ máy của bạn lên kho trên GitLab hoặc GitHub |
| Branch | Nhánh làm việc riêng để thử thay đổi mà không ảnh hưởng bản chính |
| Rollback | Quay về phiên bản trước khi bản mới gặp lỗi |

## 3. Data, Frameworks & Platforms

| Term | Giải thích |
|---|---|
| Database | Nơi lưu thông tin có tổ chức của sản phẩm, giống một bộ bảng tính lớn mà chương trình tự đọc và ghi |
| PostgreSQL | Hệ quản trị cơ sở dữ liệu phổ biến, miễn phí. Bản thật (Production) dùng PostgreSQL riêng trên Coolify |
| Supabase | Dịch vụ PostgreSQL trên cloud, chỉ dùng lúc làm và thử; bản thật dùng PostgreSQL trên Coolify |
| Migration | Việc tạo hoặc cập nhật cấu trúc bảng của database cho khớp với phiên bản mới của sản phẩm |
| Seed data | Dữ liệu mẫu tạo sẵn để thử |
| pg_dump | Công cụ xuất dữ liệu PostgreSQL ra file, dùng khi chuyển dữ liệu giữa hai nơi |
| Backup / Restore | Sao lưu dữ liệu / khôi phục dữ liệu từ bản sao lưu khi có sự cố |
| Next.js | Framework để xây dựng website và web app |
| Node.js | Môi trường chạy JavaScript ngoài trình duyệt, cần có trên máy để chạy bản thử |
| Library | Bộ mã viết sẵn giúp làm nhanh một việc cụ thể thay vì tự viết từ đầu |
| Prisma | Thư viện (ORM) giúp chương trình đọc, ghi database và quản lý cấu trúc bảng |
| Object storage, S3, RustFS | Kho lưu trữ hình ảnh và tệp. S3 là chuẩn giao tiếp phổ biến; RustFS là kho lưu trữ dùng chuẩn này |

## 4. AI & AI Tooling

| Term | Giải thích |
|---|---|
| Prompt | Yêu cầu bằng lời bạn gửi cho AI |
| Model | "Bộ não" của AI. Mỗi model khác nhau về độ thông minh, tốc độ và chi phí. Claude, GPT, DeepSeek là tên các nhóm model |
| AI agent | AI tự làm được nhiều bước liên tiếp như đọc file, sửa code, chạy lệnh để hoàn thành việc bạn giao |
| Skill | Thư mục hướng dẫn (có file `SKILL.md`) dạy AI làm một loại việc đúng cách. Gọi tên skill trong yêu cầu để AI dùng đúng skill |
| Claude Code | Công cụ AI coding của Anthropic: đọc dự án, sửa file, chạy lệnh theo yêu cầu bằng lời |
| Codex | Công cụ AI coding của OpenAI, cùng loại với Claude Code |
| Session | Một cuộc trò chuyện với AI. Session quá dài khiến AI dễ quên yêu cầu ban đầu |
| System prompt | Bộ chỉ dẫn nền cài sẵn cho AI trước khi trò chuyện với người dùng |

## 5. Deployment & Operations

| Term | Giải thích |
|---|---|
| Local, localhost | Môi trường trên máy của bạn, mở bằng địa chỉ `localhost`. Dùng để làm và thử, chỉ mình bạn thấy |
| Production | Môi trường thật, chạy với tên miền thật, người dùng thật sử dụng |
| Deploy, Release | Đưa sản phẩm từ Local lên Production để người khác dùng được |
| Go-live | Thời điểm sản phẩm chính thức mở cho người dùng thật |
| Coolify | Nền tảng triển khai (PaaS) tự quản của công ty, nơi sản phẩm chạy ở Production |
| Domain | Tên miền, địa chỉ web của sản phẩm, ví dụ `kho.tencongty.com` |
| Authentication | Xác thực: hệ thống biết bạn là ai (đăng nhập) |
| Authorization | Phân quyền: hệ thống quyết định bạn được xem, được làm gì |
| SSO (Single Sign-On) | Dùng một tài khoản để đăng nhập nhiều hệ thống. Sản phẩm nội bộ dùng tài khoản công ty (Fado SSO) |
| API | Cách để hai chương trình trao đổi dữ liệu với nhau |
| API Token | "Chìa khoá" giống mật khẩu, cho phép AI hoặc công cụ thao tác trên một hệ thống như Coolify. Không chia sẻ công khai |
| Environment variables (`.env`) | File chứa cấu hình riêng của từng môi trường như địa chỉ database, khoá bí mật. Không đưa lên repository |
| Secret | Mật khẩu, khoá, token: thông tin bí mật không được lộ |

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản phát hành đầu tiên |
| 1.1 | 2026-11-05 | Thuan | Đổi tên file, heading tiếng Anh; bổ sung Acceptance criteria, Phase, Milestone, Rollback, Seed data, Authentication, Authorization, Go-live, Secret, System prompt |
| 1.2 | 2026-11-09 | Thuan | Chuyển sang cấu trúc FDVC (mã tài liệu, đường dẫn mới); chỉ phục vụ nội bộ Fado: bỏ Clerk, Better Auth, Neon |
| 1.3 | 2026-11-11 | Thuan | Thêm thuật ngữ BRD theo chuẩn FDVC-S03: Stakeholder, Actor, AS-IS / TO-BE, Gap Analysis, Use Case, User Story, FR / NFR, Business Rule, Given – When – Then, Traceability Matrix |
| 1.4 | 2026-11-11 | Thuan | Thêm Proposal, Project Charter, MOV, Requirement Register, năm khía cạnh khả thi |
